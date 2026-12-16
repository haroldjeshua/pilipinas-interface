import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { Button } from "@/components/ui/button";

describe("Button semantics", () => {
  it("renders a native button that activates on click", () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Submit application</Button>);

    const button = screen.getByRole("button", { name: "Submit application" });
    expect(button.tagName).toBe("BUTTON");
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("blocks activation while loading and announces busy", () => {
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Submitting
      </Button>
    );

    const button = screen.getByRole("button", { name: /Submitting/ });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("does not activate when disabled", () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Unavailable
      </Button>
    );

    const button = screen.getByRole("button", { name: "Unavailable" });
    expect(button).toBeDisabled();
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("keeps the caller's aria-label on icon-only buttons", () => {
    render(
      <Button size="icon" aria-label="Add item">
        +
      </Button>
    );
    expect(screen.getByRole("button", { name: "Add item" })).toBeInTheDocument();
  });
});
