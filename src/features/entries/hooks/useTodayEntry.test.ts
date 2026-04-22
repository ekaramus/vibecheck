import { renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useTodayEntry } from "./useTodayEntry";
import { useEntryByDate } from "./useEntryByDate";

vi.mock("./useEntryByDate", () => ({
  useEntryByDate: vi.fn(),
}));

const mockedUseEntryByDate = vi.mocked(useEntryByDate);

describe("useTodayEntry", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mockedUseEntryByDate.mockReturnValue({
      data: null,
      isLoading: false,
      isError: false,
      isSuccess: true,
      error: null,
      status: "success",
      fetchStatus: "idle",
      isFetching: false,
      isPending: false,
      isRefetching: false,
      refetch: vi.fn(),
    } as ReturnType<typeof useEntryByDate>);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("uses the provided dateOverride when passed", () => {
    const { result } = renderHook(() =>
      useTodayEntry({ dateOverride: "2026-04-22" }),
    );

    expect(mockedUseEntryByDate).toHaveBeenCalledWith("2026-04-22");
    expect(result.current.today).toBe("2026-04-22");
  });

  it("computes today's local date when dateOverride is not provided", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 3, 22, 9, 30, 0)); // April 22, 2026 local time

    const { result } = renderHook(() => useTodayEntry());

    expect(mockedUseEntryByDate).toHaveBeenCalledWith("2026-04-22");
    expect(result.current.today).toBe("2026-04-22");
  });

  it("passes through the query state from useEntryByDate", () => {
    mockedUseEntryByDate.mockReturnValue({
      data: {
        id: "1",
        date: "2026-04-22",
        goal: "Finish dashboard",
        createdAt: "2026-04-22T08:00:00.000Z",
        updatedAt: "2026-04-22T08:00:00.000Z",
      },
      isLoading: false,
      isError: false,
      isSuccess: true,
      error: null,
      status: "success",
      fetchStatus: "idle",
      isFetching: false,
      isPending: false,
      isRefetching: false,
      refetch: vi.fn(),
    } as ReturnType<typeof useEntryByDate>);

    const { result } = renderHook(() =>
      useTodayEntry({ dateOverride: "2026-04-22" }),
    );

    expect(result.current.data).toEqual({
      id: "1",
      date: "2026-04-22",
      goal: "Finish dashboard",
      createdAt: "2026-04-22T08:00:00.000Z",
      updatedAt: "2026-04-22T08:00:00.000Z",
    });

    expect(result.current.isSuccess).toBe(true);
    expect(result.current.isLoading).toBe(false);
  });
});