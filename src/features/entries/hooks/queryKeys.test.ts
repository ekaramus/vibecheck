import { describe, expect, it } from "vitest";
import { entryQueryKeys } from "./queryKeys";

describe("entryQueryKeys", () => {
  it("returns the root key", () => {
    expect(entryQueryKeys.all).toEqual(["entries"]);
  });

  it("returns the by-date key", () => {
    expect(entryQueryKeys.byDate("2026-04-05")).toEqual([
      "entries",
      "by-date",
      "2026-04-05",
    ]);
  });

  it("returns the by-range key", () => {
    expect(entryQueryKeys.byRange("2026-04-01", "2026-04-30")).toEqual([
      "entries",
      "by-range",
      "2026-04-01",
      "2026-04-30",
    ]);
  });
});