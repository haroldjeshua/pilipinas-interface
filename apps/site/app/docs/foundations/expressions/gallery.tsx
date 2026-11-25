"use client";

import { useState, type CSSProperties } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type View = "national" | "cultural" | "sector" | "custom";

const NATIONAL = {
  name: "National",
  descriptor: "Flag colors as a restrained expression",
  note: "Cobalt, sun and crimson with ink and paper. Reference values, not an official palette.",
  colors: [
    "var(--ph-cobalt-600)",
    "var(--ph-sun-500)",
    "var(--ph-crimson-600)",
    "var(--ph-ink)",
    "var(--ph-paper)",
  ],
} as const;

const CULTURAL = [
  {
    name: "Amihan",
    descriptor: "Northeast monsoon",
    note: "Cool, crisp, high contrast.",
    textContrast: 13.47,
    accentContrast: 8.37,
    colors: [
      "oklch(0.90 0.02 240)",
      "oklch(0.75 0.05 245)",
      "oklch(0.55 0.08 250)",
      "oklch(0.35 0.06 255)",
      "oklch(0.20 0.04 260)",
    ],
  },
  {
    name: "Dagat",
    descriptor: "Sea",
    note: "Deep blues, teals, coastal light.",
    textContrast: 14.14,
    accentContrast: 7.77,
    colors: [
      "oklch(0.92 0.03 200)",
      "oklch(0.78 0.06 210)",
      "oklch(0.55 0.10 220)",
      "oklch(0.38 0.08 225)",
      "oklch(0.20 0.06 230)",
    ],
  },
  {
    name: "Narra",
    descriptor: "National tree",
    note: "Rich hardwood browns, warm gold.",
    textContrast: 4.77,
    accentContrast: 7.24,
    colors: [
      "oklch(0.85 0.06 65)",
      "oklch(0.68 0.08 60)",
      "oklch(0.50 0.10 55)",
      "oklch(0.35 0.08 50)",
      "oklch(0.45 0.10 70)",
    ],
  },
] as const;

const SECTORS = [
  {
    name: "Healthcare",
    brand: "oklch(0.600 0.104 185)",
    ink: "oklch(0.50 0.12 200)",
    inkContrast: 4.79,
    fill: "oklch(0.953 0.050 181)",
    roles: ["Info status", "Official trust", "Focus ring"],
    note: "Clinical calm, high legibility.",
  },
  {
    name: "Agriculture",
    brand: "oklch(0.723 0.192 150)",
    ink: "oklch(0.45 0.12 150)",
    inkContrast: 6.71,
    fill: "oklch(0.982 0.018 156)",
    roles: ["Success status", "Gold ramp"],
    note: "Warm earth, harvest green.",
  },
  {
    name: "Education",
    brand: "oklch(0.666 0.157 58)",
    ink: "oklch(0.50 0.14 70)",
    inkContrast: 5.94,
    fill: "oklch(0.987 0.021 95)",
    roles: ["Info status", "Official trust", "Focus ring"],
    note: "Warm amber, energetic but readable.",
  },
] as const;

const GUARDRAILS = [
  "What real-world tier or domain does it serve?",
  "What research or data informed the values?",
  "Can more than one project adopt it without modification?",
  "Does every text/background pair meet the contrast floors in Research 02?",
  "Does living with it teach something useful about the domain?",
] as const;

function copy(text: string) {
  try {
    void navigator.clipboard?.writeText(text);
  } catch {
    // value is visible on screen; clipboard is only a convenience
  }
}

export function ExpressionGallery() {
  const [view, setView] = useState<View>("cultural");
  const [culture, setCulture] = useState(0);
  const [sector, setSector] = useState(0);
  const [checked, setChecked] = useState<number[]>([]);
  const [copied, setCopied] = useState<string | null>(null);

  const theme = CULTURAL[culture];
  const area = SECTORS[sector];
  const previewStyle: CSSProperties = {
    background: theme.colors[0],
    color: theme.colors[4],
    borderColor: theme.colors[1],
  };

  return (
    <div className="not-typeset my-5 overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
      <div className="flex flex-wrap gap-1.5 border-b border-neutral-200 p-4 dark:border-neutral-800">
        {(["national", "cultural", "sector", "custom"] as const).map((value) => (
          <Button
            key={value}
            size="compact"
            variant={view === value ? "primary" : "tertiary"}
            aria-pressed={view === value}
            onClick={() => setView(value)}
          >
            {value === "national" ? "National" : value === "cultural" ? "Cultural themes" : value === "sector" ? "Sector themes" : "Custom themes"}
          </Button>
        ))}
      </div>

      {view === "national" ? (
        <div className="grid gap-5 p-5 md:grid-cols-[220px_1fr]">
          <div>
            <p className="m-0 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">{NATIONAL.name}</p>
            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-neutral-400">{NATIONAL.descriptor}</p>
            <p className="mt-3 text-[11px] leading-4 text-neutral-500">{NATIONAL.note}</p>
            <p className="mt-3 font-mono text-[10px] text-neutral-400">Reference tokens, not an official palette</p>
          </div>
          <div
            className="rounded-2xl p-5 shadow-[0_1px_2px_oklch(0_0_0/0.06),0_12px_32px_oklch(0_0_0/0.08)] dark:shadow-[0_1px_2px_oklch(0_0_0/0.3),0_12px_32px_oklch(0_0_0/0.35)]"
            style={{ background: NATIONAL.colors[4], color: NATIONAL.colors[3] }}
          >
            <p className="m-0 font-mono text-[10px] uppercase tracking-[0.14em] opacity-60">National study</p>
            <p className="m-0 mt-1 text-[28px] font-semibold leading-tight tracking-tight">{NATIONAL.name}</p>
            <p className="m-0 mt-1 text-[12px] opacity-70">{NATIONAL.note}</p>
            <div className="mt-5 flex h-8 overflow-hidden rounded-lg shadow-[0_1px_2px_oklch(0_0_0/0.08)]">
              {NATIONAL.colors.map((color) => (
                <span key={color} className="flex-1" style={{ background: color }} aria-hidden />
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {NATIONAL.colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => { copy(color); setCopied(color); }}
                  title={`Copy ${color}`}
                  className="h-10 w-10 rounded-md transition-transform duration-150 ease-out active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                  style={{ background: color, boxShadow: "0 0 0 1px oklch(0 0 0 / 0.12)" }}
                  aria-label={`Copy ${color}`}
                />
              ))}
            </div>
            <p className="mt-2 font-mono text-[10px] opacity-70" aria-live="polite">
              {copied ?? "Click a swatch to copy its token"}
            </p>
          </div>
        </div>
      ) : null}

      {view === "cultural" ? (
        <div className="grid gap-5 p-5 md:grid-cols-[220px_1fr]">
          <div className="flex flex-col gap-2">
            {CULTURAL.map((item, index) => (
              <button
                key={item.name}
                type="button"
                aria-pressed={index === culture}
                onClick={() => setCulture(index)}
                className={cn(
                  "rounded-xl border p-3 text-left transition-[background-color,border-color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]",
                  index === culture
                    ? "border-neutral-900 bg-neutral-50 dark:border-neutral-100 dark:bg-neutral-900/40"
                    : "border-neutral-200 hover:bg-[var(--hover)] dark:border-neutral-800"
                )}
              >
                <span className="block text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">{item.name}</span>
                <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.1em] text-neutral-400">{item.descriptor}</span>
                <span className="mt-2 flex h-3 w-full overflow-hidden rounded-sm">
                  {item.colors.map((color) => <span key={color} className="flex-1" style={{ background: color }} aria-hidden />)}
                </span>
              </button>
            ))}
            <p className="m-0 mt-1 text-[11px] leading-4 text-neutral-500">Early studies. Not shipped tokens.</p>
          </div>

          <div className="rounded-xl border p-5" style={previewStyle}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="m-0 font-mono text-[10px] uppercase tracking-[0.14em] opacity-60">Cultural study</p>
                <p className="m-0 mt-1 text-[28px] font-semibold leading-tight tracking-tight">{theme.name}</p>
                <p className="m-0 mt-1 text-[12px] opacity-70">{theme.note}</p>
              </div>
              <Badge color="gray" variant="ghost">draft</Badge>
            </div>
            <p className="mt-6 max-w-[46ch] text-[14px] leading-6">
              Text on ground {theme.textContrast}:1. Accent on ground {theme.accentContrast}:1.
              Both clear 4.5:1.
            </p>
            {theme.name === "Narra" ? (
              <p className="mt-1 max-w-[46ch] text-[11px] leading-4 opacity-70">
                The original gold measured 1.27:1. The fifth swatch is darkened for text.
              </p>
            ) : null}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {theme.colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => { copy(color); setCopied(color); }}
                  title={`Copy ${color}`}
                  className="h-10 w-10 rounded-md border border-black/20 transition-transform duration-150 ease-out active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[currentColor] dark:border-white/30"
                  style={{ background: color }}
                  aria-label={`Copy ${color}`}
                />
              ))}
            </div>
            <p className="mt-2 font-mono text-[10px] opacity-70" aria-live="polite">
              {copied ?? "Click a swatch to copy its OKLCH value"}
            </p>
          </div>
        </div>
      ) : null}

      {view === "sector" ? (
        <div className="grid gap-5 p-5 md:grid-cols-[220px_1fr]">
          <div className="flex flex-col gap-2">
            {SECTORS.map((item, index) => (
              <button
                key={item.name}
                type="button"
                aria-pressed={index === sector}
                onClick={() => setSector(index)}
                className={cn(
                  "flex items-center gap-2 rounded-xl border p-3 text-left transition-[background-color,border-color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]",
                  index === sector
                    ? "border-neutral-900 bg-neutral-50 dark:border-neutral-100 dark:bg-neutral-900/40"
                    : "border-neutral-200 hover:bg-[var(--hover)] dark:border-neutral-800"
                )}
              >
                <span className="size-4 rounded-full" style={{ background: item.brand }} aria-hidden />
                <span className="text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">{item.name}</span>
              </button>
            ))}
            <p className="m-0 mt-1 text-[11px] leading-4 text-neutral-500">Early overlays. Not in the registry.</p>
          </div>

          <div className="rounded-xl border border-neutral-200 p-5 dark:border-neutral-800">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="m-0 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400">Sector study</p>
                <p className="m-0 mt-1 text-[28px] font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">{area.name}</p>
                <p className="m-0 mt-1 text-[12px] text-neutral-500">{area.note}</p>
              </div>
              <Badge color="amber" variant="dot">planned</Badge>
            </div>
            <div className="mt-5 rounded-lg border p-4" style={{ borderColor: area.brand, background: area.fill }}>
              <p className="m-0 text-[13px] font-medium" style={{ color: area.ink }}>Readable ink</p>
              <button
                type="button"
                onClick={() => { copy(area.ink); setCopied(area.ink); }}
                className="mt-1 font-mono text-[11px] underline decoration-dotted underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                style={{ color: area.ink }}
              >
                {area.ink}
              </button>
              <p className="m-0 mt-2 text-[10px] text-neutral-500">{area.inkContrast}:1 on the study fill</p>
              <p className="m-0 mt-1 font-mono text-[10px] text-neutral-500">brand swatch {area.brand}</p>
            </div>
            <p className="mt-4 m-0 text-[11px] font-medium uppercase tracking-[0.1em] text-neutral-400">Re-filed roles</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {area.roles.map((role) => (
                <li key={role} className="rounded-full border border-neutral-200 px-2.5 py-1 text-[11px] text-neutral-600 dark:border-neutral-700 dark:text-neutral-300">{role}</li>
              ))}
            </ul>
            <p className="mt-3 font-mono text-[10px] text-neutral-400" aria-live="polite">
              {copied ?? "Surfaces, type and motion stay untouched"}
            </p>
          </div>
        </div>
      ) : null}

      {view === "custom" ? (
        <div className="grid gap-5 p-5 md:grid-cols-2">
          <div>
            <p className="m-0 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">Three layers</p>
            <div className="mt-3 overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800">
              {[
                { name: "Primitives", detail: "Raw color ramps, spacing, type, radii, motion." },
                { name: "Semantic", detail: "Role mappings: surface, text, border, accent, status." },
                { name: "Mode override", detail: "Dark remaps semantic roles; primitives do not change." },
              ].map((row, index) => (
                <div key={row.name} className={cn("p-3", index > 0 && "border-t border-neutral-200 dark:border-neutral-800")}>
                  <p className="m-0 text-[12px] font-semibold text-neutral-900 dark:text-neutral-100">{row.name}</p>
                  <p className="m-0 mt-0.5 text-[11px] leading-4 text-neutral-500">{row.detail}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="m-0 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">Admission checks</p>
            <div className="mt-3 flex flex-col gap-2">
              {GUARDRAILS.map((rule, index) => (
                <label key={rule} className="flex cursor-pointer items-start gap-2 text-[12px] leading-5 text-neutral-600 dark:text-neutral-400">
                  <input
                    type="checkbox"
                    checked={checked.includes(index)}
                    onChange={() => setChecked((prev) => prev.includes(index) ? prev.filter((n) => n !== index) : [...prev, index])}
                    className="mt-1 accent-[var(--fluid-accent)]"
                  />
                  <span>{rule}</span>
                </label>
              ))}
            </div>
            <p className="mt-3 font-mono text-[10px] text-neutral-400" aria-live="polite">
              {checked.length} / {GUARDRAILS.length} answered
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
