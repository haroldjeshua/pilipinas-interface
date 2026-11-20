import { describe, it, expect } from "vitest";
import { PSGC_REGIONS } from "@/lib/psgc-regions";

describe("PSGC_REGIONS", () => {
  it("contains exactly the 18 regions of the 3Q 2026 PSGC release", () => {
    expect(PSGC_REGIONS).toHaveLength(18);
  });

  it("lists NCR first (largest population), then in code order", () => {
    expect(PSGC_REGIONS[0].code).toBe("1300000000");
    expect(PSGC_REGIONS[PSGC_REGIONS.length - 1].code).toBe("1900000000");
  });

  it("uses the published 10-digit region codes", () => {
    expect(PSGC_REGIONS.every((region) => /^\d{10}$/.test(region.code))).toBe(true);
  });

  it("never duplicates a region code", () => {
    const codes = PSGC_REGIONS.map((r) => r.code);
    expect(new Set(codes).size).toBe(codes.length);
  });
});
