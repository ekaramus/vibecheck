import { NextRequest, NextResponse } from "next/server";
import { upsertDailyEntry } from "@/features/entries/api/upsertDailyEntry";
import type { CreateDailyEntryInput } from "@/features/entries/types";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<CreateDailyEntryInput>;

    if (!body.date) {
      return NextResponse.json(
        { error: "Missing required field: date" },
        { status: 400 },
      );
    }

    const savedEntry = await upsertDailyEntry({
      date: body.date,
      goal: body.goal,
      goalCompleted: body.goalCompleted,
      morningEnergy: body.morningEnergy,
      eveningEngagement: body.eveningEngagement,
      eveningProductivity: body.eveningProductivity,
      morningCompleted: body.morningCompleted,
      eveningCompleted: body.eveningCompleted,
      notes: body.notes,
    });

    return NextResponse.json({ data: savedEntry }, { status: 200 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to save entry";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}