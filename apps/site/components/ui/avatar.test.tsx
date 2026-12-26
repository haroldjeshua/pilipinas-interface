import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@/components/ui/avatar";

describe("AvatarFallback initials derivation", () => {
  it("derives up to two initials from the avatar name when no children are given", () => {
    render(
      <Avatar name="Juan dela Cruz">
        <AvatarFallback />
      </Avatar>
    );
    expect(screen.getByText("JC")).toBeInTheDocument();
  });

  it("derives one initial from a single-word name", () => {
    render(
      <Avatar name="Ana">
        <AvatarFallback />
      </Avatar>
    );
    expect(screen.getByText("A")).toBeInTheDocument();
  });

  it("explicit children win over derived initials", () => {
    render(
      <Avatar name="Juan dela Cruz">
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
    );
    expect(screen.getByText("JD")).toBeInTheDocument();
    expect(screen.queryByText("JC")).not.toBeInTheDocument();
  });

  it("uses the neutral gray fill by default", () => {
    render(
      <Avatar name="Ana">
        <AvatarFallback />
      </Avatar>
    );
    expect(screen.getByText("A").closest('[data-slot="avatar-fallback"]')).toHaveAttribute(
      "data-variant",
      "default"
    );
  });

  it("tints the fallback from the active accent scope", () => {
    render(
      <Avatar name="Maria Reyes">
        <AvatarFallback variant="accent" />
      </Avatar>
    );
    expect(screen.getByText("MR").closest('[data-slot="avatar-fallback"]')).toHaveAttribute(
      "data-variant",
      "accent"
    );
  });
});

describe("AvatarImage loading", () => {
  it("shows an image that finished loading before hydration", () => {
    const completeDescriptor = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, "complete");
    const naturalWidthDescriptor = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, "naturalWidth");
    Object.defineProperty(HTMLImageElement.prototype, "complete", {
      configurable: true,
      get: () => true,
    });
    Object.defineProperty(HTMLImageElement.prototype, "naturalWidth", {
      configurable: true,
      get: () => 480,
    });

    try {
      const { container } = render(
        <Avatar name="Sample profile">
          <AvatarImage src="/images/avatar-demo-filipina.jpg" alt="" />
          <AvatarFallback />
        </Avatar>
      );
      expect(container.querySelector('[data-slot="avatar-image"]')).toHaveClass("opacity-100", "z-10");
      expect(container.querySelector('[data-slot="avatar-fallback"]')).toHaveClass("z-0");
    } finally {
      if (completeDescriptor) {
        Object.defineProperty(HTMLImageElement.prototype, "complete", completeDescriptor);
      } else {
        Reflect.deleteProperty(HTMLImageElement.prototype, "complete");
      }
      if (naturalWidthDescriptor) {
        Object.defineProperty(HTMLImageElement.prototype, "naturalWidth", naturalWidthDescriptor);
      } else {
        Reflect.deleteProperty(HTMLImageElement.prototype, "naturalWidth");
      }
    }
  });
});

describe("Avatar presence status", () => {
  it("shows a decorative indicator and includes the state in the accessible name", () => {
    render(
      <Avatar name="Maria Reyes" status="online">
        <AvatarFallback>MR</AvatarFallback>
      </Avatar>
    );
    const avatar = screen.getByRole("img", { name: "Maria Reyes, Online" });
    const indicator = avatar.querySelector('[data-slot="avatar-indicator"]');
    expect(indicator).toHaveAttribute("data-status", "online");
    expect(indicator).toHaveAttribute("aria-hidden", "true");
  });
});

describe("AvatarGroup overflow", () => {
  it("exposes the overflow count as a named image", () => {
    render(
      <AvatarGroup max={2}>
        <Avatar name="First"><AvatarFallback>A</AvatarFallback></Avatar>
        <Avatar name="Second"><AvatarFallback>B</AvatarFallback></Avatar>
        <Avatar name="Third"><AvatarFallback>C</AvatarFallback></Avatar>
      </AvatarGroup>
    );
    expect(screen.getByRole("img", { name: "1 more" })).toHaveTextContent("+1");
  });
});

describe("AvatarGroup shape", () => {
  it("keeps square group rings square instead of circular", () => {
    const { container } = render(
      <AvatarGroup shape="square">
        <Avatar name="Harv Cooperative" decorative>
          <AvatarFallback />
        </Avatar>
        <Avatar name="North Clinic" decorative>
          <AvatarFallback />
        </Avatar>
      </AvatarGroup>
    );
    const wrappers = [...container.querySelectorAll("span.relative")];
    expect(wrappers.length).toBeGreaterThan(0);
    for (const wrapper of wrappers) {
      expect(wrapper.className).not.toContain("rounded-full");
    }
  });
});
