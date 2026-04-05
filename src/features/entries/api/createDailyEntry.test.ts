// src/features/entries/api/createDailyEntry.test.ts
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createMockSupabase } from "./testUtils";

const createClientMock = vi.fn();

vi.mock("@/shared/lib/supabase/server", () => ({
  createClient: createClientMock,
}));

describe("createDailyEntry", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
  });

  it("creates and returns a mapped entry", async () => {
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

    const { createDailyEntry } = await import("./createDailyEntry");
    const result = await createDailyEntry({
      date: "2026-04-05",
      goal: "Write tests",
      goalCompleted: false,
      morningEnergy: 1,
    });

    expect(spies.insert).toHaveBeenCalled();
    expect(result.id).toBe("1");
    expect(result.goal).toBe("Write tests");
  });

  it("throws when no authenticated user exists", async () => {
    const { client } = createMockSupabase({ user: null });
    createClientMock.mockResolvedValue(client);

    const { createDailyEntry } = await import("./createDailyEntry");

    await expect(
      createDailyEntry({
        date: "2026-04-05",
      }),
    ).rejects.toThrow("User must be authenticated to create a daily entry.");
  });

  it("throws when insert fails", async () => {
    const { client } = createMockSupabase({
      queryResult: { data: null, error: { message: "insert failed" } },
    });
    createClientMock.mockResolvedValue(client);

    const { createDailyEntry } = await import("./createDailyEntry");

    await expect(
      createDailyEntry({
        date: "2026-04-05",
      }),
    ).rejects.toThrow("Failed to create daily entry: insert failed");
  });
});