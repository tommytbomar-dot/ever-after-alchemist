import { NextResponse } from "next/server";
import { z } from "zod";
import {
  FLOOR_STYLING_OPTIONS,
  NEON_SIGN_OPTIONS,
  PHONE_FINISH_OPTIONS,
} from "@/data/audio-samples";
import { readPortalState, updatePortalPreferences } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const neonIds = new Set(NEON_SIGN_OPTIONS.map((o) => o.id));
const floorIds = new Set(FLOOR_STYLING_OPTIONS.map((o) => o.id));
const phoneIds = new Set(PHONE_FINISH_OPTIONS.map((o) => o.id));

const patchPortalSchema = z.object({
  referenceId: z
    .string()
    .trim()
    .min(3, "Please provide a booking reference ID.")
    .max(40),
  preferences: z
    .object({
      neonSignId: z
        .string()
        .trim()
        .refine((id) => neonIds.has(id), "Unknown LED neon sign selection.")
        .optional(),
      floorStylingId: z
        .string()
        .trim()
        .refine((id) => floorIds.has(id), "Unknown floor styling selection.")
        .optional(),
      phoneFinishId: z
        .string()
        .trim()
        .refine((id) => phoneIds.has(id), "Unknown rotary phone finish selection.")
        .optional(),
      greetingScript: z
        .string()
        .trim()
        .min(1, "Greeting script cannot be empty.")
        .max(800, "Greeting script must be 800 characters or fewer.")
        .optional(),
      venueLoadInNote: z
        .string()
        .trim()
        .max(800, "Load-in notes must be 800 characters or fewer.")
        .optional(),
    })
    .refine(
      (prefs) => Object.values(prefs).some((v) => v !== undefined),
      "Provide at least one preference field to update."
    ),
});

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const ref = searchParams.get("ref")?.trim() ?? "";

    if (!ref) {
      return NextResponse.json(
        { ok: false, error: "Please supply a booking reference ID (?ref=EAA-2026-ROSE)." },
        { status: 400 }
      );
    }

    const portal = await readPortalState(ref);
    if (!portal) {
      return NextResponse.json(
        {
          ok: false,
          error: `No booking record matched reference "${ref.toUpperCase()}". Try demo reference EAA-2026-ROSE.`,
        },
        { status: 404 }
      );
    }

    return NextResponse.json(portal);
  } catch (error) {
    console.error("[GET /api/portal] Unexpected error:", error);
    return NextResponse.json(
      { ok: false, error: "Unable to load client portal right now." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Request body must be valid JSON." },
      { status: 400 }
    );
  }

  const parsed = patchPortalSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to save preferences. Please review your selections.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  try {
    const updated = await updatePortalPreferences(
      parsed.data.referenceId,
      parsed.data.preferences
    );
    if (!updated) {
      return NextResponse.json(
        {
          ok: false,
          error: `No booking record matched reference "${parsed.data.referenceId.toUpperCase()}".`,
        },
        { status: 404 }
      );
    }

    return NextResponse.json(updated);
  } catch (error) {
    console.error("[PATCH /api/portal] Failed to persist preferences:", error);
    return NextResponse.json(
      { ok: false, error: "Unable to save your styling preferences right now." },
      { status: 500 }
    );
  }
}
