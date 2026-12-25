import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { ProvenanceNote } from "@/components/ui/provenance-note";

describe("ProvenanceNote", () => {
  it("renders the fixed summary label", () => {
    render(<ProvenanceNote kind="summary" />);
    expect(screen.getByText("Summary, not official text.")).toBeInTheDocument();
  });

  it("renders the illustration label", () => {
    render(<ProvenanceNote kind="illustration" />);
    expect(screen.getByText("Illustration, not official text.")).toBeInTheDocument();
  });

  it("links the source name when a href is given", () => {
    render(
      <ProvenanceNote
        kind="summary"
        sourceLabel="Official Gazette"
        sourceHref="https://www.officialgazette.gov.ph/"
      />,
    );
    const link = screen.getByRole("link", { name: "Official Gazette" });
    expect(link).toHaveAttribute("href", "https://www.officialgazette.gov.ph/");
    expect(link).toHaveAttribute("target", "_blank");
  });

  it("renders the source as plain text without a href", () => {
    render(<ProvenanceNote kind="sample" sourceLabel="Study data" />);
    expect(screen.getByText(/Sample record\./)).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
