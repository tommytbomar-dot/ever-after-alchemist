import { NextResponse } from "next/server";
import { z } from "zod";
import {
  appendInquiry,
  readInquiries,
  redactEmail,
  redactPhone,
} from "@/lib/store";
import type { InquiryPayload } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const optionalDateSchema = z
  .string()
  .trim()
  .refine(
    (val) => val === "" || /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(val),
    "Event date must follow YYYY-MM-DD format."
  )
  .optional()
  .transform((val) => (val === "" ? undefined : val));

const optionalShortString = z
  .string()
  .trim()
  .max(200)
  .optional()
  .transform((val) => (val === "" ? undefined : val));

const studioConfigSchema = z
  .object({
    neonSign: optionalShortString,
    floorStyling: optionalShortString,
    phoneFinish: optionalShortString,
    mirrorOverlay: optionalShortString,
    greetingScript: z
      .string()
      .trim()
      .max(800)
      .optional()
      .transform((val) => (val === "" ? undefined : val)),
  })
  .optional();

const inquirySchema = z.object({
  type: z.enum(["reservation", "waitlist", "planner-partner"]),
  fullName: z.string().trim().min(2, "Please provide your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(180),
  phone: z
    .string()
    .trim()
    .min(7, "Please provide a valid phone number.")
    .max(40),
  eventDate: optionalDateSchema,
  startTime: optionalShortString,
  endTime: optionalShortString,
  venue: optionalShortString,
  travelZoneId: optionalShortString,
  guestCount: optionalShortString,
  packageId: optionalShortString,
  durationHours: z.union([z.literal(4), z.literal(8)]).optional(),
  addOnIds: z.array(z.string().trim().min(1).max(80)).max(20).optional(),
  estimatedTotal: z.number().finite().nonnegative().max(100000).optional(),
  retainerAmount: z.number().finite().nonnegative().max(100000).optional(),
  studioConfig: studioConfigSchema,
  notes: z
    .string()
    .trim()
    .max(2000)
    .optional()
    .transform((val) => (val === "" ? undefined : val)),
});

export async function GET() {
  try {
    const records = await readInquiries();
    const heldDates = Array.from(
      new Set(
        records
          .filter(
            (item) =>
              item.type === "reservation" &&
              typeof item.eventDate === "string" &&
              /^\d{4}-\d{2}-\d{2}$/.test(item.eventDate)
          )
          .map((item) => item.eventDate as string)
      )
    ).sort();

    const summaries = records.map((item) => ({
      referenceId: item.referenceId,
      type: item.type,
      status: item.status,
      fullName: item.fullName,
      email: redactEmail(item.email),
      phone: redactPhone(item.phone),
      eventDate: item.eventDate,
      venue: item.venue,
      packageId: item.packageId,
      durationHours: item.durationHours,
      estimatedTotal: item.estimatedTotal,
      createdAt: item.createdAt,
    }));

    return NextResponse.json({
      ok: true,
      count: summaries.length,
      heldDates,
      inquiries: summaries,
    });
  } catch (error) {
    console.error("[GET /api/inquiries] Unexpected error:", error);
    return NextResponse.json(
      { ok: false, error: "Unable to load inquiry records right now." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Request body must be valid JSON." },
      { status: 400 }
    );
  }

  const parsed = inquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please review the highlighted inquiry fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  try {
    const payload: InquiryPayload = parsed.data;
    const stored = await appendInquiry(payload);

    return NextResponse.json(
      {
        ok: true,
        referenceId: stored.referenceId,
        status: stored.status,
        createdAt: stored.createdAt,
        inquiry: stored,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/inquiries] Failed to persist inquiry:", error);
    return NextResponse.json(
      { ok: false, error: "We could not save your inquiry. Please try again." },
      { status: 500 }
    );
  }
}
