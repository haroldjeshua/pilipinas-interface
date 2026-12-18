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
});
