import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

const REGIONS = [
  { value: "ncr", label: "National Capital Region" },
  { value: "region-3", label: "Central Luzon" },
];

function Demo({ onValueChange }: { onValueChange: (value: string) => void }) {
  return (
    <Select defaultValue="" onValueChange={(next) => onValueChange(next ?? "")}>
      <SelectTrigger aria-label="Region" placeholder="Choose a region" />
      <SelectContent>
        {REGIONS.map((region, index) => (
          <SelectItem key={region.value} index={index} value={region.value}>
            {region.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

describe("Select keyboard interaction", () => {
  it("opens from the keyboard, moves the highlight with arrows and commits a choice", async () => {
    const onValueChange = vi.fn();
    render(<Demo onValueChange={onValueChange} />);
    const trigger = screen.getByRole("combobox", { name: "Region" });

    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    const listbox = await screen.findByRole("listbox");
    expect(listbox).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "National Capital Region" })).toBeInTheDocument();

    fireEvent.keyDown(listbox, { key: "ArrowDown" });
    const highlighted = screen.getByRole("option", { name: "Central Luzon" });
    expect(highlighted).toHaveAttribute("data-highlighted");

    fireEvent.click(highlighted);
    await waitFor(() => {
      expect(onValueChange).toHaveBeenCalled();
    });
    expect(onValueChange.mock.calls[0][0]).toBe("region-3");
  });

  it("closes on Escape without choosing a value", async () => {
    const onValueChange = vi.fn();
    render(<Demo onValueChange={onValueChange} />);
    const trigger = screen.getByRole("combobox", { name: "Region" });

    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    const listbox = await screen.findByRole("listbox");
    fireEvent.keyDown(listbox, { key: "Escape" });

    await waitFor(() => {
      expect(listbox).not.toBeInTheDocument();
    });
    expect(onValueChange).not.toHaveBeenCalled();
  });
});
