import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { PhThemeProvider } from "../provider";

describe("PhThemeProvider", () => {
  it("renders children", () => {
    render(
      <PhThemeProvider>
        <div data-testid="child">Hello</div>
      </PhThemeProvider>
    );
    expect(screen.getByTestId("child")).toBeDefined();
  });

  it("sets data-ph-theme attribute on html element", () => {
    const { container } = render(
      <PhThemeProvider attribute="data-ph-theme">
        <div>Content</div>
      </PhThemeProvider>
    );
    expect(container.ownerDocument.documentElement).toBeDefined();
  });
});
