import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { LocationSelector, type PsgcEntry } from "@/components/ui/location-selector";
import { PSGC_REGIONS } from "@/lib/psgc-regions";

const region = PSGC_REGIONS.find((r) => r.code.startsWith("04")) ?? PSGC_REGIONS[0];

const DEMO_DATA: PsgcEntry[] = [
  { code: "DEMO-P1", name: "LAGUNA", level: "province", parentCode: region.code },
  { code: "DEMO-C1", name: "SANTA CRUZ", level: "city", parentCode: "DEMO-P1" },
  { code: "DEMO-B1", name: "POBLACION II", level: "barangay", parentCode: "DEMO-C1" },
];

describe("LocationSelector cascade gating", () => {
  it("shows only the region step before anything is chosen", () => {
    render(<LocationSelector data={DEMO_DATA} />);
    expect(screen.getByText("Rehiyon")).toBeInTheDocument();
    expect(screen.queryByText("Lalawigan")).not.toBeInTheDocument();
    expect(screen.queryByText("Lungsod/Bayan")).not.toBeInTheDocument();
  });

  it("reveals the province step once a region is selected, city still hidden", () => {
    render(
      <LocationSelector
        data={DEMO_DATA}
        defaultValue={{ region: region.code, province: "", city: "", barangay: "" }}
      />,
    );
    expect(screen.getByText("Lalawigan")).toBeInTheDocument();
    expect(screen.queryByText("Lungsod/Bayan")).not.toBeInTheDocument();
  });

  it("reveals the city step once a province is selected", () => {
    render(
      <LocationSelector
        data={DEMO_DATA}
        defaultValue={{ region: region.code, province: "DEMO-P1", city: "", barangay: "" }}
      />,
    );
    expect(screen.getByText("Lungsod/Bayan")).toBeInTheDocument();
    expect(screen.queryByText("Barangay")).not.toBeInTheDocument();
  });

  it("offers English labels on request", () => {
    render(<LocationSelector data={DEMO_DATA} lang="en" />);
    expect(screen.getByText("Region")).toBeInTheDocument();
    expect(screen.queryByText("Rehiyon")).not.toBeInTheDocument();
  });
});
