import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TodayEntryWidget } from "./TodayEntryWidget";
import { useTodayEntry } from "../hooks/useTodayEntry";

vi.mock("../hooks/useTodayEntry", () => ({
  useTodayEntry: vi.fn(),
}));

const mockedUseTodayEntry = vi.mocked(useTodayEntry);

function createTodayEntryMock(
  overrides?: Partial<ReturnType<typeof useTodayEntry>>,
) {
  return {
    today: "2026-04-22",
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
    ...overrides,
  } as ReturnType<typeof useTodayEntry>;
}

describe("TodayEntryWidget", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockedUseTodayEntry.mockReturnValue(createTodayEntryMock());
  });

  afterEach(() => {
    cleanup();
  });

  it("shows loading state", () => {
    mockedUseTodayEntry.mockReturnValue(
      createTodayEntryMock({
        isLoading: true,
        isSuccess: false,
      }),
    );

    render(<TodayEntryWidget />);

    expect(screen.getByText("Loading today's entry...")).toBeInTheDocument();
  });

  it("shows error state", () => {
    mockedUseTodayEntry.mockReturnValue(
      createTodayEntryMock({
        isError: true,
        error: new Error("Failed to load widget"),
      }),
    );

    render(<TodayEntryWidget />);

    expect(
      screen.getByText("Failed to load today's entry: Failed to load widget"),
    ).toBeInTheDocument();
  });

  it("shows empty state when no entry exists", () => {
    mockedUseTodayEntry.mockReturnValue(
      createTodayEntryMock({
        data: null,
      }),
    );

    render(<TodayEntryWidget />);

    expect(screen.getByText("Today's entry")).toBeInTheDocument();
    expect(screen.getByText("2026-04-22")).toBeInTheDocument();
    expect(
      screen.getByText("No entry has been created for today yet."),
    ).toBeInTheDocument();
  });

  it("shows today's entry snapshot when entry exists", () => {
    mockedUseTodayEntry.mockReturnValue(
      createTodayEntryMock({
        data: {
          id: "1",
          date: "2026-04-22",
          goal: "Finish dashboard",
          morningEnergy: 1,
          goalCompleted: false,
          eveningEngagement: 0,
          eveningProductivity: -1,
          createdAt: "2026-04-22T08:00:00.000Z",
          updatedAt: "2026-04-22T20:00:00.000Z",
        },
      }),
    );

    render(<TodayEntryWidget />);

    expect(screen.getByText("Finish dashboard")).toBeInTheDocument();
    expect(screen.getByText("High / Positive")).toBeInTheDocument();
    expect(screen.getByText("No")).toBeInTheDocument();
    expect(screen.getByText("Neutral")).toBeInTheDocument();
    expect(screen.getByText("Low / Negative")).toBeInTheDocument();
  });

  it("shows fallback labels when optional values are missing", () => {
    mockedUseTodayEntry.mockReturnValue(
      createTodayEntryMock({
        data: {
          id: "1",
          date: "2026-04-22",
          createdAt: "2026-04-22T08:00:00.000Z",
          updatedAt: "2026-04-22T20:00:00.000Z",
        },
      }),
    );

    render(<TodayEntryWidget />);

    expect(screen.getByText("No written goal")).toBeInTheDocument();

    const notSetLabels = screen.getAllByText("Not set");
    expect(notSetLabels).toHaveLength(4);
  });
});