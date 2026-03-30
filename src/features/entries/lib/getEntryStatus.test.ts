// src/features/entries/lib/getEntryStatus.test.ts

import { describe, expect, it } from "vitest";
import { getEntryStatus } from "./getEntryStatus";
import type { DailyEntry } from "../types";

const TODAY = "2026-03-29";

const baseEntry: Partial<DailyEntry> = {
  date: TODAY,
  goal: "Finish issue 3",
  notes: "test entry",
  createdAt: "2026-03-29T08:00:00.000Z",
  updatedAt: "2026-03-29T08:00:00.000Z",
};

describe("getEntryStatus", () => {
  it("returns empty when entry is undefined", () => {
    expect(getEntryStatus({ entry: undefined, today: TODAY })).toBe("empty");
  });

  it("returns empty when entry is null", () => {
    expect(getEntryStatus({ entry: null, today: TODAY })).toBe("empty");
  });

  it("returns empty when date is missing", () => {
    expect(
      getEntryStatus({
        entry: { ...baseEntry, date: undefined },
        today: TODAY,
      }),
    ).toBe("empty");
  });

  it("returns empty for a future entry with no goal", () => {
    expect(
      getEntryStatus({
        entry: {
          ...baseEntry,
          date: "2026-03-30",
          goal: undefined,
        },
        today: TODAY,
      }),
    ).toBe("empty");
  });

  it("returns empty for a future entry with an empty-string goal", () => {
    expect(
      getEntryStatus({
        entry: {
          ...baseEntry,
          date: "2026-03-30",
          goal: "",
        },
        today: TODAY,
      }),
    ).toBe("empty");
  });

  it("returns planned for a future entry that has a goal but no reflections", () => {
    expect(
      getEntryStatus({
        entry: {
          ...baseEntry,
          date: "2026-03-30",
          goal: "Plan tomorrow",
        },
        today: TODAY,
      }),
    ).toBe("planned");
  });

  it("returns completed when evening reflection is fully present for today", () => {
    expect(
      getEntryStatus({
        entry: {
          ...baseEntry,
          morningEnergy: 1,
          eveningEngagement: 1,
          eveningProductivity: 1,
          goalCompleted: true,
        },
        today: TODAY,
      }),
    ).toBe("completed");
  });

  it("returns completed even if goalCompleted is false, as long as evening reflection is fully present", () => {
    expect(
      getEntryStatus({
        entry: {
          ...baseEntry,
          morningEnergy: 0,
          eveningEngagement: -1,
          eveningProductivity: 1,
          goalCompleted: false,
        },
        today: TODAY,
      }),
    ).toBe("completed");
  });

  it("returns completed even without morningEnergy if evening reflection is fully present", () => {
    expect(
      getEntryStatus({
        entry: {
          ...baseEntry,
          eveningEngagement: 0,
          eveningProductivity: 1,
          goalCompleted: true,
        },
        today: TODAY,
      }),
    ).toBe("completed");
  });

  it("returns in_progress for today when morningEnergy is present and evening reflection is incomplete", () => {
    expect(
      getEntryStatus({
        entry: {
          ...baseEntry,
          morningEnergy: 1,
        },
        today: TODAY,
      }),
    ).toBe("in_progress");
  });

  it("returns in_progress for today when only part of the evening reflection is present but morningEnergy exists", () => {
    expect(
      getEntryStatus({
        entry: {
          ...baseEntry,
          morningEnergy: 1,
          eveningEngagement: 1,
        },
        today: TODAY,
      }),
    ).toBe("in_progress");
  });

  it("returns in_progress for today when goalCompleted is present but evening reflection is incomplete and morningEnergy exists", () => {
    expect(
      getEntryStatus({
        entry: {
          ...baseEntry,
          morningEnergy: -1,
          goalCompleted: true,
        },
        today: TODAY,
      }),
    ).toBe("in_progress");
  });

  it("returns in_progress for today when there is a goal but no morning check-in and no full evening reflection", () => {
    expect(
      getEntryStatus({
        entry: {
          ...baseEntry,
        },
        today: TODAY,
      }),
    ).toBe("empty");
  });

  it("returns empty for today when there is no goal and no morning check-in", () => {
    expect(
      getEntryStatus({
        entry: {
          ...baseEntry,
          goal: undefined,
        },
        today: TODAY,
      }),
    ).toBe("empty");
  });

  it("returns missed for a past entry with no morning check-in and no evening reflection", () => {
    expect(
      getEntryStatus({
        entry: {
          ...baseEntry,
          date: "2026-03-28",
        },
        today: TODAY,
      }),
    ).toBe("missed");
  });

  it("returns missed for a past entry with morning check-in only", () => {
    expect(
      getEntryStatus({
        entry: {
          ...baseEntry,
          date: "2026-03-28",
          morningEnergy: 1,
        },
        today: TODAY,
      }),
    ).toBe("missed");
  });

  it("returns missed for a past entry with partial evening reflection", () => {
    expect(
      getEntryStatus({
        entry: {
          ...baseEntry,
          date: "2026-03-28",
          eveningEngagement: 1,
        },
        today: TODAY,
      }),
    ).toBe("missed");
  });

  it("returns completed for a past entry when full evening reflection is present", () => {
    expect(
      getEntryStatus({
        entry: {
          ...baseEntry,
          date: "2026-03-28",
          morningEnergy: 0,
          eveningEngagement: 1,
          eveningProductivity: 0,
          goalCompleted: true,
        },
        today: TODAY,
      }),
    ).toBe("completed");
  });

  it("returns planned for a future entry when full evening reflection is present", () => {
    expect(
      getEntryStatus({
        entry: {
          ...baseEntry,
          date: "2026-03-30",
          eveningEngagement: 1,
          eveningProductivity: 1,
          goalCompleted: true,
        },
        today: TODAY,
      }),
    ).toBe("planned");
  });
});