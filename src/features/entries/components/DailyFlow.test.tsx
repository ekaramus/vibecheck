import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DailyFlow } from "./DailyFlow";
import { useEntryByDate } from "../hooks/useEntryByDate";

vi.mock("../hooks/useEntryByDate", () => ({
  useEntryByDate: vi.fn(),
}));

vi.mock("./MorningEntryForm", () => ({
  MorningEntryForm: ({ date }: { date: string }) => (
    <div data-testid="morning-form">Morning form for {date}</div>
  ),
}));

vi.mock("./EveningEntryForm", () => ({
  EveningEntryForm: ({ date }: { date: string }) => (
    <div data-testid="evening-form">Evening form for {date}</div>
  ),
}));

vi.mock("./CompletedDaySummary", () => ({
  CompletedDaySummary: ({
    entry,
  }: {
    entry: { date: string; goalCompleted?: boolean };
  }) => <div data-testid="completed-summary">Completed summary for {entry.date}</div>,
}));

const mockedUseEntryByDate = vi.mocked(useEntryByDate);

function createEntryQueryMock(
  overrides?: Partial<ReturnType<typeof useEntryByDate>>,
) {
  return {
    data: null,
    isLoading: false,
    isError: false,
    isSuccess: true,
    error: null,
    ...overrides,
  } as ReturnType<typeof useEntryByDate>;
}

describe("DailyFlow", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockedUseEntryByDate.mockReturnValue(createEntryQueryMock());
  });

  afterEach(() => {
    cleanup();
  });

  it("shows loading state while today's flow is being fetched", () => {
    mockedUseEntryByDate.mockReturnValue(
      createEntryQueryMock({
        isLoading: true,
        isSuccess: false,
      }),
    );

    render(<DailyFlow date="2026-04-06" />);

    expect(screen.getByText("Loading today's flow...")).toBeInTheDocument();
  });

  it("shows error state when today's flow fails to load", () => {
    mockedUseEntryByDate.mockReturnValue(
      createEntryQueryMock({
        isError: true,
        error: new Error("Something went wrong"),
      }),
    );

    render(<DailyFlow date="2026-04-06" />);

    expect(
      screen.getByText("Failed to load today's flow: Something went wrong"),
    ).toBeInTheDocument();
  });

  it("shows the morning form when the daily flow state is morning", () => {
    mockedUseEntryByDate.mockReturnValue(
      createEntryQueryMock({
        data: null,
      }),
    );

    render(<DailyFlow date="2026-04-06" />);

    expect(screen.getByText("Morning check-in")).toBeInTheDocument();
    expect(screen.getByTestId("morning-form")).toBeInTheDocument();
    expect(screen.queryByTestId("evening-form")).not.toBeInTheDocument();
    expect(screen.queryByTestId("completed-summary")).not.toBeInTheDocument();
  });

  it("shows the evening form when the daily flow state is evening", () => {
    mockedUseEntryByDate.mockReturnValue(
      createEntryQueryMock({
        data: {
          id: "1",
          date: "2026-04-06",
          morningEnergy: 1,
          morningCompleted: true,
          createdAt: "2026-04-06T08:00:00.000Z",
          updatedAt: "2026-04-06T08:00:00.000Z",
        },
      }),
    );

    render(<DailyFlow date="2026-04-06" />);

    expect(screen.getByText("Evening reflection")).toBeInTheDocument();
    expect(screen.getByTestId("evening-form")).toBeInTheDocument();
    expect(screen.queryByTestId("morning-form")).not.toBeInTheDocument();
    expect(screen.queryByTestId("completed-summary")).not.toBeInTheDocument();
  });

  it("shows the completed summary when the daily flow state is completed", () => {
    mockedUseEntryByDate.mockReturnValue(
      createEntryQueryMock({
        data: {
          id: "1",
          date: "2026-04-06",
          goalCompleted: true,
          eveningCompleted: true,
          createdAt: "2026-04-06T08:00:00.000Z",
          updatedAt: "2026-04-06T20:00:00.000Z",
        },
      }),
    );

    render(<DailyFlow date="2026-04-06" />);

    expect(screen.getByTestId("completed-summary")).toBeInTheDocument();
    expect(screen.queryByTestId("morning-form")).not.toBeInTheDocument();
    expect(screen.queryByTestId("evening-form")).not.toBeInTheDocument();
  });

  it("treats morning energy plus goal as enough to move to the evening flow", () => {
    mockedUseEntryByDate.mockReturnValue(
      createEntryQueryMock({
        data: {
          id: "1",
          date: "2026-04-06",
          goal: "Finish issue 10",
          morningEnergy: 0,
          createdAt: "2026-04-06T08:00:00.000Z",
          updatedAt: "2026-04-06T08:00:00.000Z",
        },
      }),
    );

    render(<DailyFlow date="2026-04-06" />);

    expect(screen.getByTestId("evening-form")).toBeInTheDocument();
  });

  it("treats goalCompleted plus both evening reflections as enough to show completed state", () => {
    mockedUseEntryByDate.mockReturnValue(
      createEntryQueryMock({
        data: {
          id: "1",
          date: "2026-04-06",
          goalCompleted: false,
          eveningEngagement: 1,
          eveningProductivity: 0,
          createdAt: "2026-04-06T08:00:00.000Z",
          updatedAt: "2026-04-06T20:00:00.000Z",
        },
      }),
    );

    render(<DailyFlow date="2026-04-06" />);

    expect(screen.getByTestId("completed-summary")).toBeInTheDocument();
  });
});