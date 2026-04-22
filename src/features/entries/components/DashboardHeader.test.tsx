import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { DashboardHeader } from "./DashboardHeader";

describe("DashboardHeader", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders heading, date, and email", () => {
    render(
      <DashboardHeader
        email="user@example.com"
        dateLabel="Monday, April 22, 2026"
      />,
    );

    expect(screen.getByText("Your day at a glance")).toBeInTheDocument();
    expect(screen.getByText("Monday, April 22, 2026")).toBeInTheDocument();
    expect(screen.getByText("Signed in as user@example.com")).toBeInTheDocument();
  });
});