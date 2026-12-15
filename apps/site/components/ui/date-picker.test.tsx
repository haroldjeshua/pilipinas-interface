import { describe, it, expect } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { DatePicker } from "@/components/ui/date-picker";

describe("DatePicker keyboard interaction", () => {
  it("opens its calendar from the trigger and closes on Escape", async () => {
    render(
      <DatePicker
        aria-label="Application date"
        defaultValue={new Date(2026, 10, 19)}
        locale="en-PH"
      />
    );

    const trigger = screen.getByRole("button", { name: /application date/i });
    fireEvent.click(trigger);
    expect(await screen.findByRole("grid")).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });
    await waitFor(() => {
      expect(screen.queryByRole("grid")).not.toBeInTheDocument();
    });
  });
});
