import { renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useEntryByDate } from "./useEntryByDate";
import { createWrapper } from "./testUtils";

const fetchMock = vi.fn();

describe("useEntryByDate", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it("fetches and returns entry data", async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({
        data: {
          id: "1",
          date: "2026-04-05",
          goal: "Write tests",
          goalCompleted: true,
          morningEnergy: 1,
          eveningEngagement: 0,
          eveningProductivity: 1,
          notes: "done",
          createdAt: "2026-04-05T08:00:00.000Z",
          updatedAt: "2026-04-05T20:00:00.000Z",
        },
      }),
    });

    const { result } = renderHook(() => useEntryByDate("2026-04-05"), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(fetchMock).toHaveBeenCalledWith(
      "/api/entries/by-date?date=2026-04-05",
      {
        method: "GET",
        credentials: "include",
      },
    );

    expect(result.current.data).toEqual({
      id: "1",
      date: "2026-04-05",
      goal: "Write tests",
      goalCompleted: true,
      morningEnergy: 1,
      eveningEngagement: 0,
      eveningProductivity: 1,
      notes: "done",
      createdAt: "2026-04-05T08:00:00.000Z",
      updatedAt: "2026-04-05T20:00:00.000Z",
    });
  });

  it("returns null when no entry exists", async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({
        data: null,
      }),
    });

    const { result } = renderHook(() => useEntryByDate("2026-04-05"), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toBeNull();
  });

  it("returns error state when request fails", async () => {
    fetchMock.mockResolvedValue({
      ok: false,
      json: async () => ({
        error: "Failed to fetch entry",
      }),
    });

    const { result } = renderHook(() => useEntryByDate("2026-04-05"), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error?.message).toBe("Failed to fetch entry");
  });

  it("does not run when date is empty", async () => {
    const { result } = renderHook(() => useEntryByDate(""), {
      wrapper: createWrapper(),
    });

    expect(fetchMock).not.toHaveBeenCalled();
    expect(result.current.fetchStatus).toBe("idle");
  });
});