import { NextRequest, NextResponse } from "next/server";
import { getEntriesByDateRange } from "@/features/entries/api/getEntriesByDateRange";

export async function GET(request: NextRequest) {
  const dateFrom = request.nextUrl.searchParams.get("dateFrom");
  const dateTo = request.nextUrl.searchParams.get("dateTo");

  if (!dateFrom || !dateTo) {
    return NextResponse.json(
      { error: "Missing required query parameters: dateFrom and dateTo" },
      { status: 400 },
    );
  }

  try {
    const entries = await getEntriesByDateRange({ dateFrom, dateTo });

    return NextResponse.json({ data: entries }, { status: 200 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch entries";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}