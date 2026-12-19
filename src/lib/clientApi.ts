import { BASE_BOOKED_DATES } from "@/data/catalog";
import type { InquiryPayload, PortalState, StoredInquiry } from "@/lib/types";

const INQUIRIES_STORAGE_KEY = "eaa_inquiries_v1";
const PORTAL_STORAGE_KEY = "eaa_portal_state_v1";

export const DEMO_REFERENCE_ID = "EAA-2026-ROSE";

const DEFAULT_PORTAL_STATE: PortalState = {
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
};

const DATE_PATTERN = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;
const REF_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function isStaticMode(): boolean {
  return process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";
}

function getLocalStorageSafe(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function readLocalInquiries(): StoredInquiry[] {
  const storage = getLocalStorageSafe();
  if (!storage) return [];
  try {
    const raw = storage.getItem(INQUIRIES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as StoredInquiry[]) : [];
  } catch {
    return [];
  }
}

function writeLocalInquiries(items: StoredInquiry[]): void {
  const storage = getLocalStorageSafe();
  if (!storage) return;
  try {
    storage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota or private-browsing errors cleanly.
  }
}

function cloneDefaultPortalMap(): Record<string, PortalState> {
  return {
    [DEMO_REFERENCE_ID]: {
      ...DEFAULT_PORTAL_STATE,
      preferences: { ...DEFAULT_PORTAL_STATE.preferences },
    },
  };
}

function readLocalPortalMap(): Record<string, PortalState> {
  const defaults = cloneDefaultPortalMap();
  const storage = getLocalStorageSafe();
  if (!storage) return defaults;
  try {
    const raw = storage.getItem(PORTAL_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return defaults;
    }
    const map = parsed as Record<string, PortalState>;
    if (!map[DEMO_REFERENCE_ID]) {
      return { ...defaults, ...map };
    }
    return map;
  } catch {
    return defaults;
  }
}

function writeLocalPortalMap(map: Record<string, PortalState>): void {
  const storage = getLocalStorageSafe();
  if (!storage) return;
  try {
    storage.setItem(PORTAL_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota or private-browsing errors cleanly.
  }
}

function generateReferenceId(existingIds: Set<string>, eventDate?: string): string {
  let year = "2026";
  if (eventDate && DATE_PATTERN.test(eventDate)) {
    const parsed = Number(eventDate.slice(0, 4));
    if (parsed >= 2026 && parsed <= 2030) {
      year = String(parsed);
    }
  } else {
    year = new Date().getUTCFullYear() >= 2027 ? "2027" : "2026";
  }

  for (let attempt = 0; attempt < 25; attempt += 1) {
    let suffix = "";
    for (let i = 0; i < 4; i += 1) {
      suffix += REF_ALPHABET[Math.floor(Math.random() * REF_ALPHABET.length)];
    }
    const candidate = `EAA-${year}-${suffix}`;
    if (!existingIds.has(candidate)) {
      return candidate;
    }
  }
  return `EAA-${year}-${Date.now().toString(36).slice(-4).toUpperCase()}`;
}

function computeLocalAvailability(monthKey: string): AvailabilityResponse {
  const merged: Record<string, "booked" | "held"> = {
    ...BASE_BOOKED_DATES,
  };

  for (const inquiry of readLocalInquiries()) {
    if (
      inquiry.type === "reservation" &&
      inquiry.eventDate &&
      DATE_PATTERN.test(inquiry.eventDate) &&
      merged[inquiry.eventDate] !== "booked"
    ) {
      merged[inquiry.eventDate] = "held";
    }
  }

  const dates: Record<string, "booked" | "held"> = {};
  let bookedCount = 0;
  let heldCount = 0;

  for (const [dateKey, status] of Object.entries(merged).sort(([a], [b]) =>
    a.localeCompare(b)
  )) {
    if (monthKey && !dateKey.startsWith(`${monthKey}-`)) continue;
    dates[dateKey] = status;
    if (status === "booked") bookedCount += 1;
    else heldCount += 1;
  }

  return {
    month: monthKey || "all",
    dates,
    bookedCount,
    heldCount,
    availableNote:
      "Open dates receive written concierge confirmation within 24 hours. A 50% retainer secures your reservation.",
  };
}

function saveLocalInquiry(payload: InquiryPayload): SubmitInquiryResponse {
  const current = readLocalInquiries();
  const existingIds = new Set(current.map((item) => item.referenceId));
  const referenceId = generateReferenceId(existingIds, payload.eventDate);
  const status: StoredInquiry["status"] =
    payload.type === "waitlist"
      ? "waitlisted"
      : payload.type === "reservation"
      ? "pending-confirmation"
      : "received";

  const inquiry: StoredInquiry = {
    ...payload,
    referenceId,
    status,
    createdAt: new Date().toISOString(),
  };

  writeLocalInquiries([inquiry, ...current]);
  return {
    ok: true,
    referenceId: inquiry.referenceId,
    status: inquiry.status,
    createdAt: inquiry.createdAt,
    inquiry,
  };
}

export interface AvailabilityResponse {
  month: string;
  dates: Record<string, "booked" | "held">;
  bookedCount: number;
  heldCount: number;
  availableNote: string;
}

export interface SubmitInquiryResponse {
  ok: true;
  referenceId: string;
  status: StoredInquiry["status"];
  createdAt: string;
  inquiry: StoredInquiry;
}

export async function fetchAvailability(
  monthKey: string,
  signal?: AbortSignal
): Promise<AvailabilityResponse> {
  if (isStaticMode()) {
    return computeLocalAvailability(monthKey);
  }

  try {
    const res = await fetch(`/api/availability?month=${encodeURIComponent(monthKey)}`, {
      signal,
    });
    if (!res.ok) {
      return computeLocalAvailability(monthKey);
    }
    return (await res.json()) as AvailabilityResponse;
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      throw err;
    }
    return computeLocalAvailability(monthKey);
  }
}

export async function submitInquiry(
  payload: InquiryPayload
): Promise<SubmitInquiryResponse> {
  if (isStaticMode()) {
    return saveLocalInquiry(payload);
  }

  const res = await fetch("/api/inquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (res.status === 404) {
    return saveLocalInquiry(payload);
  }

  const data = (await res.json().catch(() => null)) as
    | (SubmitInquiryResponse & { error?: string; fieldErrors?: Record<string, string[]> })
    | null;

  if (!res.ok || !data?.ok) {
    const fieldMsg = data?.fieldErrors
      ? Object.values(data.fieldErrors).flat().filter(Boolean)[0]
      : undefined;
    throw new Error(fieldMsg || data?.error || "Unable to submit your request right now.");
  }

  return data;
}

export async function fetchPortalState(refId: string): Promise<PortalState | null> {
  const normalized = refId.trim().toUpperCase();
  if (!normalized) return null;

  if (isStaticMode()) {
    const map = readLocalPortalMap();
    const record = map[normalized];
    return record ? { ...record, preferences: { ...record.preferences } } : null;
  }

  try {
    const res = await fetch(`/api/portal?ref=${encodeURIComponent(normalized)}`, {
      cache: "no-store",
    });
    if (res.status === 404) {
      const map = readLocalPortalMap();
      const record = map[normalized];
      return record ? { ...record, preferences: { ...record.preferences } } : null;
    }
    if (!res.ok) {
      return null;
    }
    return (await res.json()) as PortalState;
  } catch {
    const map = readLocalPortalMap();
    const record = map[normalized];
    return record ? { ...record, preferences: { ...record.preferences } } : null;
  }
}

export async function savePortalPreferences(
  refId: string,
  preferences: Partial<PortalState["preferences"]>
): Promise<PortalState | null> {
  const normalized = refId.trim().toUpperCase();
  if (!normalized) return null;

  const saveLocally = (): PortalState | null => {
    const map = readLocalPortalMap();
    const existing = map[normalized];
    if (!existing) return null;
    const updated: PortalState = {
      ...existing,
      preferences: {
        neonSignId: preferences.neonSignId ?? existing.preferences.neonSignId,
        floorStylingId: preferences.floorStylingId ?? existing.preferences.floorStylingId,
        phoneFinishId: preferences.phoneFinishId ?? existing.preferences.phoneFinishId,
        greetingScript: preferences.greetingScript ?? existing.preferences.greetingScript,
        venueLoadInNote: preferences.venueLoadInNote ?? existing.preferences.venueLoadInNote,
      },
      updatedAt: new Date().toISOString(),
    };
    map[normalized] = updated;
    writeLocalPortalMap(map);
    return { ...updated, preferences: { ...updated.preferences } };
  };

  if (isStaticMode()) {
    return saveLocally();
  }

  try {
    const res = await fetch("/api/portal", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ referenceId: normalized, preferences }),
    });
    if (res.status === 404) {
      return saveLocally();
    }
    if (!res.ok) {
      const data = (await res.json().catch(() => null)) as { error?: string } | null;
      throw new Error(data?.error || "Unable to save styling preferences right now.");
    }
    return (await res.json()) as PortalState;
  } catch (err) {
    if (err instanceof TypeError) {
      return saveLocally();
    }
    throw err;
  }
}
