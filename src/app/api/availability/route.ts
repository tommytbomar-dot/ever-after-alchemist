import { NextResponse } from "next/server";
import { BASE_BOOKED_DATES } from "@/data/catalog";
import { readInquiries } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MONTH_PATTERN = /^\d{4}-(0[1-9]|1[0-2])$/;
const DATE_PATTERN = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const requestedMonth = searchParams.get("month")?.trim() ?? "";

    if (requestedMonth && !MONTH_PATTERN.test(requestedMonth)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Invalid month parameter. Expected format YYYY-MM.",
        },
        { status: 400 }
      );
    }

    const merged: Record<string, "booked" | "held"> = {
      ...BASE_BOOKED_DATES,
    };

    const inquiries = await readInquiries();
    for (const inquiry of inquiries) {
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
      if (requestedMonth && !dateKey.startsWith(`${requestedMonth}-`)) {
        continue;
      }
      dates[dateKey] = status;
      if (status === "booked") {
        bookedCount += 1;
      } else {
        heldCount += 1;
      }
    }

    const availableNote =
      "Open dates receive written concierge confirmation within 24 hours. A 50% retainer secures your reservation.";

    return NextResponse.json({
      month: requestedMonth || "all",
      dates,
      bookedCount,
      heldCount,
      availableNote,
    });
  } catch (error) {
    console.error("[GET /api/availability] Unexpected error:", error);
    return NextResponse.json(
      { ok: false, error: "Unable to load availability calendar right now." },
      { status: 500 }
    );
  }
}
