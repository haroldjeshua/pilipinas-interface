import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { Badge } from "@/components/ui/badge";

function TestIcon() {
  return <svg data-testid="badge-icon" width="12" height="12" aria-hidden />;
}

describe("Badge", () => {
  it("renders the label and a decorative leading icon", () => {
    render(
      <Badge color="emerald" leadingIcon={TestIcon}>
        Ready
      </Badge>
    );
    expect(screen.getByText("Ready")).toBeInTheDocument();
    expect(screen.getByTestId("badge-icon")).toBeInTheDocument();
  });

  it("suppresses the dot when a leading icon is present in the dot variant", () => {
    const { container } = render(
      <Badge color="red" variant="dot" leadingIcon={TestIcon}>
        Failed
      </Badge>
    );
    expect(screen.getByTestId("badge-icon")).toBeInTheDocument();
    expect(container.querySelectorAll("span.rounded-full")).toHaveLength(0);
  });

  it("renders the colored dot in the dot variant without an icon", () => {
    const { container } = render(
      <Badge color="red" variant="dot">
        Failed
      </Badge>
    );
    expect(container.querySelectorAll("span.rounded-full")).toHaveLength(1);
  });
});
