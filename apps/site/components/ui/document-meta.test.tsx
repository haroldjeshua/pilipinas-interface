import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { DocumentMeta } from "@/components/ui/document-meta";

describe("DocumentMeta", () => {
  it("renders label and value pairs as a definition list", () => {
    render(
      <DocumentMeta
        fields={[
          ["Type", "Memorandum Circular"],
          ["Number", "141"],
          ["Signed", "23 November 2026"],
        ]}
      />,
    );
    expect(screen.getByText("Type")).toBeInTheDocument();
    expect(screen.getByText("Memorandum Circular")).toBeInTheDocument();
    expect(screen.getByText("141")).toBeInTheDocument();
  });

  it("renders an optional title above the rows", () => {
    render(<DocumentMeta title="Provenance" fields={[["Office", "Office of the President"]]} />);
    expect(screen.getByText("Provenance")).toBeInTheDocument();
  });

  it("applies mono and tabular styling to values when mono is set", () => {
    const { container } = render(
      <DocumentMeta mono fields={[["Number", "141"]]} />,
    );
    expect(container.querySelector("dd")?.className).toContain("tabular-nums");
  });
});
