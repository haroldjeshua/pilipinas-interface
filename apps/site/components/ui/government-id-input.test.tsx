import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { GovernmentIdInput } from "@/components/ui/government-id-input";

describe("GovernmentIdInput validation", () => {
  it("shows the format hint for the selected type", () => {
    render(<GovernmentIdInput defaultValue={{ type: "sss", number: "" }} />);
    expect(screen.getByText(/10 digits/)).toBeInTheDocument();
    expect(screen.getByText(/Nagbigay: SSS/)).toBeInTheDocument();
  });

  it("flags an invalid number on blur and clears when corrected", () => {
    const onChange = vi.fn();
    render(
      <GovernmentIdInput
        live
        defaultValue={{ type: "sss", number: "123" }}
        onChange={onChange}
      />,
    );
    const input = screen.getByPlaceholderText("12-3456789-0");
    fireEvent.blur(input);
    expect(screen.getByRole("alert")).toHaveTextContent(/hindi tama/i);
    expect(input).toHaveAttribute("aria-invalid", "true");

    fireEvent.change(input, { target: { value: "12-3456789-0" } });
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(input).not.toHaveAttribute("aria-invalid", "true");
    expect(onChange).toHaveBeenLastCalledWith({ type: "sss", number: "12-3456789-0" });
  });

  it("accepts a consumer-injected type list instead of the defaults", () => {
    render(
      <GovernmentIdInput
        hideTypeSelect
        types={[
          {
            id: "library-card",
            label: "Library Card",
            labelFil: "Library Card",
            format: "6 digits",
            pattern: /^\d{6}$/,
            placeholder: "123456",
            issuingAuthority: "City Library",
            example: "123456",
          },
        ]}
        defaultValue={{ type: "library-card", number: "123456" }}
      />,
    );
    expect(screen.getByPlaceholderText("123456")).toBeInTheDocument();
    expect(screen.getByText(/6 digits/)).toBeInTheDocument();
  });
});
