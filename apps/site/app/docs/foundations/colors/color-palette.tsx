"use client";

import { useEffect, useRef, useState } from "react";
import { usePreferences } from "@/lib/preferences-context";
import { useIcons } from "@/lib/icon-context";
import { SegmentedControl } from "@/components/ui/segmented-control";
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
      { token: "--surface-0", role: "App shell ground", light: "#F2F2F1", dark: "#101010" },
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
  { token: "Neutral", role: "Upstream default", light: "#6B97FF", dark: "#8FAEFF", fixed: "#6B97FF" },
  { token: "Kahel", role: "Project token", light: "#ff5800", dark: "#E08A6B", fixed: "#ff5800" },
  { token: "Cobalt", role: "National color", light: "oklch(0.456 0.206 264.1)", dark: "oklch(0.840 0.079 264.1)", fixed: "oklch(0.456 0.206 264.1)" },
  { token: "Crimson", role: "National color", light: "oklch(0.513 0.187 14.1)", dark: "oklch(0.840 0.089 14.1)", fixed: "oklch(0.513 0.187 14.1)" },
  { token: "Sun", role: "National color", light: "oklch(0.859 0.153 92.4)", dark: "oklch(0.885 0.130 92.4)", fixed: "oklch(0.859 0.153 92.4)" },
];

function copy(text: string) {
  try {
    void navigator.clipboard?.writeText(text).catch(() => {});
  } catch {
    // value is visible on the tile, so a blocked clipboard is not a dead end
  }
}

type Rgba = { r: number; g: number; b: number; a: number };
type ColorFormat = "hex" | "rgb" | "hsl" | "oklch";

const clamp255 = (value: number) => Math.min(255, Math.max(0, Math.round(value)));

/** Parse a hex, rgb(), hsl() or oklch() value (authored or computed) to RGBA. */
function parseColor(css: string): Rgba | null {
  const value = css.trim().toLowerCase();
  const hex = /^#([0-9a-f]{6})([0-9a-f]{2})?$/.exec(value);
  if (hex) {
    const h = hex[1];
    return {
      r: parseInt(h.slice(0, 2), 16),
      g: parseInt(h.slice(2, 4), 16),
      b: parseInt(h.slice(4, 6), 16),
      a: hex[2] ? parseInt(hex[2], 16) / 255 : 1,
    };
  }
  const nums = value.match(/-?\d*\.?\d+(?:e[+-]?\d+)?/g)?.map(Number) ?? [];
  if (nums.length < 3) return null;
  if (value.startsWith("oklch")) {
    const [l, c, hue, alpha = 1] = nums;
    const rad = (hue * Math.PI) / 180;
    const a_ = c * Math.cos(rad);
    const b_ = c * Math.sin(rad);
    const l_ = l + 0.3963377774 * a_ + 0.2158037573 * b_;
    const m_ = l - 0.1055613458 * a_ - 0.0638541728 * b_;
    const s_ = l - 0.0894841775 * a_ - 1.291485548 * b_;
    const L = l_ ** 3;
    const M = m_ ** 3;
    const S = s_ ** 3;
    const linear = [
      4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S,
      -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S,
      -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S,
    ];
    const [r, g, b] = linear.map((channel) => {
      const encoded = channel <= 0.0031308 ? 12.92 * channel : 1.055 * channel ** (1 / 2.4) - 0.055;
      return clamp255(encoded * 255);
    });
    return { r, g, b, a: alpha };
  }
  if (value.startsWith("hsl")) {
    const [h, sPct, lPct, alpha = 1] = nums;
    const s = sPct / 100;
    const l = lPct / 100;
    const chroma = (1 - Math.abs(2 * l - 1)) * s;
    const x = chroma * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - chroma / 2;
    const sector = Math.floor(h / 60) % 6;
    const rgb = [
      [chroma, x, 0],
      [x, chroma, 0],
      [0, chroma, x],
      [0, x, chroma],
      [x, 0, chroma],
      [chroma, 0, x],
    ][sector];
    return { r: clamp255((rgb[0] + m) * 255), g: clamp255((rgb[1] + m) * 255), b: clamp255((rgb[2] + m) * 255), a: alpha };
  }
  if (value.startsWith("rgb")) {
    const [r, g, b, alpha = 1] = nums;
    return { r: clamp255(r), g: clamp255(g), b: clamp255(b), a: alpha };
  }
  return null;
}

function trimAlpha(a: number) {
  return String(parseFloat(a.toFixed(3)));
}

function formatColor({ r, g, b, a }: Rgba, format: ColorFormat): string {
  const alpha = a < 1 ? ` / ${trimAlpha(a)}` : "";
  if (format === "rgb") return `rgb(${r} ${g} ${b}${alpha})`;
  if (format === "hsl") {
    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const d = max - min;
    let h = 0;
    if (d > 0) {
      if (max === rn) h = ((gn - bn) / d) % 6;
      else if (max === gn) h = (bn - rn) / d + 2;
      else h = (rn - gn) / d + 4;
      h *= 60;
      if (h < 0) h += 360;
    }
    const l = (max + min) / 2;
    const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
    return `hsl(${Math.round(h)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%${alpha})`;
  }
  if (format === "oklch") {
    const linear = [r, g, b].map((channel) => {
      const v = channel / 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    const l_ = Math.cbrt(0.4122214708 * linear[0] + 0.5363325363 * linear[1] + 0.0514459929 * linear[2]);
    const m_ = Math.cbrt(0.2119034982 * linear[0] + 0.6806995451 * linear[1] + 0.1073969566 * linear[2]);
    const s_ = Math.cbrt(0.0883024619 * linear[0] + 0.2817188376 * linear[1] + 0.6299787005 * linear[2]);
    const L = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_;
    const A = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_;
    const B = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_;
    const C = Math.hypot(A, B);
    const H = ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360;
    return `oklch(${L.toFixed(3)} ${C.toFixed(3)} ${H.toFixed(1)}${alpha})`;
  }
  const hex = (v: number) => clamp255(v).toString(16).padStart(2, "0");
  return `#${hex(r)}${hex(g)}${hex(b)}${a < 1 ? hex(a * 255) : ""}`;
}

function Tile({ swatch, format }: { swatch: Swatch; format: ColorFormat }) {
  const [copied, setCopied] = useState(false);
  const [parsed, setParsed] = useState<Rgba | null>(null);
  const colorRef = useRef<HTMLSpanElement>(null);
  const background = swatch.fixed ?? `var(${swatch.token})`;

  useEffect(() => {
    const el = colorRef.current;
    if (el) setParsed(parseColor(getComputedStyle(el).backgroundColor));
  }, []);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1200);
    return () => clearTimeout(timer);
  }, [copied]);

  const fallback = parseColor(swatch.fixed ?? swatch.light);
  const value = parsed ? formatColor(parsed, format) : fallback ? formatColor(fallback, format) : swatch.token;

  return (
    <button
      type="button"
      onClick={() => {
        copy(value);
        setCopied(true);
      }}
      title={`Copy ${value}`}
      className="group flex min-w-0 flex-col gap-2 overflow-hidden rounded-2xl border border-neutral-200 bg-white p-1.5 text-left transition-[transform,box-shadow] duration-150 ease-out active:scale-[0.98] hover:shadow-[var(--shadow-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:border-neutral-800 dark:bg-[var(--surface-3)]"
    >
      <span
        aria-hidden
        className={cn(
          "relative block h-16 w-full overflow-hidden rounded-[10px] ring-1 ring-inset ring-black/5 dark:ring-white/10",
          swatch.translucent &&
            "bg-[repeating-conic-gradient(#e7e7e7_0%_25%,#fff_0%_50%)] bg-[length:12px_12px] dark:bg-[repeating-conic-gradient(#2a2a2a_0%_25%,#333_0%_50%)]"
        )}
      >
        <span ref={colorRef} className="absolute inset-0" style={{ background }} />
      </span>
      <span className="min-w-0 px-1.5 pb-1">
        <span className="block truncate font-mono text-[11px] text-neutral-800 dark:text-neutral-200">
          {swatch.token}
        </span>
        <span className="mt-0.5 block truncate text-[10px] text-neutral-500 dark:text-neutral-400">
          {swatch.role}
        </span>
        <span className="mt-1 block truncate font-mono text-[9px] text-neutral-400">
          {copied ? "Copied" : value}
        </span>
      </span>
    </button>
  );
}

/** Swatch gallery with a live appearance toggle. Tiles read the real tokens,
 *  so switching the preference updates the fills without a reload. */
export function ColorPalette() {
  const { preferences, setPreference } = usePreferences();
  const icons = useIcons();
  const Sun = icons.sun;
  const Moon = icons.moon;
  const Monitor = icons.monitor;
  const [format, setFormat] = useState<ColorFormat>("hex");

  return (
    <div className="not-typeset">
      <div className="my-5 flex flex-wrap items-center gap-3 border-b border-neutral-200 pb-5 dark:border-neutral-800">
        <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-400">
          Preview
        </span>
        <SegmentedControl
          label="Preview appearance"
          options={[
            { value: "light", label: "Light", icon: <Sun size={14} strokeWidth={2} /> },
            { value: "dark", label: "Dark", icon: <Moon size={14} strokeWidth={2} /> },
            { value: "system", label: "System", icon: <Monitor size={14} strokeWidth={2} /> },
          ]}
          value={preferences.appearance}
          onChange={(value) => setPreference("appearance", value as "light" | "dark" | "system")}
        />
        <SegmentedControl
          label="Copy format"
          options={[
            { value: "hex", label: "HEX" },
            { value: "rgb", label: "RGB" },
            { value: "hsl", label: "HSL" },
            { value: "oklch", label: "OKLCH" },
          ]}
          value={format}
          onChange={(value) => setFormat(value as ColorFormat)}
        />
      </div>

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
              <Tile key={`${item.token}-${preferences.appearance}-${preferences.accent}`} swatch={item} format={format} />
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
            <Tile key={`${item.token}-${preferences.appearance}-${preferences.accent}`} swatch={item} format={format} />
          ))}
        </div>
      </section>
    </div>
  );
}
