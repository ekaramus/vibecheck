import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { EveningEntryForm } from "./EveningEntryForm";
import { useEntryByDate } from "../hooks/useEntryByDate";
import { useUpsertDailyEntry } from "../hooks/useUpsertDailyEntry";
import { CreateDailyEntryInput, DailyEntry } from "../types";
import { UseMutationResult } from "@tanstack/react-query";

vi.mock("../hooks/useEntryByDate", () => ({
  useEntryByDate: vi.fn(),
}));

vi.mock("../hooks/useUpsertDailyEntry", () => ({
  useUpsertDailyEntry: vi.fn(),
}));

const mockedUseEntryByDate = vi.mocked(useEntryByDate);
const mockedUseUpsertDailyEntry = vi.mocked(useUpsertDailyEntry);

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

describe("EveningEntryForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mockedUseEntryByDate.mockReturnValue(createEntryQueryMock());
    mockedUseUpsertDailyEntry.mockReturnValue(
        createMutationMock() as unknown as UseMutationResult<
            DailyEntry,
            Error,
            CreateDailyEntryInput,
            unknown
        >,
    );
  });

  afterEach(() => {
    cleanup();
  });

  it("shows loading state while today’s entry is being fetched", () => {
    mockedUseEntryByDate.mockReturnValue(
      createEntryQueryMock({
        isLoading: true,
        isSuccess: false,
      }),
    );

    render(<EveningEntryForm date="2026-04-06" />);

    expect(screen.getByText("Loading today's entry...")).toBeInTheDocument();
  });

  it("preloads existing evening values", async () => {
    mockedUseEntryByDate.mockReturnValue(
      createEntryQueryMock({
        data: {
          id: "1",
          date: "2026-04-06",
          goalCompleted: true,
          eveningEngagement: 1,
          eveningProductivity: -1,
          createdAt: "2026-04-06T08:00:00.000Z",
          updatedAt: "2026-04-06T20:00:00.000Z",
        },
      }),
    );

    render(<EveningEntryForm date="2026-04-06" />);

    const yesRadio = screen.getByRole("radio", { name: /Yes/i }) as HTMLInputElement;
    
    const engagementFieldset = screen.getByText("Evening engagement").closest("fieldset")!;
    const empoweredRadio = within(engagementFieldset).getByRole("radio", {
      name: /Empowered/i,
    }) as HTMLInputElement;
    
    const productivityFieldset = screen.getByText("Evening productivity").closest("fieldset")!;
    const blockedRadio = within(productivityFieldset).getByRole("radio", {
      name: /Blocked/i,
    }) as HTMLInputElement;

    await waitFor(() => {
      expect(yesRadio.checked).toBe(true);
      expect(empoweredRadio.checked).toBe(true);
      expect(blockedRadio.checked).toBe(true);
    });
  });

  it("blocks submit when required evening fields are missing", async () => {
    const mutation = createMutationMock();
    mockedUseUpsertDailyEntry.mockReturnValue(
      mutation as unknown as ReturnType<typeof useUpsertDailyEntry>,
    );

    render(<EveningEntryForm date="2026-04-06" />);

    fireEvent.click(screen.getByRole("button", { name: /save evening reflection/i }));

    expect(
      await screen.findByText("Please select whether you completed your goal."),
    ).toBeInTheDocument();
    expect(mutation.mutate).not.toHaveBeenCalled();
  });

  it("calls the upsert mutation with the expected payload", async () => {
    const mutation = createMutationMock();
    mockedUseUpsertDailyEntry.mockReturnValue(
      mutation as unknown as ReturnType<typeof useUpsertDailyEntry>,
    );

    render(<EveningEntryForm date="2026-04-06" />);

    fireEvent.click(screen.getByRole("radio", { name: /No/i }));
    
    // Use within() to scope the query to the "Evening engagement" fieldset
    const engagementFieldset = screen.getByText("Evening engagement").closest("fieldset")!;
    fireEvent.click(within(engagementFieldset).getByRole("radio", { name: /Neutral/i }));
    
    // Use within() to scope the query to the "Evening productivity" fieldset
    const productivityFieldset = screen.getByText("Evening productivity").closest("fieldset")!;
    fireEvent.click(within(productivityFieldset).getByRole("radio", { name: /Productive/i }));
    
    fireEvent.click(screen.getByRole("button", { name: /save evening reflection/i }));

    await waitFor(() => {
      expect(mutation.mutate).toHaveBeenCalledTimes(1);
    });

    const [payload] = mutation.mutate.mock.calls[0];
    expect(payload).toEqual({
      date: "2026-04-06",
      goalCompleted: false,
      eveningEngagement: 0,
      eveningProductivity: 1,
    });
  });

  it("shows success message after save", async () => {
    const mutation = createMutationMock();
    mutation.mutate = vi.fn((payload, options) => {
      options?.onSuccess?.(
        {
          id: "1",
          date: payload.date,
          goalCompleted: payload.goalCompleted,
          eveningEngagement: payload.eveningEngagement,
          eveningProductivity: payload.eveningProductivity,
          createdAt: "2026-04-06T08:00:00.000Z",
          updatedAt: "2026-04-06T20:00:00.000Z",
        },
        payload,
        undefined,
      );
    });

    mockedUseUpsertDailyEntry.mockReturnValue(
      mutation as unknown as ReturnType<typeof useUpsertDailyEntry>,
    );

    render(<EveningEntryForm date="2026-04-06" />);

    fireEvent.click(screen.getByRole("radio", { name: /Yes/i }));
    fireEvent.click(screen.getByRole("radio", { name: /Empowered/i }));
    fireEvent.click(screen.getByRole("radio", { name: /Productive/i }));
    fireEvent.click(screen.getByRole("button", { name: /save evening reflection/i }));

    expect(await screen.findByText("Evening reflection saved.")).toBeInTheDocument();
  });

  it("shows error message when save fails", async () => {
    const mutation = createMutationMock();
    mutation.mutate = vi.fn((payload, options) => {
      options?.onError?.(new Error("Failed to save evening reflection"), payload, undefined);
    });

    mockedUseUpsertDailyEntry.mockReturnValue(
      mutation as unknown as ReturnType<typeof useUpsertDailyEntry>,
    );

    render(<EveningEntryForm date="2026-04-06" />);

    fireEvent.click(screen.getByRole("radio", { name: /Yes/i }));
    fireEvent.click(screen.getByRole("radio", { name: /Empowered/i }));
    fireEvent.click(screen.getByRole("radio", { name: /Productive/i }));
    fireEvent.click(screen.getByRole("button", { name: /save evening reflection/i }));

    expect(
      await screen.findByText("Failed to save evening reflection"),
    ).toBeInTheDocument();
  });
});