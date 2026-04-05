import { renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useEntriesByDateRange } from "./useEntriesByDateRange";
import { createWrapper } from "./testUtils";

const fetchMock = vi.fn();

describe("useEntriesByDateRange", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it("fetches and returns entries for a date range", async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({
        data: [
          {
            id: "1",
            date: "2026-04-01",
            goal: "A",
            createdAt: "2026-04-01T08:00:00.000Z",
            updatedAt: "2026-04-01T20:00:00.000Z",
          },
          {
            id: "2",
            date: "2026-04-02",
            goal: "B",
            createdAt: "2026-04-02T08:00:00.000Z",
            updatedAt: "2026-04-02T20:00:00.000Z",
          },
        ],
      }),
    });

    const { result } = renderHook(
      () =>
        useEntriesByDateRange({
          dateFrom: "2026-04-01",
          dateTo: "2026-04-30",
        }),
      {
        wrapper: createWrapper(),
      },
    );

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(fetchMock).toHaveBeenCalledWith(
      "/api/entries/range?dateFrom=2026-04-01&dateTo=2026-04-30",
      {
        method: "GET",
        credentials: "include",
      },
    );

    expect(result.current.data).toHaveLength(2);
    expect(result.current.data?.[0].id).toBe("1");
    expect(result.current.data?.[1].goal).toBe("B");
  });

  it("returns an empty array when no entries exist", async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({
        data: [],
      }),
    });

    const { result } = renderHook(
      () =>
        useEntriesByDateRange({
          dateFrom: "2026-04-01",
          dateTo: "2026-04-30",
        }),
      {
        wrapper: createWrapper(),
      },
    );

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toEqual([]);
  });

  it("returns error state when request fails", async () => {
    fetchMock.mockResolvedValue({
      ok: false,
      json: async () => ({
        error: "Failed to fetch entries",
      }),
    });

    const { result } = renderHook(
      () =>
        useEntriesByDateRange({
          dateFrom: "2026-04-01",
          dateTo: "2026-04-30",
        }),
      {
        wrapper: createWrapper(),
      },
    );

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error?.message).toBe("Failed to fetch entries");
  });

  it("does not run when dateFrom or dateTo is missing", async () => {
    const { result } = renderHook(
      () =>
        useEntriesByDateRange({
          dateFrom: "",
          dateTo: "2026-04-30",
        }),
      {
        wrapper: createWrapper(),
      },
    );

    expect(fetchMock).not.toHaveBeenCalled();
    expect(result.current.fetchStatus).toBe("idle");
  });
});