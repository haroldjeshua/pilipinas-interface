import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { useState } from "react";
import { InputOTP } from "@/components/ui/input-otp";

function Demo({ onChange }: { onChange?: (value: string) => void }) {
  const [value, setValue] = useState("");
  return (
    <InputOTP
      value={value}
      onChange={(next) => {
        setValue(next);
        onChange?.(next);
      }}
    />
  );
}

describe("InputOTP", () => {
  it("renders one labelled box per digit with the OTP autocomplete on the first", () => {
    render(<Demo />);
    expect(screen.getByRole("group", { name: "One-time code" })).toBeInTheDocument();
    expect(screen.getByLabelText("Digit 1 of 6")).toHaveAttribute("autocomplete", "one-time-code");
    expect(screen.getByLabelText("Digit 6 of 6")).toBeInTheDocument();
  });

  it("advances focus as digits are typed", () => {
    render(<Demo />);
    const first = screen.getByLabelText("Digit 1 of 6");
    fireEvent.change(first, { target: { value: "4" } });
    expect(document.activeElement).toBe(screen.getByLabelText("Digit 2 of 6"));
    expect(first).toHaveValue("4");
  });

  it("distributes a paste across the boxes", () => {
    const onChange = vi.fn();
    render(<Demo onChange={onChange} />);
    fireEvent.paste(screen.getByLabelText("Digit 1 of 6"), {
      clipboardData: { getData: () => "482913" },
    });
    expect(onChange).toHaveBeenLastCalledWith("482913");
    expect(screen.getByLabelText("Digit 6 of 6")).toHaveValue("3");
  });

  it("retreats and clears on Backspace from an empty box", () => {
    const onChange = vi.fn();
    render(<InputOTP value="48" onChange={onChange} />);
    const third = screen.getByLabelText("Digit 3 of 6");
    fireEvent.keyDown(third, { key: "Backspace" });
    expect(onChange).toHaveBeenLastCalledWith("4");
    expect(document.activeElement).toBe(screen.getByLabelText("Digit 2 of 6"));
  });

  it("strips non-digits in numeric mode", () => {
    const onChange = vi.fn();
    render(<Demo onChange={onChange} />);
    fireEvent.change(screen.getByLabelText("Digit 1 of 6"), { target: { value: "a" } });
    expect(onChange).toHaveBeenLastCalledWith("");
  });

  it("disables every box and exposes the invalid state", () => {
    const { rerender } = render(<InputOTP value="48" onChange={() => {}} disabled />);
    expect(screen.getByLabelText("Digit 1 of 6")).toBeDisabled();
    expect(screen.getByLabelText("Digit 6 of 6")).toBeDisabled();

    rerender(<InputOTP value="48" onChange={() => {}} invalid />);
    expect(screen.getByLabelText("Digit 1 of 6")).toHaveAttribute("aria-invalid", "true");
  });
});
