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

  it.each(["brand-soft", "brand-gradient", "brand-raised"] as const)(
    "renders the %s variant as a native activating button",
    (variant) => {
      const onClick = vi.fn();
      const { container } = render(
        <Button variant={variant} onClick={onClick}>
          Learn more
        </Button>,
      );
      const button = screen.getByRole("button", { name: "Learn more" });
      expect(button.tagName).toBe("BUTTON");
      fireEvent.click(button);
      expect(onClick).toHaveBeenCalledTimes(1);
      // The surface layer carries the variant treatment.
      const surface = container.querySelector("span[aria-hidden]");
      expect(surface?.className).toContain("--btn-bg:");
    },
  );

  it("paints brand-gradient and brand-raised from an accent gradient with a solid ring", () => {
    const { container: gradient } = render(
      <Button variant="brand-gradient">Download now</Button>,
    );
    const gradientSurface = gradient.querySelector("span[aria-hidden]");
    expect(gradientSurface?.className).toContain("linear-gradient(180deg");
    expect(gradientSurface?.className).toContain("--btn-ring:");

    const { container: raised } = render(
      <Button variant="brand-raised">Get started</Button>,
    );
    const raisedSurface = raised.querySelector("span[aria-hidden]");
    expect(raisedSurface?.className).toContain("linear-gradient(180deg");
    expect(raisedSurface?.className).toContain("var(--shadow-color)");
  });

  it("holds the rest treatment while loading in the new variants", () => {
    const { container } = render(
      <Button variant="brand-raised" loading>
        Working
      </Button>,
    );
    const surface = container.querySelector("span[aria-hidden]");
    // Rest gradient present; hover-only deepening stripped by the loader map.
    expect(surface?.className).toContain("linear-gradient(180deg");
    expect(surface?.className).not.toContain("group-hover:");
  });

  it("keeps the caller's aria-label on icon-only buttons", () => {
    render(
      <Button size="icon" aria-label="Add item">
        +
      </Button>
    );
    expect(screen.getByRole("button", { name: "Add item" })).toBeInTheDocument();
  });

  it("distinguishes outline (transparent) from tertiary (filled + bordered)", () => {
    const { container: outline } = render(
      <Button variant="outline">Outline</Button>,
    );
    const outlineSurface = outline.querySelector("span[aria-hidden]");
    expect(outlineSurface?.className).toContain("bg-transparent");
    expect(outlineSurface?.className).not.toContain("bg-[var(--tint)]");

    const { container: tertiary } = render(
      <Button variant="tertiary">Tertiary</Button>,
    );
    const tertiarySurface = tertiary.querySelector("span[aria-hidden]");
    expect(tertiarySurface?.className).toContain("bg-[var(--tint)]");
    expect(tertiarySurface?.className).toContain("var(--border)");
    expect(tertiarySurface?.className).not.toContain("bg-transparent");
  });
});
