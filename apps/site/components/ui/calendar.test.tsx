import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { Calendar } from "@/components/ui/calendar";

describe("Calendar", () => {
  it("renders a labelled day grid and commits a picked day", () => {
    const onSelect = vi.fn();
    render(<Calendar selected={new Date(2026, 10, 19)} onSelect={onSelect} />);

    const grid = screen.getByRole("grid");
    expect(grid).toBeInTheDocument();
    const day = screen.getByRole("gridcell", { name: /20/ });
    fireEvent.click(day.querySelector("button") ?? day);
    expect(onSelect).toHaveBeenCalled();
  });
});
