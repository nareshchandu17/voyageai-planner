import { describe, expect, it } from "vitest";
import { getInclusiveDateCount } from "@/lib/itineraryExports";

describe("getInclusiveDateCount", () => {
  it("counts both the first and last dates in a trip range", () => {
    expect(getInclusiveDateCount("2026-09-10", "2026-09-12")).toBe(3);
  });

  it("returns one day for a same-day trip and rejects invalid ranges", () => {
    expect(getInclusiveDateCount("2026-09-10", "2026-09-10")).toBe(1);
    expect(getInclusiveDateCount("2026-02-31", "2026-03-02")).toBeNull();
    expect(getInclusiveDateCount("2026-09-12", "2026-09-10")).toBeNull();
  });
});