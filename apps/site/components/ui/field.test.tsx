import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { Field, FieldContent, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

describe("Field wiring", () => {
  it("associates the label with the control by htmlFor", () => {
    render(
      <Field>
        <FieldLabel htmlFor="full-name">Full name</FieldLabel>
        <Input id="full-name" />
      </Field>,
    );
    expect(screen.getByLabelText("Full name")).toBe(document.getElementById("full-name"));
  });

  it("links description and error to the control via aria-describedby", () => {
    render(
      <Field data-invalid>
        <FieldContent>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <FieldDescription id="email-help">We never share it.</FieldDescription>
          <Input id="email" aria-invalid />
          <FieldError id="email-error">Enter a valid email address.</FieldError>
        </FieldContent>
      </Field>,
    );
    const input = screen.getByLabelText("Email");
    const describedBy = input.getAttribute("aria-describedby") ?? "";
    expect(describedBy).toContain("email-help");
    expect(describedBy).toContain("email-error");
    expect(screen.getByText("Enter a valid email address.")).toBeInTheDocument();
  });

  it("leaves aria-describedby unset when there is nothing to link", () => {
    render(
      <Field>
        <FieldLabel htmlFor="city">City</FieldLabel>
        <Input id="city" />
      </Field>,
    );
    expect(screen.getByLabelText("City")).not.toHaveAttribute("aria-describedby");
  });
});
