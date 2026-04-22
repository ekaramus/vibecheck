import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { CompletedDaySummary } from "./CompletedDaySummary";

describe("CompletedDaySummary", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders the completed summary heading and helper text", () => {
    render(
      <CompletedDaySummary
        entry={{
          id: "1",
          date: "2026-04-06",
          goalCompleted: true,
          eveningEngagement: 1,
          eveningProductivity: 0,
          createdAt: "2026-04-06T08:00:00.000Z",
          updatedAt: "2026-04-06T20:00:00.000Z",
        }}
      />,
    );

    expect(screen.getByText("Today complete")).toBeInTheDocument();
    expect(
      screen.getByText("Your daily check-ins are done"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("You can review today’s outcome below."),
    ).toBeInTheDocument();
  });

  it("shows the mapped labels for goal result, engagement, and productivity", () => {
    render(
      <CompletedDaySummary
        entry={{
          id: "1",
          date: "2026-04-06",
          goalCompleted: true,
          eveningEngagement: 1,
          eveningProductivity: -1,
          createdAt: "2026-04-06T08:00:00.000Z",
          updatedAt: "2026-04-06T20:00:00.000Z",
        }}
      />,
    );

    expect(screen.getByText("Goal result")).toBeInTheDocument();
    expect(screen.getByText("Completed")).toBeInTheDocument();

    expect(screen.getByText("Engagement")).toBeInTheDocument();
    expect(screen.getByText("High / Positive")).toBeInTheDocument();

    expect(screen.getByText("Productivity")).toBeInTheDocument();
    expect(screen.getByText("Low / Negative")).toBeInTheDocument();
  });

  it("shows fallback labels when values are not set", () => {
    render(
      <CompletedDaySummary
        entry={{
          id: "1",
          date: "2026-04-06",
          createdAt: "2026-04-06T08:00:00.000Z",
          updatedAt: "2026-04-06T20:00:00.000Z",
        }}
      />,
    );

    const notSetLabels = screen.getAllByText("Not set");
    expect(notSetLabels).toHaveLength(3);
  });

  it("shows 'Not completed' when goalCompleted is false", () => {
    render(
      <CompletedDaySummary
        entry={{
          id: "1",
          date: "2026-04-06",
          goalCompleted: false,
          eveningEngagement: 0,
          eveningProductivity: 1,
          createdAt: "2026-04-06T08:00:00.000Z",
          updatedAt: "2026-04-06T20:00:00.000Z",
        }}
      />,
    );

    expect(screen.getByText("Not completed")).toBeInTheDocument();
    expect(screen.getByText("Neutral")).toBeInTheDocument();
    expect(screen.getByText("High / Positive")).toBeInTheDocument();
  });
});