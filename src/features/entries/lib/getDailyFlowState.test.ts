import { describe, expect, it } from "vitest";
import { getDailyFlowState } from "./getDailyFlowState";

describe("getDailyFlowState", () => {
  it("returns morning when no entry exists", () => {
    expect(getDailyFlowState(null)).toBe("morning");
  });

  it("returns morning when only morning energy is set without goal or explicit completion", () => {
    expect(
      getDailyFlowState({
        date: "2026-04-06",
        morningEnergy: 1,
      }),
    ).toBe("morning");
  });

  it("returns evening when morning energy is set and goal exists", () => {
    expect(
      getDailyFlowState({
        date: "2026-04-06",
        morningEnergy: 1,
        goal: "Finish issue 10",
      }),
    ).toBe("evening");
  });

  it("returns evening when morning is explicitly completed", () => {
    expect(
      getDailyFlowState({
        date: "2026-04-06",
        morningEnergy: 0,
        morningCompleted: true,
      }),
    ).toBe("evening");
  });

  it("returns completed when goalCompleted and both evening reflections are set", () => {
    expect(
      getDailyFlowState({
        date: "2026-04-06",
        goalCompleted: true,
        eveningEngagement: 1,
        eveningProductivity: 1,
      }),
    ).toBe("completed");
  });

  it("returns completed when evening is explicitly completed", () => {
    expect(
      getDailyFlowState({
        date: "2026-04-06",
        goalCompleted: false,
        eveningCompleted: true,
      }),
    ).toBe("completed");
  });
});