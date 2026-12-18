"use client";

import { useState, type ReactNode } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { LabChip, LabFrame, LabReadout, LabToolbar } from "@/components/docs-lab";
import { surfaceClasses, SURFACE_BG } from "@/lib/surface-classes";
import { cn } from "@/lib/utils";

type Preset = "card" | "menu" | "dialog" | "panel";

const PRESETS: { value: Preset; label: string; level: number; use: string }[] = [
  { value: "card", label: "Card", level: 1, use: "A card at rest on the page. Level 1 is the ring alone." },
  { value: "menu", label: "Menu", level: 3, use: "Select, combobox and date-picker menus pin shadow 3 at any depth." },
  { value: "dialog", label: "Dialog", level: 5, use: "Dialogs sit 4 steps above their substrate. On the page that is level 5." },
  { value: "panel", label: "Panel", level: 6, use: "Floating site panels, drawers and the preferences menu." },
];

function Specimen({ preset, level }: { preset: Preset; level: number }) {
  const shell = surfaceClasses(level);
  let body: ReactNode = null;
  if (preset === "card") {
    body = (
      <div className="w-full max-w-xs p-4">
        <p className="m-0 text-[13px] font-semibold text-foreground">PhilHealth claim</p>
        <p className="m-0 mt-1 text-[12px] leading-5 text-muted-foreground">
          Maternity benefit · Approved · ₱8,200.00
        </p>
      </div>
    );
  } else if (preset === "menu") {
    body = (
      <div className="w-48 p-1">
        <p className="rounded-md bg-[var(--selected)] px-2 py-1.5 text-[12px] font-medium text-foreground">Laguna</p>
        <p className="px-2 py-1.5 text-[12px] text-muted-foreground">Cavite</p>
        <p className="px-2 py-1.5 text-[12px] text-muted-foreground">Batangas</p>
      </div>
    );
  } else if (preset === "dialog") {
    body = (
      <div className="w-full max-w-xs p-4">
        <p className="m-0 text-[13px] font-semibold text-foreground">Copy reference number?</p>
        <p className="m-0 mt-1 text-[12px] leading-5 text-muted-foreground">
          2026-0271-8891 stays valid for thirty days.
        </p>
        <div className="mt-3 flex justify-end gap-2">
          <span className="rounded-md border border-border px-2.5 py-1 text-[12px] text-muted-foreground">Cancel</span>
          <span className="rounded-md bg-neutral-900 px-2.5 py-1 text-[12px] font-medium text-white dark:bg-neutral-100 dark:text-neutral-900">
            Copy
          </span>
        </div>
      </div>
    );
  } else {
    body = (
      <div className="w-52 p-4">
        <p className="m-0 text-[13px] font-semibold text-foreground">Interface preferences</p>
        <p className="m-0 mt-1 text-[12px] leading-5 text-muted-foreground">Appearance, shape and text size for this visit.</p>
      </div>
    );
  }
  return (
    <div
      aria-hidden
      className={cn("overflow-hidden rounded-xl border border-border/60 text-foreground transition-shadow duration-200 ease-out", shell)}
    >
      {body}
    </div>
  );
}

/** One specimen at any level. Presets start at the level the real component
 *  resolves to on the page, then the level control walks the ladder so the
 *  cost of each step is visible before anything ships. */
export function ShadowLab() {
  const [preset, setPreset] = useState<Preset>("dialog");
  const [level, setLevel] = useState(5);
  const active = PRESETS.find((item) => item.value === preset) ?? PRESETS[0];

  const pickPreset = (value: Preset) => {
    setPreset(value);
    const next = PRESETS.find((item) => item.value === value);
    if (next) setLevel(next.level);
  };

  return (
    <LabFrame>
      <LabToolbar>
        <SegmentedControl
          label="Specimen"
          options={PRESETS.map((item) => ({ value: item.value, label: item.label }))}
          value={preset}
          onChange={(value) => pickPreset(value as Preset)}
        />
        <span className="font-mono text-[11px] text-neutral-400">
          shadow-surface-{level}
        </span>
      </LabToolbar>

      <div className="flex flex-col gap-4 p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[11px] text-neutral-500 dark:text-neutral-400">Level</span>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((value) => (
            <LabChip key={value} selected={level === value} onClick={() => setLevel(value)}>
              {value}
            </LabChip>
          ))}
        </div>
        <div className="flex min-h-44 items-center justify-center bg-neutral-50 p-6 dark:bg-neutral-900/40">
          <Specimen preset={preset} level={level} />
        </div>
        <p className="m-0 max-w-[62ch] text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">{active.use}</p>
      </div>

      <LabReadout>
        <span>specimen: {preset}</span>
        <span>token: --shadow-{level} · class: shadow-surface-{level}</span>
        <span>background: {SURFACE_BG[level]}</span>
      </LabReadout>
    </LabFrame>
  );
}

const SCALE_NOTES = [
  "Ring only. No drop yet.",
  "First drop layer.",
  "Menus pin here.",
  "Mid ladder. Deep nesting lands here.",
  "Dialogs on the page.",
  "Floating panels and drawers.",
  "Dialogs inside dialogs.",
  "Top of the ladder. Clamped here.",
];

/** The whole ladder at once. Each level adds exactly one layer, so level
 *  and layer count are the same number. */
export function ShadowScale() {
  return (
    <LabFrame>
      <div className="grid grid-cols-2 gap-4 p-4 sm:grid-cols-4 sm:p-5">
        {SCALE_NOTES.map((note, index) => {
          const level = index + 1;
          return (
            <div key={level}>
              <div
                aria-hidden
                className="h-20 rounded-lg border border-border/60 bg-white dark:bg-neutral-900"
                style={{ boxShadow: `var(--shadow-${level})` }}
              />
              <p className="m-0 mt-2 font-mono text-[10px] text-neutral-500 dark:text-neutral-400">
                --shadow-{level}
              </p>
              <p className="m-0 mt-0.5 text-[11px] text-neutral-500 dark:text-neutral-400">{note}</p>
            </div>
          );
        })}
      </div>
      <LabReadout>
        <span>8 levels · level 1 is a ring, each step adds one drop layer</span>
        <span>blur doubles: 1 · 3 · 6 · 12 · 24 · 48 · 96</span>
      </LabReadout>
    </LabFrame>
  );
}
