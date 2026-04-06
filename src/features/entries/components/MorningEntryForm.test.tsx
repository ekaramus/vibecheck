import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MorningEntryForm } from "./MorningEntryForm";
import { useEntryByDate } from "../hooks/useEntryByDate";
import { useUpsertDailyEntry } from "../hooks/useUpsertDailyEntry";

vi.mock("../hooks/useEntryByDate", () => ({
  useEntryByDate: vi.fn(),
}));

vi.mock("../hooks/useUpsertDailyEntry", () => ({
  useUpsertDailyEntry: vi.fn(),
}));

afterEach(() => {
  cleanup();
});

const mockedUseEntryByDate = vi.mocked(useEntryByDate);
const mockedUseUpsertDailyEntry = vi.mocked(useUpsertDailyEntry);

function createEntryQueryMock(overrides?: Partial<ReturnType<typeof useEntryByDate>>) {
  return {
    data: null,
    isLoading: false,
    isError: false,
    isSuccess: true,
    error: null,
    ...overrides,
  } as ReturnType<typeof useEntryByDate>;
}

function createMutationMock() {
  return {
    mutate: vi.fn(),
    isPending: false,
    isError: false,
    isSuccess: false,
    error: null,
    data: undefined,
    reset: vi.fn(),
    status: "idle",
    variables: undefined,
    submittedAt: 0,
    failureCount: 0,
    failureReason: null,
    isIdle: true,
    isPaused: false,
  };
}

describe("MorningEntryForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mockedUseEntryByDate.mockReturnValue(createEntryQueryMock());
    mockedUseUpsertDailyEntry.mockReturnValue(createMutationMock() as ReturnType<
      typeof useUpsertDailyEntry
    >);
  });

  it("shows loading state while today’s entry is being fetched", () => {
    mockedUseEntryByDate.mockReturnValue(
      createEntryQueryMock({
        isLoading: true,
        isSuccess: false,
      }),
    );

    render(<MorningEntryForm date="2026-04-06" />);

    expect(screen.getByText("Loading today's entry...")).toBeInTheDocument();
  });

  it("preloads existing goal and morningEnergy", async () => {
    mockedUseEntryByDate.mockReturnValue(
      createEntryQueryMock({
        data: {
          id: "1",
          date: "2026-04-06",
          goal: "Write docs",
          morningEnergy: 1,
          createdAt: "2026-04-06T08:00:00.000Z",
          updatedAt: "2026-04-06T08:00:00.000Z",
        },
      }),
    );

    render(<MorningEntryForm date="2026-04-06" />);

    const goalInput = screen.getByLabelText(/goal for today/i) as HTMLInputElement;
    const highRadio = screen.getByRole("radio", { name: /high/i }) as HTMLInputElement;

    await waitFor(() => {
      expect(goalInput.value).toBe("Write docs");
      expect(highRadio.checked).toBe(true);
    });
  });

  it("allows saving with only morningEnergy", async () => {
    const mutation = createMutationMock();
    mockedUseUpsertDailyEntry.mockReturnValue(
      mutation as ReturnType<typeof useUpsertDailyEntry>,
    );

    render(<MorningEntryForm date="2026-04-06" />);

    fireEvent.click(screen.getByRole("radio", { name: /neutral/i }));
    fireEvent.click(screen.getByRole("button", { name: /save morning check-in/i }));

    await waitFor(() => {
      expect(mutation.mutate).toHaveBeenCalledTimes(1);
    });

    const [payload] = mutation.mutate.mock.calls[0];
    expect(payload).toEqual({
      date: "2026-04-06",
      goal: undefined,
      morningEnergy: 0,
    });
  });

  it("blocks submit when morningEnergy is missing", async () => {
    const mutation = createMutationMock();
    mockedUseUpsertDailyEntry.mockReturnValue(
      mutation as ReturnType<typeof useUpsertDailyEntry>,
    );

    render(<MorningEntryForm date="2026-04-06" />);

    fireEvent.change(screen.getByLabelText(/goal for today/i), {
      target: { value: "Prepare agenda" },
    });
    fireEvent.click(screen.getByRole("button", { name: /save morning check-in/i }));

    expect(await screen.findByText("Please select your morning energy.")).toBeInTheDocument();
    expect(mutation.mutate).not.toHaveBeenCalled();
  });

  it("calls the upsert mutation with the expected payload", async () => {
    const mutation = createMutationMock();
    mockedUseUpsertDailyEntry.mockReturnValue(
      mutation as ReturnType<typeof useUpsertDailyEntry>,
    );

    render(<MorningEntryForm date="2026-04-06" />);

    fireEvent.change(screen.getByLabelText(/goal for today/i), {
      target: { value: "  Finish issue 8  " },
    });
    fireEvent.click(screen.getByRole("radio", { name: /low/i }));
    fireEvent.click(screen.getByRole("button", { name: /save morning check-in/i }));

    await waitFor(() => {
      expect(mutation.mutate).toHaveBeenCalledTimes(1);
    });

    const [payload] = mutation.mutate.mock.calls[0];
    expect(payload).toEqual({
      date: "2026-04-06",
      goal: "Finish issue 8",
      morningEnergy: -1,
    });
  });

  it("shows success message after save", async () => {
    const mutation = createMutationMock();
    mutation.mutate = vi.fn((payload, options) => {
      options?.onSuccess?.(
        {
          id: "1",
          date: payload.date,
          goal: payload.goal,
          morningEnergy: payload.morningEnergy,
          createdAt: "2026-04-06T08:00:00.000Z",
          updatedAt: "2026-04-06T08:00:00.000Z",
        },
        payload,
        undefined,
      );
    });

    mockedUseUpsertDailyEntry.mockReturnValue(
      mutation as ReturnType<typeof useUpsertDailyEntry>,
    );

    render(<MorningEntryForm date="2026-04-06" />);

    fireEvent.click(screen.getByRole("radio", { name: /high/i }));
    fireEvent.click(screen.getByRole("button", { name: /save morning check-in/i }));

    expect(await screen.findByText("Morning check-in saved.")).toBeInTheDocument();
  });

  it("shows error message when save fails", async () => {
    const mutation = createMutationMock();
    mutation.mutate = vi.fn((payload, options) => {
      options?.onError?.(new Error("Failed to save entry"), payload, undefined);
    });

    mockedUseUpsertDailyEntry.mockReturnValue(
      mutation as ReturnType<typeof useUpsertDailyEntry>,
    );

    render(<MorningEntryForm date="2026-04-06" />);

    fireEvent.click(screen.getByRole("radio", { name: /high/i }));
    fireEvent.click(screen.getByRole("button", { name: /save morning check-in/i }));

    expect(await screen.findByText("Failed to save entry")).toBeInTheDocument();
  });
});