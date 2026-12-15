import { describe, it, expect, vi } from "vitest";
import { useState } from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import {
  CommandMenu,
  CommandMenuDialog,
  CommandMenuInput,
  CommandMenuList,
  CommandMenuEmpty,
  type CommandMenuItemData,
} from "@/components/ui/command-menu";

const ITEMS: CommandMenuItemData[] = [
  { value: "color", label: "Colors", group: "Foundation", keywords: ["palette"] },
  { value: "button", label: "Button", group: "Components", keywords: ["action"] },
];

function Demo({ onSelect }: { onSelect: (item: CommandMenuItemData) => void }) {
  const [open, setOpen] = useState(true);
  return (
    <CommandMenuDialog open={open} onOpenChange={setOpen} shortcut={null} title="Search" description="Find a page">
      <CommandMenu items={ITEMS} onSelect={onSelect}>
        <CommandMenuInput placeholder="Search pages" aria-label="Search pages" />
        <CommandMenuEmpty>No match.</CommandMenuEmpty>
        <CommandMenuList />
      </CommandMenu>
    </CommandMenuDialog>
  );
}

describe("Command Menu", () => {
  it("filters options as the query is typed and closes on Escape", async () => {
    render(<Demo onSelect={vi.fn()} />);
    const input = screen.getByRole("combobox", { name: "Search pages" });

    fireEvent.change(input, { target: { value: "Colors" } });
    expect(await screen.findByRole("option", { name: /Colors/ })).toBeInTheDocument();
    expect(screen.queryByRole("option", { name: /Button/ })).not.toBeInTheDocument();

    fireEvent.keyDown(input, { key: "Escape" });
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });
});
