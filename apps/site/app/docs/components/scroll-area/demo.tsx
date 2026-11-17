"use client";

import { ScrollArea } from "@/components/ui/scroll-area";

const items = [
  "Analytical lab reports", "Storm surge bulletins", "Budget ordinances", "PWD registry",
  "Barangay disbursement log", "Scholarship applications", "Nutrition program data",
  "Build: livestock census", "Domicile certificates", "Medical assistance requests",
];

export function ScrollAreaDemo() {
  return (
    <ScrollArea className="h-40 w-72 rounded-lg border border-neutral-200 dark:border-neutral-700" viewportClassName="scroll-fade p-2">
      <ul className="flex flex-col gap-1 pr-2 text-[13px] text-neutral-700 dark:text-neutral-200">
        {items.map((item) => (
          <li key={item} className="rounded-md px-2 py-1.5 transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-800/60">
            {item}
          </li>
        ))}
      </ul>
    </ScrollArea>
  );
}
