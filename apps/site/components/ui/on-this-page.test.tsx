import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { OnThisPage } from "@/components/ui/on-this-page";

describe("OnThisPage", () => {
  it("names the nav, links every explicit item and marks the first current", () => {
    render(
      <OnThisPage
        items={[
          { id: "one", text: "One", level: 2 },
          { id: "two", text: "Two", level: 3 },
        ]}
      />
    );

    expect(screen.getByRole("navigation", { name: "On this page" })).toBeInTheDocument();
    const first = screen.getByRole("link", { name: "One" });
    const second = screen.getByRole("link", { name: "Two" });
    expect(first).toHaveAttribute("href", "#one");
    expect(first).toHaveAttribute("aria-current", "location");
    expect(second).toHaveAttribute("href", "#two");
    expect(second).not.toHaveAttribute("aria-current");
  });

  it("scans a scope and excludes headings marked data-toc-ignore", () => {
    render(
      <div data-toc-scope>
        <h2 data-toc-ignore>Example heading</h2>
        <h2>Requirements</h2>
        <h3>Where to submit</h3>
        <OnThisPage />
      </div>
    );

    expect(screen.getByRole("link", { name: "Requirements" })).toHaveAttribute("href", "#requirements");
    expect(screen.getByRole("link", { name: "Where to submit" })).toHaveAttribute("href", "#where-to-submit");
    expect(screen.queryByRole("link", { name: "Example heading" })).not.toBeInTheDocument();
  });

  it("scans the selector passed through the scope prop", () => {
    render(
      <div>
        <div data-demo-toc>
          <h2>Custom section</h2>
        </div>
        <OnThisPage scope="[data-demo-toc]" />
      </div>
    );

    expect(screen.getByRole("link", { name: "Custom section" })).toBeInTheDocument();
  });
});
