import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty,
} from "@/components/ui/combobox";

const PLACES = [
  { value: "manila", label: "Manila (City)" },
  { value: "cebu", label: "Cebu City" },
];

function Demo({ onValueChange }: { onValueChange: (value: string) => void }) {
  return (
    <Combobox items={PLACES} onValueChange={(next) => onValueChange(next as string)}>
      <ComboboxInput aria-label="Place" placeholder="Pick a place" />
      <ComboboxContent>
        <ComboboxEmpty>No place found.</ComboboxEmpty>
        <ComboboxList>
          {(item) => {
            const entry = item as (typeof PLACES)[number];
            return (
              <ComboboxItem key={entry.value} value={entry.value}>
                {entry.label}
              </ComboboxItem>
            );
          }}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}

describe("Combobox keyboard interaction", () => {
  it("keeps focus in the input, highlights a row with the arrows and commits with Enter", async () => {
    const onValueChange = vi.fn();
    render(<Demo onValueChange={onValueChange} />);
    const input = screen.getByRole("combobox", { name: "Place" });

    fireEvent.keyDown(input, { key: "ArrowDown" });
    expect(await screen.findByRole("listbox")).toBeInTheDocument();
    expect(input).toHaveAttribute("aria-expanded", "true");
    await waitFor(() => {
      expect(input).toHaveAttribute("aria-activedescendant");
    });

    fireEvent.keyDown(input, { key: "Enter" });
    await waitFor(() => {
      expect(onValueChange).toHaveBeenCalled();
    });
    expect(onValueChange.mock.calls[0][0]).toBe("manila");
  });

  it("filters the list as the user types", async () => {
    render(<Demo onValueChange={() => {}} />);
    const input = screen.getByRole("combobox", { name: "Place" });

    fireEvent.keyDown(input, { key: "ArrowDown" });
    fireEvent.change(input, { target: { value: "Cebu" } });

    expect(await screen.findByRole("option", { name: "Cebu City" })).toBeInTheDocument();
    expect(screen.queryByRole("option", { name: "Manila (City)" })).not.toBeInTheDocument();
  });
});
