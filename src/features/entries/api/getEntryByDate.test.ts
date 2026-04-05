// src/features/entries/api/getEntryByDate.test.ts
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createMockSupabase } from "./testUtils";

const createClientMock = vi.fn();

vi.mock("@/shared/lib/supabase/server", () => ({
  createClient: createClientMock,
}));

describe("getEntryByDate", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
  });

  it("returns null when no entry exists", async () => {
    const { client, spies } = createMockSupabase({
      queryResult: { data: null, error: null },
    });
    createClientMock.mockResolvedValue(client);

    const { getEntryByDate } = await import("./getEntryByDate");
    const result = await getEntryByDate("2026-04-05");

    expect(result).toBeNull();
    expect(spies.from).toHaveBeenCalledWith("daily_entries");
  });

  it("returns mapped entry when row exists", async () => {
    const { client } = createMockSupabase({
      queryResult: {
        data: {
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
        },
        error: null,
      },
    });
    createClientMock.mockResolvedValue(client);

    const { getEntryByDate } = await import("./getEntryByDate");
    const result = await getEntryByDate("2026-04-05");

    expect(result?.id).toBe("1");
    expect(result?.goal).toBe("Write tests");
  });

  it("throws when auth lookup fails", async () => {
    const { client } = createMockSupabase({
      userError: { message: "auth failed" },
    });
    createClientMock.mockResolvedValue(client);

    const { getEntryByDate } = await import("./getEntryByDate");

    await expect(getEntryByDate("2026-04-05")).rejects.toThrow(
      "Failed to get authenticated user: auth failed",
    );
  });

  it("throws when no authenticated user exists", async () => {
    const { client } = createMockSupabase({ user: null });
    createClientMock.mockResolvedValue(client);

    const { getEntryByDate } = await import("./getEntryByDate");

    await expect(getEntryByDate("2026-04-05")).rejects.toThrow(
      "User must be authenticated to read daily entries.",
    );
  });

  it("throws when query fails", async () => {
    const { client } = createMockSupabase({
      queryResult: { data: null, error: { message: "db failed" } },
    });
    createClientMock.mockResolvedValue(client);

    const { getEntryByDate } = await import("./getEntryByDate");

    await expect(getEntryByDate("2026-04-05")).rejects.toThrow(
      "Failed to fetch entry for 2026-04-05: db failed",
    );
  });
});