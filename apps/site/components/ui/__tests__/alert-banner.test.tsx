import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, afterEach } from "vitest";

import { AlertBanner } from "@/components/ui/alert-banner";

afterEach(cleanup);

describe("AlertBanner", () => {
  it("renders title and body copy", () => {
    render(
      <AlertBanner variant="watch" title="Maypaparating na bagyo">
        Monitor the bulletin.
      </AlertBanner>
    );
    expect(screen.queryByText("Maypaparating na bagyo")).not.toBeNull();
    expect(screen.queryByText("Monitor the bulletin.")).not.toBeNull();
  });

  it('uses role="status" for advisory/watch and role="alert" for warning/danger', () => {
    const { unmount } = render(<AlertBanner variant="advisory" title="Advisory" />);
    expect(screen.queryAllByRole("status")).toHaveLength(1);
    unmount();

    const second = render(<AlertBanner variant="watch" title="Watch" />);
    expect(screen.queryAllByRole("status")).toHaveLength(1);
    second.unmount();

    const third = render(<AlertBanner variant="warning" title="Warning" />);
    expect(screen.queryAllByRole("alert")).toHaveLength(1);
    third.unmount();

    render(<AlertBanner variant="danger" title="Danger" />);
    expect(screen.queryAllByRole("alert")).toHaveLength(1);
  });

  it("marks the decorative icon as hidden from assistive tech", () => {
    const { container } = render(<AlertBanner variant="watch" title="Watch" />);
    expect(container.querySelector('svg[aria-hidden="true"]')).not.toBeNull();
  });

  it("calls onDismiss when the dismiss button is activated by keyboard", async () => {
    const onDismiss = vi.fn();
    render(<AlertBanner variant="danger" title="Danger" onDismiss={onDismiss} />);
    const button = screen.queryByRole("button", { name: "Dismiss" });
    expect(button).not.toBeNull();
    await userEvent.tab();
    expect(document.activeElement).toBe(button);
    await userEvent.keyboard("{Enter}");
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it("omits the dismiss button when onDismiss is not provided", () => {
    render(<AlertBanner variant="advisory" title="Advisory" />);
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("applies the urgency border for the given variant", () => {
    const { container } = render(<AlertBanner variant="warning" title="Warning" />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.style.borderLeft).toContain("var(--ph-alert-warning)");
  });
});
