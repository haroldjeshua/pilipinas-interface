import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar";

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
