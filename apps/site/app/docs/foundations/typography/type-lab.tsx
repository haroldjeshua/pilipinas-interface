"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { SegmentedControl } from "@/components/segmented-control";
import { cn } from "@/lib/utils";

const FAMILIES = [
  { value: "inter", label: "Inter", css: "var(--font-inter)", weights: [400, 500, 700] },
  { value: "newsreader", label: "Newsreader", css: "var(--font-newsreader)", weights: [400, 500, 700] },
  { value: "jetbrains", label: "JetBrains Mono", css: "var(--font-jetbrains-mono)", weights: [400, 500, 700] },
  { value: "geist", label: "Geist", css: "var(--font-geist)", weights: [400, 500, 700] },
  { value: "serif", label: "Geist Serif", css: "var(--font-geist-serif)", weights: [400, 550, 700] },
  { value: "mono", label: "Geist Mono", css: "var(--font-geist-mono)", weights: [400, 500, 600] },
  { value: "allo", label: "Allo", css: "var(--font-allo)", weights: [400, 550, 700] },
  { value: "redaction", label: "Redaction", css: "var(--font-redaction)", weights: [400] },
  { value: "paper", label: "Paper Mono", css: "var(--font-paper-mono)", weights: [400, 500, 700] },
] as const;

const DEFAULT_SIZE = 32;
const DEFAULT_TRACKING = 0;
const DEFAULT_LEADING = 1.3;
const DEFAULT_TEXT = "Ang ePhilID ay handa nang kunin.";

export function TypeLab() {
  const [familyIndex, setFamilyIndex] = useState(0);
  const [weight, setWeight] = useState(400);
  const [size, setSize] = useState(DEFAULT_SIZE);
  const [tracking, setTracking] = useState(DEFAULT_TRACKING);
  const [leading, setLeading] = useState(DEFAULT_LEADING);
  const [text, setText] = useState(DEFAULT_TEXT);

  const family = FAMILIES[familyIndex];

  const reset = () => {
    setFamilyIndex(0);
    setWeight(400);
    setSize(DEFAULT_SIZE);
    setTracking(DEFAULT_TRACKING);
    setLeading(DEFAULT_LEADING);
    setText(DEFAULT_TEXT);
  };

  return (
    <div className="not-typeset my-5 overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
      <div className="grid gap-5 border-b border-neutral-200 p-4 dark:border-neutral-800 sm:p-5 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="flex flex-col gap-4">
          <div>
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">Face</p>
            <div className="flex flex-wrap gap-1.5">
              {FAMILIES.map((item, index) => (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={index === familyIndex}
                  onClick={() => {
                    setFamilyIndex(index);
                    setWeight(item.weights[0]);
                  }}
                  className={cn(
                    "h-8 rounded-md border px-2.5 text-[11px] font-medium transition-[background-color,color,border-color,transform] duration-150 ease-out active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]",
                    index === familyIndex
                      ? "border-neutral-900 bg-neutral-900 text-neutral-50 dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900"
                      : "border-neutral-200 text-neutral-600 hover:bg-[var(--hover)] dark:border-neutral-700 dark:text-neutral-400"
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-end gap-5">
            <div>
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">Weight</p>
              <SegmentedControl
                label="Specimen weight"
                options={family.weights.map((value) => ({ value: String(value), label: String(value) }))}
                value={String(weight)}
                onChange={(value) => setWeight(Number(value))}
              />
            </div>
            <button
              type="button"
              onClick={reset}
              className="h-8 rounded-md border border-neutral-200 px-3 text-[11px] font-medium text-neutral-600 transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.96] hover:bg-[var(--hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:border-neutral-700 dark:text-neutral-400"
            >
              Reset
            </button>
          </div>
          <Input
            aria-label="Specimen text"
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Type a specimen…"
          />
        </div>

        <div className="flex flex-col gap-1 rounded-xl bg-neutral-50 p-4 dark:bg-neutral-900/40">
          <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">
            Local adjustments
          </p>
          <Slider
            size="compact"
            label="Size"
            value={size}
            onChange={(value) => setSize(value as number)}
            min={10}
            max={96}
            step={1}
            formatValue={(value) => `${value}px`}
            valuePosition="right"
          />
          <Slider
            size="compact"
            label="Tracking"
            value={tracking}
            onChange={(value) => setTracking(value as number)}
            min={-0.05}
            max={0.2}
            step={0.01}
            formatValue={(value) => `${value.toFixed(2)}em`}
            valuePosition="right"
          />
          <Slider
            size="compact"
            label="Leading"
            value={leading}
            onChange={(value) => setLeading(value as number)}
            min={0.9}
            max={2}
            step={0.05}
            formatValue={(value) => value.toFixed(2)}
            valuePosition="right"
          />
        </div>
      </div>

      <div className="bg-neutral-50 p-5 dark:bg-neutral-900/30 sm:p-7">
        <p
          lang="fil"
          className="m-0 break-words text-neutral-900 transition-[font-size,letter-spacing,line-height] duration-150 ease-out dark:text-neutral-50"
          style={{
            fontFamily: family.css,
            fontSize: `${size}px`,
            lineHeight: leading,
            letterSpacing: `${tracking}em`,
            fontVariationSettings: `'wght' ${weight}`,
          }}
        >
          {text || "Type a specimen above."}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-neutral-200 px-4 py-3 text-[11px] text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
        <span className="font-mono">{family.label} · wght {weight}</span>
        <span className="font-mono">{size}px · {tracking.toFixed(2)}em · {leading.toFixed(2)}</span>
      </div>
    </div>
  );
}
