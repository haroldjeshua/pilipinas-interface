import { describe, it, expect } from "vitest";
import { PSGC_REGIONS } from "@/lib/psgc-regions";

describe("PSGC_REGIONS", () => {
  it("contains exactly the 17 regions of the PSGC hierarchy", () => {
    expect(PSGC_REGIONS).toHaveLength(17);
  });

  it("lists NCR first (largest population), then in code order", () => {
    expect(PSGC_REGIONS[0].code).toBe("13");
    expect(PSGC_REGIONS[PSGC_REGIONS.length - 1].code).toBe("15");
  });

  it("never duplicates a region code", () => {
    const codes = PSGC_REGIONS.map((r) => r.code);
    expect(new Set(codes).size).toBe(codes.length);
  });
});
