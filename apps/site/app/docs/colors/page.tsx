import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";

export const metadata: Metadata = {
  title: "Colors",
};

const ramp = [
  { name: "surface-1", value: "#FAFAFA", dark: "#171717", role: "Page ground" },
  { name: "surface-2", value: "#FCFCFC", dark: "#1E1E1E", role: "Subtle fill" },
  { name: "surface-3", value: "#FFFFFF", dark: "#252525", role: "Elevated" },
  { name: "surface-5", value: "#FFFFFF", dark: "#333333", role: "Card" },
  { name: "surface-7", value: "#FFFFFF", dark: "#414141", role: "Popover" },
  { name: "surface-8", value: "#FFFFFF", dark: "#484848", role: "Modal" },
];

const accents = [
  { name: "--fluid-accent", value: "#6B97FF", role: "Focus ring, selected" },
  { name: "--destructive", value: "oklch(0.65 0.21 27)", role: "Destructive" },
  { name: "--selection", value: "color-mix(in oklab, var(--fluid-accent) 25%, transparent)", role: "Text selection" },
];

export default function ColorsPage() {
  return (
    <DocsArticle kicker="Foundation" title="Colors" lede="Surfaces lift or recede; accent is reserved for focus and selection. No decorative color lives here.">
      <h2>Surface ladder</h2>
      <div className="not-prose my-4 grid max-w-lg grid-cols-2 gap-2 sm:grid-cols-3">
        {ramp.map((s) => (
          <figure
            key={s.name}
            className="flex min-h-[88px] flex-col justify-between rounded-md border border-neutral-200 p-3 text-[11px] dark:border-neutral-800"
            style={{ background: s.value }}
          >
            <span className="font-mono text-neutral-500">{s.name}</span>
            <span className="font-medium text-neutral-700">{s.value}</span>
          </figure>
        ))}
      </div>

      <h2>Interaction</h2>
      <div className="not-prose my-4 flex flex-col gap-2 max-w-md">
        {accents.map((a) => (
          <div key={a.name} className="flex items-center gap-3 rounded-md border border-neutral-200 px-3 py-2 dark:border-neutral-800">
            <span className="size-6 rounded-sm border border-neutral-200 dark:border-neutral-800" style={{ background: a.value }} />
            <div className="min-w-0">
              <p className="font-mono text-[11px] text-neutral-500">{a.name}</p>
              <p className="text-[12px] text-neutral-700 dark:text-neutral-300">{a.role}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="text-[13px] text-neutral-500">
        Hover: <code>--hover</code> and <code>--active</code> tints, derived from the foreground. Destructive text uses{" "}
        <code>--color-red-700</code> (light) / <code>--color-red-400</code> (dark). Ink roles come from Tailwind&apos;s neutral ramp.
      </p>
    </DocsArticle>
  );
}
