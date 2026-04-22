import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { TodayStatusCard } from "./TodayStatusCard";

describe("TodayStatusCard", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders morning state", () => {
    render(<TodayStatusCard state="morning" />);
    expect(screen.getByText("Morning pending")).toBeInTheDocument();
  });

  it("renders evening state", () => {
    render(<TodayStatusCard state="evening" />);
    expect(screen.getByText("Evening pending")).toBeInTheDocument();
  });

  it("renders completed state", () => {
    render(<TodayStatusCard state="completed" />);
    expect(screen.getByText("Day completed")).toBeInTheDocument();
  });
});