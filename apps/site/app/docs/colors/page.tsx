import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";

export const metadata: Metadata = {
  title: "Colors",
};

const surfaces = [
  { name: "surface-1", role: "Page ground", light: "#FAFAFA", dark: "#171717" },
  { name: "surface-2", role: "Subtle fill", light: "#FCFCFC", dark: "#1E1E1E" },
  { name: "surface-3", role: "Elevated", light: "#FFFFFF", dark: "#252525" },
  { name: "surface-4", role: "Card", light: "#FFFFFF", dark: "#2C2C2C" },
  { name: "surface-5", role: "Card raised", light: "#FFFFFF", dark: "#333333" },
  { name: "surface-6", role: "Popover", light: "#FFFFFF", dark: "#3A3A3A" },
  { name: "surface-7", role: "Overlay", light: "#FFFFFF", dark: "#414141" },
  { name: "surface-8", role: "Modal", light: "#FFFFFF", dark: "#484848" },
];

const interaction = [
  { token: "--hover", role: "Hover wash", valueLight: "rgb(0 0 0 / 0.04)", valueDark: "rgb(255 255 255 / 0.06)" },
  { token: "--active", role: "Pressed wash", valueLight: "rgb(0 0 0 / 0.07)", valueDark: "rgb(255 255 255 / 0.10)" },
  { token: "--selected", role: "Selected fill", valueLight: "#D4D4D4", valueDark: "#525252" },
  { token: "--fluid-accent", role: "Focus ring · accent", valueLight: "#6B97FF", valueDark: "#6B97FF" },
  { token: "--destructive-light", role: "Destructive surface", valueLight: "#FEF2F2", valueDark: "#450A0A" },
  { token: "--tint", role: "Secondary tint", valueLight: "rgb(0 0 0 / 0.08)", valueDark: "rgb(255 255 255 / 0.25)" },
  { token: "--tint-hover", role: "Tint hover", valueLight: "rgb(0 0 0 / 0.065)", valueDark: "rgb(255 255 255 / 0.20)" },
];

function Swatch({ token, role, light, dark }: { token: string; role: string; light: string; dark: string }) {
  return (
    <figure className="flex flex-col overflow-hidden rounded-md border border-neutral-200 dark:border-neutral-800">
      <div className="flex flex-1">
        <div className="h-14 flex-1" style={{ background: light }} />
        <div className="h-14 flex-1" style={{ background: dark }} />
      </div>
      <figcaption className="border-t border-neutral-200 bg-surface-2 p-2 text-[10px] leading-tight dark:border-neutral-800">
        <p className="font-mono text-neutral-500">{token}</p>
        <p className="text-neutral-600 dark:text-neutral-400">{role}</p>
      </figcaption>
    </figure>
  );
}

export default function ColorsPage() {
  return (
    <DocsArticle kicker="Foundation" title="Colors" lede="Every surface, wash and ring the site renders — read straight from globals.css. Nothing below is aspirational.">
      <h2>Surface ladder</h2>
      <div className="not-prose my-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {surfaces.map((s) => (
          <Swatch key={s.name} token={s.name} role={s.role} light={s.light} dark={s.dark} />
        ))}
      </div>

      <h2>Interaction</h2>
      <div className="not-prose my-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {interaction.map((i) => (
          <figure
            key={i.token}
            className="flex flex-col overflow-hidden rounded-md border border-neutral-200 dark:border-neutral-800"
          >
            <div className="flex flex-1">
              <div className="h-14 flex-1" style={{ background: i.valueLight }} aria-hidden />
              <div className="h-14 flex-1" style={{ background: i.valueDark }} aria-hidden />
            </div>
            <figcaption className="border-t border-neutral-200 bg-surface-2 p-2 text-[10px] leading-tight dark:border-neutral-800">
              <p className="font-mono text-neutral-500">{i.token}</p>
              <p className="text-neutral-600 dark:text-neutral-400">{i.role}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <h2>Ink</h2>
      <p className="max-w-md text-[13px] text-neutral-600 dark:text-neutral-400">
        Foreground, muted and border derive from the same warm OKLCH neutral ramp{" "}
        (<code>oklch(0.21 0.01 70)</code> fg · <code>oklch(0.55 0.008 70)</code> muted ·{" "}
        <code>oklch(0.915 0.005 90)</code> border, light; inverted in dark). Accent is reserved for focus and selection — nothing else carries color.
      </p>
    </DocsArticle>
  );
}
