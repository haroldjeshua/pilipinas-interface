import { describe, it, expect, vi } from "vitest";
import { render } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { Slider } from "@/components/ui/slider";

const noop = vi.fn();

describe("Slider track variants", () => {
  it("draws one tick per step stop on the bar track", () => {
    const { container } = render(
      <Slider
        size="compact"
        track="bar"
        label="Dependents"
        value={2}
        onChange={noop}
        steps={[0, 1, 2, 4, 6]}
        showSteps
      />
    );
    expect(container.querySelectorAll("[data-step-tick]")).toHaveLength(5);
    expect(container.querySelector("[data-step-dots]")).toBeNull();
  });

  it("keeps masked dots and no grip on the default pill track", () => {
    const { container } = render(
      <Slider
        size="compact"
        label="Dependents"
        value={2}
        onChange={noop}
        steps={[0, 1, 2, 4, 6]}
        showSteps
      />
    );
    expect(container.querySelector("[data-step-dots]")).not.toBeNull();
    expect(container.querySelectorAll("[data-step-tick]")).toHaveLength(0);
    expect(container.querySelector("[data-thumb-grip]")).toBeNull();
  });

  it("gives each range thumb a grip line on the bar track", () => {
    const { container } = render(
      <Slider
        size="compact"
        track="bar"
        label="Age range"
        value={[20, 70]}
        onChange={noop}
      />
    );
    expect(container.querySelectorAll("[data-thumb-grip]")).toHaveLength(2);
  });

  it("nests the bar thumb radius inside the track radius", () => {
    const { container } = render(
      <Slider size="compact" track="bar" label="Volume" value={40} onChange={noop} />
    );
    const grip = container.querySelector("[data-thumb-grip]");
    // Rounded shape by default: container 12px − 3px inset − 1px border = 8px.
    expect((grip?.parentElement as HTMLElement)?.style.borderRadius).toBe("8px");
    expect(container.querySelector('[style*="border-radius: 12px"]')).not.toBeNull();
  });

  it("never paints a backdrop behind the pips label and value", () => {
    const { container } = render(
      <Slider
        variant="pips"
        label="Household size"
        value={3}
        onChange={noop}
        min={1}
        max={10}
      />
    );
    // The ghost copies that measure the text zones must stay transparent;
    // a solid bg showed as rectangles on non-background surfaces.
    expect(container.querySelectorAll('[class*="bg-background"]')).toHaveLength(0);
  });
});
