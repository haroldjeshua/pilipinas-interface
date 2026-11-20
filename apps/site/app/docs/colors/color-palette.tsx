"use client";

import { useState } from "react";
import { usePreferences } from "@/lib/preferences-context";
import { cn } from "@/lib/utils";

type Swatch = {
  token: string;
  role: string;
  light: string;
  dark: string;
  translucent?: boolean;
  fixed?: string;
};

type Group = {
  title: string;
  note: string;
  items: Swatch[];
};

const GROUPS: Group[] = [
  {
    title: "Surfaces",
    note: "Page ground through modal. Full fills, never translucency.",
    items: [
      { token: "--surface-1", role: "Page ground", light: "#FAFAFA", dark: "#171717" },
      { token: "--surface-2", role: "Subtle fill", light: "#FCFCFC", dark: "#1E1E1E" },
      { token: "--surface-3", role: "Elevated", light: "#FFFFFF", dark: "#252525" },
      { token: "--surface-4", role: "Card", light: "#FFFFFF", dark: "#2C2C2C" },
      { token: "--surface-5", role: "Card raised", light: "#FFFFFF", dark: "#333333" },
      { token: "--surface-6", role: "Popover", light: "#FFFFFF", dark: "#3A3A3A" },
      { token: "--surface-7", role: "Overlay", light: "#FFFFFF", dark: "#414141" },
      { token: "--surface-8", role: "Modal", light: "#FFFFFF", dark: "#484848" },
    ],
  },
  {
    title: "Interaction",
    note: "Washes layer over a substrate. The accent ring is reserved for focus.",
    items: [
      { token: "--hover", role: "Hover wash", light: "rgb(0 0 0 / 0.04)", dark: "rgb(255 255 255 / 0.06)", translucent: true },
      { token: "--active", role: "Pressed wash", light: "rgb(0 0 0 / 0.07)", dark: "rgb(255 255 255 / 0.10)", translucent: true },
      { token: "--selected", role: "Selected fill", light: "#D4D4D4", dark: "#525252" },
      { token: "--tint", role: "Secondary tint", light: "rgb(0 0 0 / 0.08)", dark: "rgb(255 255 255 / 0.25)", translucent: true },
      { token: "--tint-hover", role: "Tint hover", light: "rgb(0 0 0 / 0.065)", dark: "rgb(255 255 255 / 0.20)", translucent: true },
      { token: "--destructive", role: "Destructive ink", light: "oklch(0.577 0.215 27.3)", dark: "oklch(0.704 0.191 22.2)" },
    ],
  },
  {
    title: "Status",
    note: "Semantic feedback only. An accent choice never redefines these.",
    items: [
      { token: "--info", role: "Information", light: "#3B82F6", dark: "#93C5FD" },
      { token: "--success", role: "Success", light: "#22C55E", dark: "#86EFAC" },
      { token: "--warning", role: "Warning", light: "#F59E0B", dark: "#FCD34D" },
    ],
  },
];

const ACCENTS: Swatch[] = [
  { token: "Neutral", role: "Default accent", light: "#6B97FF", dark: "#8FAEFF", fixed: "#6B97FF" },
  { token: "Pilipinas", role: "Curated accent", light: "#B15B3A", dark: "#E08A6B", fixed: "#B15B3A" },
];

function copy(text: string) {
  try {
    void navigator.clipboard?.writeText(text);
  } catch {
    // value is visible on the tile, so a blocked clipboard is not a dead end
  }
}

function Tile({ swatch }: { swatch: Swatch }) {
  const [copied, setCopied] = useState(false);
  const background = swatch.fixed ?? `var(${swatch.token})`;
  return (
    <button
      type="button"
      onClick={() => {
        copy(swatch.token);
        setCopied(true);
      }}
      title={`Copy ${swatch.token}`}
      className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-neutral-200 text-left transition-[transform,box-shadow] duration-150 ease-out active:scale-[0.98] hover:shadow-[var(--shadow-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:border-neutral-800"
    >
      <span
        aria-hidden
        className={cn(
          "relative block h-16 w-full border-b border-black/5 dark:border-white/10",
          swatch.translucent &&
            "bg-[repeating-conic-gradient(#e7e7e7_0%_25%,#fff_0%_50%)] bg-[length:12px_12px] dark:bg-[repeating-conic-gradient(#2a2a2a_0%_25%,#333_0%_50%)]"
        )}
      >
        <span className="absolute inset-0" style={{ background }} />
      </span>
      <span className="min-w-0 px-3 py-2.5">
        <span className="block truncate font-mono text-[11px] text-neutral-800 dark:text-neutral-200">
          {swatch.token}
        </span>
        <span className="mt-0.5 block truncate text-[10px] text-neutral-500 dark:text-neutral-400">
          {swatch.role}
        </span>
        <span className="mt-1 block truncate font-mono text-[9px] text-neutral-400">
          {copied ? "Copied" : `${swatch.light} / ${swatch.dark}`}
        </span>
      </span>
    </button>
  );
}

/** Swatch gallery with a live appearance toggle. Tiles read the real tokens,
 *  so switching the preference updates the fills without a reload. */
export function ColorPalette() {
  const { preferences, setPreference } = usePreferences();

  return (
    <div className="not-typeset">
      <fieldset className="my-5 flex flex-wrap items-center gap-3 border-b border-neutral-200 pb-5 dark:border-neutral-800">
        <legend className="sr-only">Preview appearance</legend>
        <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-400">
          Preview
        </span>
        {(["light", "dark", "system"] as const).map((value) => (
          <label key={value} className="relative cursor-pointer">
            <input
              type="radio"
              name="docs-color-mode"
              value={value}
              checked={preferences.appearance === value}
              onChange={() => setPreference("appearance", value)}
              className="peer sr-only"
            />
            <span
              className={cn(
                "inline-flex h-8 items-center rounded-md border px-3 text-[11px] font-medium capitalize transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.96] peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--focus-ring)]",
                preferences.appearance === value
                  ? "border-neutral-900 bg-neutral-900 text-neutral-50 dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900"
                  : "border-neutral-200 text-neutral-600 hover:bg-[var(--hover)] dark:border-neutral-700 dark:text-neutral-400"
              )}
            >
              {value}
            </span>
          </label>
        ))}
      </fieldset>

      {GROUPS.map((group) => (
        <section key={group.title} className="mb-8">
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">
              {group.title}
            </h3>
            <p className="text-[11px] text-neutral-500 dark:text-neutral-400">{group.note}</p>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
            {group.items.map((item) => (
              <Tile key={item.token} swatch={item} />
            ))}
          </div>
        </section>
      ))}

      <section className="mb-8">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">
            Accent choices
          </h3>
          <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
            Curated values for focus and selection. Not a flag recoloring.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:max-w-md">
          {ACCENTS.map((item) => (
            <Tile key={item.token} swatch={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
