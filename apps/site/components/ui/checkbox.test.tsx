import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldContent, FieldLabel } from "@/components/ui/field";

describe("Checkbox semantics", () => {
  it("exposes native checkbox semantics in unchecked and checked states", () => {
    const { rerender } = render(
      <Checkbox aria-label="Valid ID submitted" checked={false} onCheckedChange={() => {}} />,
    );
    expect(screen.getByRole("checkbox", { name: "Valid ID submitted" })).toHaveAttribute(
      "aria-checked",
      "false",
    );

    rerender(<Checkbox aria-label="Valid ID submitted" checked onCheckedChange={() => {}} />);
    expect(screen.getByRole("checkbox", { name: "Valid ID submitted" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
  });

  it("toggles from Space and reports the next value", () => {
    const onCheckedChange = vi.fn();
    render(<Checkbox aria-label="Consent" checked={false} onCheckedChange={onCheckedChange} />);
    const control = screen.getByRole("checkbox", { name: "Consent" });

    fireEvent.keyDown(control, { key: " " });
    fireEvent.keyUp(control, { key: " " });
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it("reports mixed for indeterminate and true on activation", () => {
    const onCheckedChange = vi.fn();
    render(
      <Checkbox aria-label="Select all" indeterminate checked={false} onCheckedChange={onCheckedChange} />,
    );
    const control = screen.getByRole("checkbox", { name: "Select all" });
    expect(control).toHaveAttribute("aria-checked", "mixed");

    fireEvent.click(control);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it("does not toggle while disabled", () => {
    const onCheckedChange = vi.fn();
    render(<Checkbox aria-label="Locked" checked={false} disabled onCheckedChange={onCheckedChange} />);
    fireEvent.click(screen.getByRole("checkbox", { name: "Locked" }));
    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  it("flips its own state when uncontrolled", () => {
    render(<Checkbox aria-label="Remember me" defaultChecked />);
    const control = screen.getByRole("checkbox", { name: "Remember me" });
    expect(control).toHaveAttribute("aria-checked", "true");

    fireEvent.click(control);
    expect(control).toHaveAttribute("aria-checked", "false");
  });

  it("keeps the invalid border when checked", () => {
    render(
      <Checkbox aria-label="Required consent" checked aria-invalid onCheckedChange={() => {}} />,
    );
    const control = screen.getByRole("checkbox", { name: "Required consent" });
    expect(control).toHaveAttribute("aria-invalid", "true");
    expect(control.className).toContain("aria-invalid:data-checked:border-destructive/50");
  });

  it("takes its accessible name from a FieldLabel", () => {
    render(
      <Field orientation="horizontal">
        <Checkbox id="valid-id" checked={false} onCheckedChange={() => {}} />
        <FieldContent>
          <FieldLabel htmlFor="valid-id">Valid ID submitted</FieldLabel>
        </FieldContent>
      </Field>,
    );
    const control = screen.getByRole("checkbox", { name: "Valid ID submitted" });
    const label = screen.getByText("Valid ID submitted").closest("label");
    const labelled = label?.htmlFor ? document.getElementById(label.htmlFor) : null;
    // Base UI labels both the root and its hidden form input; either target
    // belongs to this checkbox.
    expect(labelled).not.toBeNull();
    expect(labelled === control || labelled?.tagName === "INPUT").toBe(true);
  });
});
