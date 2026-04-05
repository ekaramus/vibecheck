// src/features/entries/api/mappers.test.ts
import { describe, expect, it } from "vitest";
import {
  mapCreateInputToInsertRow,
  mapRowToDailyEntry,
  mapUpdateInputToUpdateRow,
} from "./mappers";

describe("mappers", () => {
  it("maps a database row to DailyEntry", () => {
    const result = mapRowToDailyEntry({
      id: 1,
      user_id: "user-1",
      date: "2026-04-05",
      goal: "Write tests",
      goal_completed: true,
      morning_energy: 1,
      evening_engagement: 0,
      evening_productivity: -1,
      notes: "Done",
      created_at: "2026-04-05T08:00:00.000Z",
      updated_at: "2026-04-05T20:00:00.000Z",
    });

    expect(result).toEqual({
      id: "1",
      date: "2026-04-05",
      goal: "Write tests",
      goalCompleted: true,
      morningEnergy: 1,
      eveningEngagement: 0,
      eveningProductivity: -1,
      notes: "Done",
      createdAt: "2026-04-05T08:00:00.000Z",
      updatedAt: "2026-04-05T20:00:00.000Z",
    });
  });

  it("maps null database fields to undefined in DailyEntry", () => {
    const result = mapRowToDailyEntry({
      id: 2,
      user_id: "user-1",
      date: "2026-04-05",
      goal: null,
      goal_completed: null,
      morning_energy: null,
      evening_engagement: null,
      evening_productivity: null,
      notes: null,
      created_at: "2026-04-05T08:00:00.000Z",
      updated_at: "2026-04-05T20:00:00.000Z",
    });

    expect(result.goal).toBeUndefined();
    expect(result.goalCompleted).toBeUndefined();
    expect(result.morningEnergy).toBeUndefined();
    expect(result.eveningEngagement).toBeUndefined();
    expect(result.eveningProductivity).toBeUndefined();
    expect(result.notes).toBeUndefined();
  });

  it("maps create input to insert row", () => {
    const result = mapCreateInputToInsertRow(
      {
        date: "2026-04-05",
        goal: "Write tests",
        goalCompleted: false,
        morningEnergy: 1,
        eveningEngagement: 0,
        eveningProductivity: -1,
        notes: "Some note",
      },
      "user-1",
    );

    expect(result).toEqual({
      user_id: "user-1",
      date: "2026-04-05",
      goal: "Write tests",
      goal_completed: false,
      morning_energy: 1,
      evening_engagement: 0,
      evening_productivity: -1,
      notes: "Some note",
    });
  });

  it("maps missing create input fields to null", () => {
    const result = mapCreateInputToInsertRow(
      {
        date: "2026-04-05",
      },
      "user-1",
    );

    expect(result).toEqual({
      user_id: "user-1",
      date: "2026-04-05",
      goal: null,
      goal_completed: null,
      morning_energy: null,
      evening_engagement: null,
      evening_productivity: null,
      notes: null,
    });
  });

  it("maps update input to update row", () => {
    const result = mapUpdateInputToUpdateRow({
      goal: "Updated goal",
      goalCompleted: true,
      notes: "Updated note",
    });

    expect(result.goal).toBe("Updated goal");
    expect(result.goal_completed).toBe(true);
    expect(result.notes).toBe("Updated note");
    expect(result.updated_at).toEqual(expect.any(String));
  });

  it("maps explicit undefined update values to null", () => {
    const result = mapUpdateInputToUpdateRow({
      goal: undefined,
      notes: undefined,
    });

    expect(result.goal).toBeNull();
    expect(result.notes).toBeNull();
    expect(result.updated_at).toEqual(expect.any(String));
  });
});