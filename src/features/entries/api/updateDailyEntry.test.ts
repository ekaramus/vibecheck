// src/features/entries/api/updateDailyEntry.test.ts
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createMockSupabase } from "./testUtils";

const createClientMock = vi.fn();

vi.mock("@/shared/lib/supabase/server", () => ({
  createClient: createClientMock,
}));

describe("updateDailyEntry", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
  });

  it("updates and returns a mapped entry", async () => {
    const { client, spies } = createMockSupabase({
      queryResult: {
        data: {
          id: 1,
          user_id: "user-1",
          date: "2026-04-05",
          goal: "Updated goal",
          goal_completed: true,
          morning_energy: 1,
          evening_engagement: 1,
          evening_productivity: 1,
          notes: "done",
          created_at: "2026-04-05T08:00:00.000Z",
          updated_at: "2026-04-05T20:00:00.000Z",
        },
        error: null,
      },
    });
    createClientMock.mockResolvedValue(client);

    const { updateDailyEntry } = await import("./updateDailyEntry");
    const result = await updateDailyEntry({
      date: "2026-04-05",
      updates: {
        goal: "Updated goal",
        goalCompleted: true,
      },
    });

    expect(spies.update).toHaveBeenCalled();
    expect(result.goalCompleted).toBe(true);
  });

  it("throws when unauthenticated", async () => {
    const { client } = createMockSupabase({ user: null });
    createClientMock.mockResolvedValue(client);

    const { updateDailyEntry } = await import("./updateDailyEntry");

    await expect(
      updateDailyEntry({
        date: "2026-04-05",
        updates: { goalCompleted: true },
      }),
    ).rejects.toThrow("User must be authenticated to update a daily entry.");
  });

  it("throws when update fails", async () => {
    const { client } = createMockSupabase({
      queryResult: { data: null, error: { message: "update failed" } },
    });
    createClientMock.mockResolvedValue(client);

    const { updateDailyEntry } = await import("./updateDailyEntry");

    await expect(
      updateDailyEntry({
        date: "2026-04-05",
        updates: { goalCompleted: true },
      }),
    ).rejects.toThrow("Failed to update daily entry for 2026-04-05: update failed");
  });
});