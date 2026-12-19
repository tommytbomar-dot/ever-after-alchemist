import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import type { InquiryPayload, PortalState, StoredInquiry } from "@/lib/types";

const BLOB_STORE_NAME = "ever-after-alchemist-state";
const INQUIRIES_BLOB_KEY = "inquiries";
const PORTAL_STATE_BLOB_KEY = "portal-state";

const LOCAL_DATA_DIR = path.join(process.cwd(), "data");
const TMP_DATA_DIR = path.join(os.tmpdir(), "ever-after-alchemist-data");

export const DEMO_REFERENCE_ID = "EAA-2026-ROSE";

export const SEEDED_PORTAL_STATES: Record<string, PortalState> = {
  [DEMO_REFERENCE_ID]: {
    referenceId: DEMO_REFERENCE_ID,
    coupleNames: "Claire & Hudson Morgan",
    eventType: "Estate Wedding",
    eventDate: "2027-04-17",
    venue: "The Villa Tyler",
    city: "Tyler, TX",
    packageName: "The Forevermore Collection (8 Hours)",
    durationLabel: "8 Hours · 3:30 PM – 11:30 PM",
    totalPrice: 500,
    retainerPaid: 250,
    balanceDue: 250,
    balanceDueDate: "2027-04-03",
    status: "Confirmed",
    assignedConcierge: "Ever After Atelier Team",
    deliveryWindow: "2:30 PM – 3:45 PM",
    pickupWindow: "11:30 PM",
    preferences: {
      neonSignId: "better-together",
      floorStylingId: "heirloom-oxblood",
      phoneFinishId: "cream-brass",
      greetingScript:
        "Welcome to our favorite night at The Villa! Leave your favorite memory or marriage advice after the tone.",
      venueLoadInNote:
        "Enter via north courtyard gate; covered loggia outlet confirmed by venue coordinator.",
    },
    updatedAt: "2026-12-19T12:00:00.000Z",
  },
};

// In-memory last-resort fallback so serverless handlers never crash with HTTP 500.
const memoryStore: {
  inquiries: StoredInquiry[] | null;
  portalMap: Record<string, PortalState> | null;
} = {
  inquiries: null,
  portalMap: null,
};

function isNetlifyRuntime(): boolean {
  return Boolean(
    process.env.NETLIFY ||
      process.env.NETLIFY_BLOBS_CONTEXT ||
      process.env.DEPLOY_ID
  );
}

function cloneDefaultPortalMap(): Record<string, PortalState> {
  return {
    [DEMO_REFERENCE_ID]: {
      ...SEEDED_PORTAL_STATES[DEMO_REFERENCE_ID],
      preferences: {
        ...SEEDED_PORTAL_STATES[DEMO_REFERENCE_ID].preferences,
      },
    },
  };
}

function resolveWritableDataDir(): string | null {
  for (const candidate of [LOCAL_DATA_DIR, TMP_DATA_DIR]) {
    try {
      if (!fs.existsSync(candidate)) {
        fs.mkdirSync(candidate, { recursive: true });
      }
      fs.accessSync(candidate, fs.constants.W_OK);
      return candidate;
    } catch {
      continue;
    }
  }
  return null;
}

function writeJsonAtomically(fileName: string, data: unknown): boolean {
  const dirs = [LOCAL_DATA_DIR, TMP_DATA_DIR];
  for (const dir of dirs) {
    try {
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      const targetPath = path.join(dir, fileName);
      const tempPath = path.join(
        dir,
        `.${fileName}.${process.pid}.${crypto.randomBytes(4).toString("hex")}.tmp`
      );
      const serialized = JSON.stringify(data, null, 2);
      fs.writeFileSync(tempPath, serialized, "utf8");
      fs.renameSync(tempPath, targetPath);
      return true;
    } catch {
      continue;
    }
  }
  return false;
}

function readJsonFromDisk<T>(fileName: string): { found: boolean; value?: T } {
  for (const dir of [LOCAL_DATA_DIR, TMP_DATA_DIR]) {
    try {
      const targetPath = path.join(dir, fileName);
      if (!fs.existsSync(targetPath)) {
        continue;
      }
      const raw = fs.readFileSync(targetPath, "utf8").trim();
      if (!raw) {
        continue;
      }
      return { found: true, value: JSON.parse(raw) as T };
    } catch {
      continue;
    }
  }
  return { found: false };
}

async function getNetlifyBlobStore() {
  if (!isNetlifyRuntime()) {
    return null;
  }
  try {
    const { getStore } = await import("@netlify/blobs");
    return getStore({ name: BLOB_STORE_NAME, consistency: "strong" });
  } catch {
    return null;
  }
}

async function readBlobJson<T>(key: string): Promise<{ found: boolean; value?: T }> {
  const store = await getNetlifyBlobStore();
  if (!store) {
    return { found: false };
  }
  try {
    const value = (await store.get(key, { type: "json" })) as T | null;
    if (value === null || value === undefined) {
      return { found: false };
    }
    return { found: true, value };
  } catch {
    return { found: false };
  }
}

async function writeBlobJson(key: string, value: unknown): Promise<boolean> {
  const store = await getNetlifyBlobStore();
  if (!store) {
    return false;
  }
  try {
    await store.setJSON(key, value);
    return true;
  } catch {
    return false;
  }
}

async function readPortalMap(): Promise<Record<string, PortalState>> {
  const defaults = cloneDefaultPortalMap();
  let parsed: Record<string, PortalState> | null = null;

  const blobRes = await readBlobJson<Record<string, PortalState>>(PORTAL_STATE_BLOB_KEY);
  if (blobRes.found && blobRes.value && typeof blobRes.value === "object" && !Array.isArray(blobRes.value)) {
    parsed = blobRes.value;
  } else {
    const diskRes = readJsonFromDisk<Record<string, PortalState>>("portal-state.json");
    if (diskRes.found && diskRes.value && typeof diskRes.value === "object" && !Array.isArray(diskRes.value)) {
      parsed = diskRes.value;
    } else if (memoryStore.portalMap) {
      parsed = memoryStore.portalMap;
    }
  }

  if (!parsed) {
    memoryStore.portalMap = defaults;
    if (resolveWritableDataDir()) {
      writeJsonAtomically("portal-state.json", defaults);
    }
    await writeBlobJson(PORTAL_STATE_BLOB_KEY, defaults);
    return defaults;
  }

  // Guarantee the showcase couple booking always remains accessible.
  if (!parsed[DEMO_REFERENCE_ID]) {
    const seeded = { ...defaults, ...parsed };
    memoryStore.portalMap = seeded;
    await persistPortalMap(seeded);
    return seeded;
  }

  memoryStore.portalMap = parsed;
  return parsed;
}

async function persistPortalMap(map: Record<string, PortalState>): Promise<void> {
  memoryStore.portalMap = map;
  const savedToBlob = await writeBlobJson(PORTAL_STATE_BLOB_KEY, map);
  if (!savedToBlob) {
    writeJsonAtomically("portal-state.json", map);
  }
}

const REF_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function resolveReferenceYear(eventDate?: string): string {
  if (eventDate && /^\d{4}-\d{2}-\d{2}$/.test(eventDate)) {
    const year = Number(eventDate.slice(0, 4));
    if (year >= 2026 && year <= 2030) {
      return String(year);
    }
  }
  const currentYear = new Date().getUTCFullYear();
  return currentYear >= 2027 ? "2027" : "2026";
}

function generateReferenceId(existingIds: Set<string>, eventDate?: string): string {
  const year = resolveReferenceYear(eventDate);
  for (let attempt = 0; attempt < 25; attempt += 1) {
    const bytes = crypto.randomBytes(4);
    let suffix = "";
    for (let i = 0; i < 4; i += 1) {
      suffix += REF_ALPHABET[bytes[i] % REF_ALPHABET.length];
    }
    const candidate = `EAA-${year}-${suffix}`;
    if (!existingIds.has(candidate)) {
      return candidate;
    }
  }
  return `EAA-${year}-${Date.now().toString(36).slice(-4).toUpperCase()}`;
}

export async function readInquiries(): Promise<StoredInquiry[]> {
  const blobRes = await readBlobJson<StoredInquiry[]>(INQUIRIES_BLOB_KEY);
  if (blobRes.found && Array.isArray(blobRes.value)) {
    memoryStore.inquiries = blobRes.value;
    return blobRes.value;
  }

  const diskRes = readJsonFromDisk<StoredInquiry[]>("inquiries.json");
  if (diskRes.found && Array.isArray(diskRes.value)) {
    memoryStore.inquiries = diskRes.value;
    return diskRes.value;
  }

  if (memoryStore.inquiries && Array.isArray(memoryStore.inquiries)) {
    return memoryStore.inquiries;
  }

  memoryStore.inquiries = [];
  if (!isNetlifyRuntime() && resolveWritableDataDir()) {
    writeJsonAtomically("inquiries.json", []);
  }
  return [];
}

export async function appendInquiry(payload: InquiryPayload): Promise<StoredInquiry> {
  const current = await readInquiries();
  const existingIds = new Set(current.map((item) => item.referenceId));
  const referenceId = generateReferenceId(existingIds, payload.eventDate);

  const status: StoredInquiry["status"] =
    payload.type === "waitlist"
      ? "waitlisted"
      : payload.type === "reservation"
      ? "pending-confirmation"
      : "received";

  const record: StoredInquiry = {
    ...payload,
    referenceId,
    status,
    createdAt: new Date().toISOString(),
  };

  const next = [record, ...current];
  memoryStore.inquiries = next;

  const savedToBlob = await writeBlobJson(INQUIRIES_BLOB_KEY, next);
  if (!savedToBlob) {
    writeJsonAtomically("inquiries.json", next);
  }
  return record;
}

export async function readPortalState(refId: string): Promise<PortalState | null> {
  const normalized = refId.trim().toUpperCase();
  if (!normalized) {
    return null;
  }
  const map = await readPortalMap();
  const record = map[normalized];
  if (!record) {
    return null;
  }
  return {
    ...record,
    preferences: { ...record.preferences },
  };
}

export async function updatePortalPreferences(
  refId: string,
  partialPrefs: Partial<PortalState["preferences"]>
): Promise<PortalState | null> {
  const normalized = refId.trim().toUpperCase();
  if (!normalized) {
    return null;
  }
  const map = await readPortalMap();
  const existing = map[normalized];
  if (!existing) {
    return null;
  }

  const updated: PortalState = {
    ...existing,
    preferences: {
      neonSignId: partialPrefs.neonSignId ?? existing.preferences.neonSignId,
      floorStylingId: partialPrefs.floorStylingId ?? existing.preferences.floorStylingId,
      phoneFinishId: partialPrefs.phoneFinishId ?? existing.preferences.phoneFinishId,
      greetingScript: partialPrefs.greetingScript ?? existing.preferences.greetingScript,
      venueLoadInNote: partialPrefs.venueLoadInNote ?? existing.preferences.venueLoadInNote,
    },
    updatedAt: new Date().toISOString(),
  };

  map[normalized] = updated;
  await persistPortalMap(map);
  return {
    ...updated,
    preferences: { ...updated.preferences },
  };
}

export function redactEmail(email: string): string {
  const parts = email.split("@");
  if (parts.length !== 2) {
    return "***";
  }
  const [local, domain] = parts;
  const visible = local.slice(0, Math.min(2, local.length));
  return `${visible}***@${domain}`;
}

export function redactPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 4) {
    return "•••";
  }
  return `•••-•••-${digits.slice(-4)}`;
}
