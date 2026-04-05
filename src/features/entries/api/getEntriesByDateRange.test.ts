// src/features/entries/api/getEntriesByDateRange.test.ts
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createMockSupabase } from "./testUtils";

const createClientMock = vi.fn();

vi.mock("@/shared/lib/supabase/server", () => ({
  createClient: createClientMock,
}));

describe("getEntriesByDateRange", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
  });

  it("returns mapped entries", async () => {
    const { client } = createMockSupabase({
      queryResult: {
        data: [
          {
            id: 1,
            user_id: "user-1",
            date: "2026-04-01",
            goal: "A",
            goal_completed: true,
            morning_energy: 1,
            evening_engagement: 1,
            evening_productivity: 1,
            notes: null,
            created_at: "2026-04-01T08:00:00.000Z",
            updated_at: "2026-04-01T20:00:00.000Z",
          },
          {
            id: 2,
            user_id: "user-1",
            date: "2026-04-02",
            goal: null,
            goal_completed: false,
            morning_energy: 0,
            evening_engagement: 0,
            evening_productivity: 0,
            notes: "note",
            created_at: "2026-04-02T08:00:00.000Z",
            updated_at: "2026-04-02T20:00:00.000Z",
          },
        ],
        error: null,
      },
    });
    createClientMock.mockResolvedValue(client);

    const { getEntriesByDateRange } = await import("./getEntriesByDateRange");
    const result = await getEntriesByDateRange({
      dateFrom: "2026-04-01",
      dateTo: "2026-04-30",
    });

    expect(result).toHaveLength(2);
    expect(result[0].id).toBe("1");
    expect(result[1].notes).toBe("note");
  });

  it("returns empty array when no rows exist", async () => {
    const { client } = createMockSupabase({
      queryResult: { data: [], error: null },
    });
    createClientMock.mockResolvedValue(client);

    const { getEntriesByDateRange } = await import("./getEntriesByDateRange");
    const result = await getEntriesByDateRange({
      dateFrom: "2026-04-01",
      dateTo: "2026-04-30",
    });

    expect(result).toEqual([]);
  });

  it("throws when user is missing", async () => {
    const { client } = createMockSupabase({ user: null });
    createClientMock.mockResolvedValue(client);

    const { getEntriesByDateRange } = await import("./getEntriesByDateRange");

    await expect(
      getEntriesByDateRange({
        dateFrom: "2026-04-01",
        dateTo: "2026-04-30",
      }),
    ).rejects.toThrow("User must be authenticated to read daily entries.");
  });

  it("throws when query fails", async () => {
    const { client } = createMockSupabase({
      queryResult: { data: null, error: { message: "db failed" } },
    });
    createClientMock.mockResolvedValue(client);

    const { getEntriesByDateRange } = await import("./getEntriesByDateRange");

    await expect(
      getEntriesByDateRange({
        dateFrom: "2026-04-01",
        dateTo: "2026-04-30",
      }),
    ).rejects.toThrow(
      "Failed to fetch entries between 2026-04-01 and 2026-04-30: db failed",
    );
  });
});