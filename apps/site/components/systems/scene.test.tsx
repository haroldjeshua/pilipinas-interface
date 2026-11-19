import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { Scene } from "@/components/systems/scene";

describe("Scene chrome", () => {
  it("renders stage, card, footer meta and actions", () => {
    render(
      <Scene
        id="test-scene"
        label="Pickup"
        prompt="An example scene."
        caption="A caption"
        footer={{
          meta: "Reference 2026-0271-8891",
          actions: [
            { label: "Get directions", emphasis: "signature" },
            { label: "Copy reference", onClick: () => {} },
          ],
        }}
        rule="Shows: one primary action per screen."
      >
        <div data-testid="card-content">Card body</div>
      </Scene>
    );

    expect(screen.getByRole("heading", { name: /Pickup/i })).toBeInTheDocument();
    expect(screen.getByTestId("card-content")).toBeInTheDocument();
    expect(screen.getByText("Reference 2026-0271-8891")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Get directions" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Copy reference" })).toBeInTheDocument();
    expect(screen.getByText(/one primary action per screen/i)).toBeInTheDocument();
  });
});
