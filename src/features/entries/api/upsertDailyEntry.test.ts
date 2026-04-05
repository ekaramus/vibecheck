// src/features/entries/api/upsertDailyEntry.test.ts
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createMockSupabase } from "./testUtils";

const createClientMock = vi.fn();

vi.mock("@/shared/lib/supabase/server", () => ({
  createClient: createClientMock,
}));

describe("upsertDailyEntry", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
  });

  it("upserts and returns a mapped entry", async () => {
    const { client, spies } = createMockSupabase({
      queryResult: {
        data: {
          id: 1,
          user_id: "user-1",
          date: "2026-04-05",
          goal: "Write tests",
          goal_completed: false,
          morning_energy: 1,
          evening_engagement: null,
          evening_productivity: null,
          notes: null,
          created_at: "2026-04-05T08:00:00.000Z",
          updated_at: "2026-04-05T08:00:00.000Z",
        },
        error: null,
      },
    });
    createClientMock.mockResolvedValue(client);

    const { upsertDailyEntry } = await import("./upsertDailyEntry");
    const result = await upsertDailyEntry({
      date: "2026-04-05",
      goal: "Write tests",
      morningEnergy: 1,
    });

    expect(spies.upsert).toHaveBeenCalled();
    expect(result.goal).toBe("Write tests");
  });

  it("throws when unauthenticated", async () => {
    const { client } = createMockSupabase({ user: null });
    createClientMock.mockResolvedValue(client);

    const { upsertDailyEntry } = await import("./upsertDailyEntry");

    await expect(
      upsertDailyEntry({
        date: "2026-04-05",
      }),
    ).rejects.toThrow("User must be authenticated to upsert a daily entry.");
  });

  it("throws when upsert fails", async () => {
    const { client } = createMockSupabase({
      queryResult: { data: null, error: { message: "upsert failed" } },
    });
    createClientMock.mockResolvedValue(client);

    const { upsertDailyEntry } = await import("./upsertDailyEntry");

    await expect(
      upsertDailyEntry({
        date: "2026-04-05",
      }),
    ).rejects.toThrow("Failed to upsert daily entry: upsert failed");
  });
});