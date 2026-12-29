import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { Switch } from "@/components/ui/switch";

describe("Switch keyboard interaction", () => {
  it("exposes switch semantics with its label and checked state", () => {
    render(<Switch label="Notifications" checked={false} onToggle={() => {}} />);
    const control = screen.getByRole("switch", { name: "Notifications" });
    expect(control).toHaveAttribute("aria-checked", "false");
  });

  it("toggles from Space and Enter", () => {
    const onToggle = vi.fn();
    render(<Switch label="Notifications" checked={false} onToggle={onToggle} />);
    const control = screen.getByRole("switch", { name: "Notifications" });

    // Space activates on keyup, like a native button.
    fireEvent.keyDown(control, { key: " " });
    fireEvent.keyUp(control, { key: " " });
    expect(onToggle).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(control, { key: "Enter" });
    expect(onToggle).toHaveBeenCalledTimes(2);
  });

  it("does not toggle while disabled", () => {
    const onToggle = vi.fn();
    render(<Switch label="Notifications" checked={false} onToggle={onToggle} disabled />);
    const control = screen.getByRole("switch", { name: "Notifications" });

    fireEvent.keyDown(control, { key: " " });
    expect(onToggle).not.toHaveBeenCalled();
  });

  it("does not toggle while read-only", () => {
    const onToggle = vi.fn();
    render(<Switch label="Notifications" checked={false} onToggle={onToggle} readOnly />);
    const control = screen.getByRole("switch", { name: "Notifications" });

    fireEvent.keyDown(control, { key: " " });
    fireEvent.keyUp(control, { key: " " });
    fireEvent.keyDown(control, { key: "Enter" });
    fireEvent.click(control);
    expect(onToggle).not.toHaveBeenCalled();
  });
});

describe("Switch presentations", () => {
  it("names a bare switch from aria-label", () => {
    render(<Switch aria-label="Dark mode" checked={false} onToggle={() => {}} />);
    expect(screen.getByRole("switch", { name: "Dark mode" })).toBeInTheDocument();
  });

  it("links the description to the switch without replacing its name", () => {
    render(
      <Switch
        label="Email notifications"
        description="Receive updates about important activity."
        checked={false}
        onToggle={() => {}}
      />,
    );
    const control = screen.getByRole("switch", { name: "Email notifications" });
    const describedBy = control.getAttribute("aria-describedby") ?? "";
    expect(describedBy).not.toBe("");
    expect(document.getElementById(describedBy)?.textContent).toContain(
      "Receive updates about important activity.",
    );
  });

  it("keeps state words out of the accessible name and flips their emphasis", () => {
    const { rerender } = render(
      <Switch
        aria-label="SMS updates"
        leadingLabel="No"
        trailingLabel="Yes"
        checked={false}
        onToggle={() => {}}
      />,
    );
    const control = screen.getByRole("switch", { name: "SMS updates" });
    expect(control).toHaveAttribute("aria-checked", "false");
    // Active side (leading, since off) is foreground; inactive trailing is muted.
    const leading = screen.getByText("No");
    const trailing = screen.getByText("Yes");
    expect(leading.className).toContain("text-foreground");
    expect(trailing.className).toContain("text-muted-foreground");

    rerender(
      <Switch
        aria-label="SMS updates"
        leadingLabel="No"
        trailingLabel="Yes"
        checked
        onToggle={() => {}}
      />,
    );
    expect(screen.getByRole("switch", { name: "SMS updates" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(screen.getByText("No").className).toContain("text-muted-foreground");
    expect(screen.getByText("Yes").className).toContain("text-foreground");
  });

  it("renders the bar track geometry with a grip thumb", () => {
    const { container } = render(
      <Switch track="bar" aria-label="Dark mode" checked={false} onToggle={() => {}} />,
    );
    const control = screen.getByRole("switch", { name: "Dark mode" });
    expect(control.style.width).toBe("46px");
    expect(control.style.height).toBe("28px");
    // The grip line inside the thumb (aria-hidden, decorative).
    expect(container.querySelector(".bg-muted-foreground\\/50")).not.toBeNull();
  });

  it("keeps the pill geometry by default", () => {
    render(<Switch aria-label="Dark mode" checked={false} onToggle={() => {}} />);
    const control = screen.getByRole("switch", { name: "Dark mode" });
    expect(control.style.width).toBe("34px");
    expect(control.style.height).toBe("20px");
  });

  it("submits name and value through the primitive's hidden input", () => {
    const { container } = render(
      <Switch label="Email updates" checked onToggle={() => {}} name="email-updates" value="enabled" />,
    );
    const input = container.querySelector("input");
    expect(input).not.toBeNull();
    expect(input?.getAttribute("name")).toBe("email-updates");
    expect(input?.getAttribute("value")).toBe("enabled");
  });
});
