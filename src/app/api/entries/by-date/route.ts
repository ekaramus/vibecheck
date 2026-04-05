import { NextRequest, NextResponse } from "next/server";
import { getEntryByDate } from "@/features/entries/api/getEntryByDate";

export async function GET(request: NextRequest) {
  const date = request.nextUrl.searchParams.get("date");

  if (!date) {
    return NextResponse.json(
      { error: "Missing required query parameter: date" },
      { status: 400 },
    );
  }

  try {
    const entry = await getEntryByDate(date);

    return NextResponse.json({ data: entry }, { status: 200 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch entry";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}