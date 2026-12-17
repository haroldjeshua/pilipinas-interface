"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { useIcons } from "@/lib/icon-context";
import { cn } from "@/lib/utils";

const FAMILY_GROUPS = ["Interface", "Geist", "Document", "Editorial"] as const;

interface LabFamily {
  group: (typeof FAMILY_GROUPS)[number];
  value: string;
  label: string;
  css: string;
  weights: readonly number[];
  /** Extra font-variation-settings always applied with the weight. */
  variation?: string;
}

const FAMILIES: LabFamily[] = [
  { group: "Interface", value: "inter", label: "Inter", css: "var(--font-inter)", weights: [400, 500, 550, 700] },
  { group: "Interface", value: "inter-display", label: "Inter Display", css: "var(--font-inter-display)", weights: [400, 500, 600, 700] },
  { group: "Interface", value: "newsreader", label: "Newsreader", css: "var(--font-newsreader)", weights: [400, 500, 700] },
  { group: "Interface", value: "jetbrains", label: "JetBrains Mono", css: "var(--font-jetbrains-mono)", weights: [400, 500, 700] },
  { group: "Geist", value: "geist", label: "Geist", css: "var(--font-geist)", weights: [400, 500, 700] },
  { group: "Geist", value: "serif", label: "Geist Serif", css: "var(--font-geist-serif)", weights: [400, 550, 700] },
  { group: "Geist", value: "mono", label: "Geist Mono", css: "var(--font-geist-mono)", weights: [400, 500, 600] },
  { group: "Document", value: "allo", label: "Allo", css: "var(--font-allo)", weights: [400, 550, 700] },
  { group: "Document", value: "redaction", label: "Redaction", css: "var(--font-redaction)", weights: [400] },
  { group: "Document", value: "cormorant", label: "Cormorant Garamond", css: "var(--font-cormorant-garamond)", weights: [400, 500, 600] },
  { group: "Document", value: "paper", label: "Paper Mono", css: "var(--font-paper-mono)", weights: [400, 500, 700] },
  // Timeless Sans VF: STYL 0 is Grotesk (display sans), 100 is Sans (text).
  { group: "Editorial", value: "timeless-grotesk", label: "Timeless Grotesk", css: "var(--font-timeless-sans-vf)", weights: [400, 500, 700], variation: "'STYL' 0" },
  { group: "Editorial", value: "timeless-serif", label: "Timeless Serif", css: "var(--font-timeless-serif)", weights: [400, 500, 700] },
  { group: "Editorial", value: "timeless-sans", label: "Timeless Sans", css: "var(--font-timeless-sans-vf)", weights: [400, 500, 700], variation: "'STYL' 100" },
  { group: "Editorial", value: "timeless-serif-text", label: "Timeless Serif Text", css: "var(--font-timeless-serif)", weights: [400, 500, 700], variation: "'STYL' 100" },
  { group: "Editorial", value: "helix-mono", label: "Helix Mono", css: "var(--font-helix-mono)", weights: [400, 500, 700] },
];

const DEFAULT_SIZE = 32;
const DEFAULT_TRACKING = 0;
const DEFAULT_LEADING = 1.3;
const DEFAULT_TEXT = "Ang ePhilID ay handa nang kunin.";

/** Pangrams per language. Toggling language, or shuffling, picks another one. */
const SENTENCES = {
  en: [
    "The quick brown fox jumps over the lazy dog.",
    "Pack my box with five dozen liquor jugs.",
    "Sphinx of black quartz, judge my vow.",
    "How vexingly quick daft zebras jump!",
    "Bright vixens jump; dozy fowl quack.",
  ],
  tl: [
    "Ang mabilis na kayumangging saro ay tumatalon sa ibabaw ng tamad na aso.",
    "Pinagbilinan ni Donya Maria si Juan na huwag galawin ang lumang kahon sa bodega.",
    "Ang batang nagbabasa ng mahiwagang aklat ay natutong magsulat ng tula at awit.",
    "Sa nayon ng San Roque, naghanda si Mang Kardo ng kape at pandesal para sa mga panauhin.",
  ],
} as const;

/** Hierarchy roles as lab presets: face, weight, size and leading from the tokens. */
const HIERARCHY_PRESETS = [
  { role: "Display", familyIndex: 11, weight: 500, size: 52, leading: 1.06 },
  { role: "Heading 1", familyIndex: 11, weight: 700, size: 28, leading: 34 / 28 },
  { role: "Heading 2", familyIndex: 12, weight: 550, size: 16, leading: 22 / 16 },
  { role: "Heading 3", familyIndex: 12, weight: 550, size: 14, leading: 20 / 14 },
  { role: "Body", familyIndex: 12, weight: 400, size: 13, leading: 20 / 13 },
  { role: "Caption", familyIndex: 12, weight: 400, size: 12, leading: 16 / 12 },
  { role: "Code", familyIndex: 6, weight: 500, size: 11, leading: 14 / 11 },
] as const;

export function TypeLab() {
  const [familyIndex, setFamilyIndex] = useState(0);
  const [weight, setWeight] = useState(400);
  const [size, setSize] = useState(DEFAULT_SIZE);
  const [tracking, setTracking] = useState(DEFAULT_TRACKING);
  const [leading, setLeading] = useState(DEFAULT_LEADING);
  const [text, setText] = useState(DEFAULT_TEXT);
  const [role, setRole] = useState<string | null>(null);
  const [lang, setLang] = useState<"en" | "tl">("tl");
  const [sentenceIndex, setSentenceIndex] = useState(-1);
  const icons = useIcons();
  const ResetIcon = icons["rotate-ccw"];

  const family = FAMILIES[familyIndex];

  const reset = () => {
    setFamilyIndex(0);
    setWeight(400);
    setSize(DEFAULT_SIZE);
    setTracking(DEFAULT_TRACKING);
    setLeading(DEFAULT_LEADING);
    setText(DEFAULT_TEXT);
    setRole(null);
    setLang("tl");
    setSentenceIndex(-1);
  };

  const shuffleSentence = (nextLang: "en" | "tl") => {
    const list = SENTENCES[nextLang];
    let next = Math.floor(Math.random() * list.length);
    if (list.length > 1 && nextLang === lang) {
      while (next === sentenceIndex) next = Math.floor(Math.random() * list.length);
    }
    setLang(nextLang);
    setSentenceIndex(next);
    setText(list[next]);
  };

  const applyRole = (preset: (typeof HIERARCHY_PRESETS)[number]) => {
    setFamilyIndex(preset.familyIndex);
    setWeight(preset.weight);
    setSize(preset.size);
    setLeading(preset.leading);
    setTracking(0);
    setRole(preset.role);
  };

  return (
    <div className="not-typeset my-5 overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 px-4 py-3 dark:border-neutral-800 sm:px-5">
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-8 items-center gap-1.5 rounded-md border border-neutral-200 px-3 text-[11px] font-medium text-neutral-600 transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.96] hover:bg-[var(--hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:border-neutral-700 dark:text-neutral-400"
        >
          <ResetIcon size={13} strokeWidth={2} aria-hidden />
          Reset
        </button>
        <span className="font-mono text-[11px] tabular-nums text-neutral-500 dark:text-neutral-400">
          {family.label} · wght {weight} · {size}px · {tracking.toFixed(2)}em · {leading.toFixed(2)}
        </span>
      </div>

      <div className="border-b border-neutral-200 bg-neutral-50 p-5 dark:border-neutral-800 dark:bg-neutral-900/30 sm:p-7">
        <p
          lang="fil"
          className="m-0 break-words text-neutral-900 transition-[font-size,letter-spacing,line-height] duration-150 ease-out dark:text-neutral-50"
          style={{
            fontFamily: family.css,
            fontSize: `${size}px`,
            lineHeight: leading,
            letterSpacing: `${tracking}em`,
            fontWeight: weight,
            fontVariationSettings: `'wght' ${weight}${family.variation ? `, ${family.variation}` : ""}`,
          }}
        >
          {text || "Type a specimen below."}
        </p>
      </div>

      <div className="grid gap-5 border-b border-neutral-200 p-4 dark:border-neutral-800 sm:p-5 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="flex flex-col gap-4">
          <div>
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">Specimen text</p>
            <Input
              aria-label="Specimen text"
              value={text}
              onChange={(event) => setText(event.target.value)}
              placeholder="Type a specimen…"
            />
          </div>
          <div>
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">Face</p>
            <div className="flex flex-col gap-3">
              {FAMILY_GROUPS.map((group) => (
                <div key={group}>
                  <p className="mb-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-neutral-400">
                    {group}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {FAMILIES.map((item, index) =>
                      item.group === group ? (
                        <button
                          key={item.value}
                          type="button"
                          aria-pressed={index === familyIndex}
                          onClick={() => {
                            setFamilyIndex(index);
                            setWeight(item.weights[0]);
                            setRole(null);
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
                      ) : null
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded-xl bg-neutral-50 p-4 dark:bg-neutral-900/40">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">
            Specimen controls
          </p>
          <div>
            <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">Weight</p>
            <SegmentedControl
              label="Specimen weight"
              options={family.weights.map((value) => ({ value: String(value), label: String(value) }))}
              value={String(weight)}
              onChange={(value) => {
                setWeight(Number(value));
                setRole(null);
              }}
            />
          </div>
          <div>
            <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">Hierarchy</p>
            <div className="flex flex-wrap gap-1.5">
              {HIERARCHY_PRESETS.map((preset) => (
                <button
                  key={preset.role}
                  type="button"
                  aria-pressed={role === preset.role}
                  onClick={() => applyRole(preset)}
                  className={cn(
                    "h-8 rounded-md border px-2.5 text-[11px] font-medium transition-[background-color,color,border-color,transform] duration-150 ease-out active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]",
                    role === preset.role
                      ? "border-neutral-900 bg-neutral-900 text-neutral-50 dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900"
                      : "border-neutral-200 text-neutral-600 hover:bg-[var(--hover)] dark:border-neutral-700 dark:text-neutral-400"
                  )}
                >
                  {preset.role}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">
              Specimen language
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <SegmentedControl
                label="Specimen language"
                options={[
                  { value: "en", label: "EN" },
                  { value: "tl", label: "TL" },
                ]}
                value={lang}
                onChange={(value) => shuffleSentence(value as "en" | "tl")}
              />
              <button
                type="button"
                onClick={() => shuffleSentence(lang)}
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-neutral-200 px-2.5 text-[11px] font-medium text-neutral-600 transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.96] hover:bg-[var(--hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:border-neutral-700 dark:text-neutral-400"
              >
                <ResetIcon size={13} strokeWidth={2} aria-hidden />
                Shuffle sentence
              </button>
            </div>
          </div>
          <div className="border-t border-neutral-200 pt-3 dark:border-neutral-800">
          <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">
            Size and spacing
          </p>
          <Slider
            size="compact"
            label="Size"
            value={size}
            onChange={(value) => {
              setSize(value as number);
              setRole(null);
            }}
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
            onChange={(value) => {
              setTracking(value as number);
              setRole(null);
            }}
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
            onChange={(value) => {
              setLeading(value as number);
              setRole(null);
            }}
            min={0.9}
            max={2}
            step={0.05}
            formatValue={(value) => value.toFixed(2)}
            valuePosition="right"
          />
          <p className="mt-2 text-[10px] leading-4 text-neutral-400">
            Local to this specimen. The size ladder lives in Hierarchy below.
          </p>
          </div>
        </div>
      </div>
    </div>
  );
}
