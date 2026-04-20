import { renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useUpsertDailyEntry } from "./useUpsertDailyEntry";
import { createTestQueryClient, createWrapper } from "./testUtils";
import { entryQueryKeys } from "./queryKeys";

const fetchMock = vi.fn();

describe("useUpsertDailyEntry", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it("saves an entry successfully", async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({
        data: {
          id: "1",
          date: "2026-04-05",
          goal: "Save entry",
          morningEnergy: 1,
          morningCompleted: true,
          createdAt: "2026-04-05T08:00:00.000Z",
          updatedAt: "2026-04-05T08:00:00.000Z",
        },
      }),
    });

    const queryClient = createTestQueryClient();
    const invalidateSpy = vi.spyOn(queryClient, "invalidateQueries");

    const { result } = renderHook(() => useUpsertDailyEntry(), {
      wrapper: createWrapper(queryClient),
    });

    result.current.mutate({
      date: "2026-04-05",
      goal: "Save entry",
      morningEnergy: 1,
      morningCompleted: true,
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(fetchMock).toHaveBeenCalledWith("/api/entries/upsert", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        date: "2026-04-05",
        goal: "Save entry",
        morningEnergy: 1,
        morningCompleted: true,
      }),
    });

    expect(result.current.data?.morningCompleted).toBe(true);

    expect(invalidateSpy).toHaveBeenCalledWith({
      queryKey: entryQueryKeys.byDate("2026-04-05"),
    });

    expect(invalidateSpy).toHaveBeenCalledWith({
      queryKey: entryQueryKeys.all,
    });
  });

  it("returns error state when the request fails", async () => {
    fetchMock.mockResolvedValue({
      ok: false,
      json: async () => ({
        error: "Failed to save entry",
      }),
    });

    const { result } = renderHook(() => useUpsertDailyEntry(), {
      wrapper: createWrapper(),
    });

    result.current.mutate({
      date: "2026-04-05",
      goal: "Fail",
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error?.message).toBe("Failed to save entry");
  });

  it("returns error when response succeeds but no entry is returned", async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({}),
    });

    const { result } = renderHook(() => useUpsertDailyEntry(), {
      wrapper: createWrapper(),
    });

    result.current.mutate({
      date: "2026-04-05",
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error?.message).toBe(
      "No entry returned from upsert",
    );
  });
});