"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const FAMILIES = [
  { value: "inter", label: "Inter", css: "var(--font-inter)", weights: [400, 500, 700] },
  { value: "serif", label: "Geist Serif", css: "var(--font-geist-serif)", weights: [400, 550, 700] },
  { value: "newsreader", label: "Newsreader", css: "var(--font-newsreader)", weights: [400, 500, 700] },
  { value: "mono", label: "Geist Mono", css: "var(--font-geist-mono)", weights: [400, 500, 600] },
] as const;

const SIZES = [
  { value: "display", label: "Display", fs: "--fs-display", lh: "--lh-display", px: "28 / 34" },
  { value: "title", label: "Title", fs: "--fs-title", lh: "--lh-title", px: "16 / 22" },
  { value: "subtitle", label: "Subtitle", fs: "--fs-subtitle", lh: "--lh-subtitle", px: "14 / 20" },
  { value: "body", label: "Body", fs: "--fs-body", lh: "--lh-body", px: "13 / 20" },
  { value: "caption", label: "Caption", fs: "--fs-caption", lh: "--lh-caption", px: "12 / 16" },
  { value: "micro", label: "Micro", fs: "--fs-micro", lh: "--lh-micro", px: "11 / 14" },
] as const;

function Choice({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "h-8 rounded-md border px-2.5 text-[11px] font-medium transition-[background-color,color,transform,border-color] duration-150 ease-out active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]",
        active
          ? "border-neutral-900 bg-neutral-900 text-neutral-50 dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900"
          : "border-neutral-200 text-neutral-600 hover:bg-[var(--hover)] dark:border-neutral-700 dark:text-neutral-400"
      )}
    >
      {label}
    </button>
  );
}

/** Editable specimen. Every size reads the live type tokens, so the sample
 *  changes with the site-wide text-size preference as well as this control. */
export function TypeLab() {
  const [familyIndex, setFamilyIndex] = useState(0);
  const [sizeIndex, setSizeIndex] = useState(3);
  const [weightIndex, setWeightIndex] = useState(1);
  const [text, setText] = useState("Ang ePhilID ni Juan delos Santos ay handa na.");

  const family = FAMILIES[familyIndex];
  const size = SIZES[sizeIndex];
  const weight = family.weights[Math.min(weightIndex, family.weights.length - 1)];

  return (
    <div className="not-typeset my-5 overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800">
      <div className="flex flex-col gap-4 border-b border-neutral-200 p-4 dark:border-neutral-800 sm:p-5">
        <div>
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">Family</p>
          <div className="flex flex-wrap gap-1.5">
            {FAMILIES.map((item, index) => (
              <Choice
                key={item.value}
                label={item.label}
                active={index === familyIndex}
                onClick={() => {
                  setFamilyIndex(index);
                  setWeightIndex(0);
                }}
              />
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-6">
          <div>
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">Size</p>
            <div className="flex flex-wrap gap-1.5">
              {SIZES.map((item, index) => (
                <Choice
                  key={item.value}
                  label={item.label}
                  active={index === sizeIndex}
                  onClick={() => setSizeIndex(index)}
                />
              ))}
            </div>
          </div>
          <div>
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">Weight</p>
            <div className="flex flex-wrap gap-1.5">
              {family.weights.map((value, index) => (
                <Choice
                  key={value}
                  label={String(value)}
                  active={value === weight}
                  onClick={() => setWeightIndex(index)}
                />
              ))}
            </div>
          </div>
        </div>
        <Input
          aria-label="Specimen text"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Type a specimen…"
        />
      </div>

      <div className="bg-neutral-50 p-5 dark:bg-neutral-900/30 sm:p-7">
        <p
          lang="fil"
          className="m-0 break-words text-neutral-900 dark:text-neutral-50"
          style={{
            fontFamily: family.css,
            fontSize: `var(${size.fs})`,
            lineHeight: `var(${size.lh})`,
            fontVariationSettings: `'wght' ${weight}`,
          }}
        >
          {text || "Type a specimen above."}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-neutral-200 px-4 py-3 text-[11px] text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
        <span className="font-mono">
          {family.label} · wght {weight} · {size.px} default
        </span>
        <span className="font-mono">var({size.fs}) / var({size.lh})</span>
      </div>
    </div>
  );
}
