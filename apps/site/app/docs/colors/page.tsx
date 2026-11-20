import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";

export const metadata: Metadata = {
  title: "Colors",
};

type TokenRow = {
  token: string;
  role: string;
  light: string;
  dark: string;
  lightLabel?: string;
  darkLabel?: string;
};

const surfaces: TokenRow[] = [
  { token: "--surface-1", role: "Page ground", light: "#FAFAFA", dark: "#171717" },
  { token: "--surface-2", role: "Subtle fill", light: "#FCFCFC", dark: "#1E1E1E" },
  { token: "--surface-3", role: "Elevated", light: "#FFFFFF", dark: "#252525" },
  { token: "--surface-4", role: "Card", light: "#FFFFFF", dark: "#2C2C2C" },
  { token: "--surface-5", role: "Card raised", light: "#FFFFFF", dark: "#333333" },
  { token: "--surface-6", role: "Popover", light: "#FFFFFF", dark: "#3A3A3A" },
  { token: "--surface-7", role: "Overlay", light: "#FFFFFF", dark: "#414141" },
  { token: "--surface-8", role: "Modal", light: "#FFFFFF", dark: "#484848" },
];

const interaction: TokenRow[] = [
  { token: "--hover", role: "Hover wash", light: "rgb(0 0 0 / 0.04)", dark: "rgb(255 255 255 / 0.06)", lightLabel: "rgb(0 0 0 / 0.04)", darkLabel: "rgb(255 255 255 / 0.06)" },
  { token: "--active", role: "Pressed wash", light: "rgb(0 0 0 / 0.07)", dark: "rgb(255 255 255 / 0.10)", lightLabel: "rgb(0 0 0 / 0.07)", darkLabel: "rgb(255 255 255 / 0.10)" },
  { token: "--selected", role: "Selected fill", light: "#D4D4D4", dark: "#525252" },
  { token: "--fluid-accent", role: "Focus ring · accent (Neutral)", light: "#6B97FF", dark: "#8FAEFF" },
  { token: "--destructive", role: "Destructive ink", light: "oklch(0.577 0.215 27.3)", dark: "oklch(0.704 0.191 22.2)", lightLabel: "oklch(0.577 0.215 27.3)", darkLabel: "oklch(0.704 0.191 22.2)" },
  { token: "--tint", role: "Secondary tint", light: "rgb(0 0 0 / 0.08)", dark: "rgb(255 255 255 / 0.25)", lightLabel: "rgb(0 0 0 / 0.08)", darkLabel: "rgb(255 255 255 / 0.25)" },
  { token: "--tint-hover", role: "Tint hover", light: "rgb(0 0 0 / 0.065)", dark: "rgb(255 255 255 / 0.20)", lightLabel: "rgb(0 0 0 / 0.065)", darkLabel: "rgb(255 255 255 / 0.20)" },
];

const status: TokenRow[] = [
  { token: "--info", role: "Information", light: "#3B82F6", dark: "#93C5FD" },
  { token: "--success", role: "Success", light: "#22C55E", dark: "#86EFAC" },
  { token: "--warning", role: "Warning", light: "#F59E0B", dark: "#FCD34D" },
];

function Token({ token, role, light, dark, lightLabel, darkLabel }: TokenRow) {
  const iconOnDark = lightLabel ?? light;
  const iconOnLight = darkLabel ?? dark;
  return (
    <li className="border-t border-neutral-200 py-3 dark:border-neutral-800 md:grid md:grid-cols-[minmax(0,1fr)_auto_auto] md:items-center md:gap-6">
      <div className="mb-3 flex flex-col justify-center md:mb-0">
        <p className="font-mono text-[12px] text-neutral-700 dark:text-neutral-200">{token}</p>
        <p className="mt-0.5 text-[11px] text-neutral-500">{role}</p>
      </div>
      <div className="flex items-center gap-2">
        <div
          className="size-9 rounded-md border border-neutral-300 dark:border-neutral-700"
          style={{ background: light }}
          aria-hidden
        />
        <div>
          <p className="text-[9px] uppercase tracking-[0.08em] text-neutral-400">Light</p>
          <p className="font-mono text-[10px] text-neutral-600 dark:text-neutral-300">{iconOnDark}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <div
          className="size-9 rounded-md border border-neutral-300 dark:border-neutral-700"
          style={{ background: dark }}
          aria-hidden
        />
        <div>
          <p className="text-[9px] uppercase tracking-[0.08em] text-neutral-400">Dark</p>
          <p className="font-mono text-[10px] text-neutral-600 dark:text-neutral-300">{iconOnLight}</p>
        </div>
      </div>
    </li>
  );
}

function Palette({ rows }: { rows: TokenRow[] }) {
  return (
    <ul className="not-typeset my-4">
      {rows.map((row) => (
        <Token key={row.token} {...row} />
      ))}
    </ul>
  );
}

export default function ColorsPage() {
  return (
    <DocsArticle
      kicker="Foundation"
      title="Colors"
      lede="Semantic color tokens for backgrounds, fills, text and borders. The values below are the defaults; the header preference panel can change accent, appearance and density at runtime."
    >
      <h2>Surface ladder</h2>
      <p className="max-w-lg text-[13px] text-neutral-600 dark:text-neutral-400">
        Eight substrates, page ground to modal. Each is a full fill, not a translucency; shadow-only elevation marks the mid rungs, and nothing else carries color.
      </p>
      <Palette rows={surfaces} />

      <h2>Interaction</h2>
      <p className="max-w-lg text-[13px] text-neutral-600 dark:text-neutral-400">
        Wash tokens layer over whatever substrate the component sits on: hover and pressed washes as percent overlays, a solid selected fill, and the accent ring reserved for focus.
      </p>
      <Palette rows={interaction} />

      <h2>Status</h2>
      <p className="max-w-lg text-[13px] text-neutral-600 dark:text-neutral-400">
        Informational only. Banner uses the info and warning hues today; success is wired for future surfaces. An accent choice never redefines these tokens.
      </p>
      <Palette rows={status} />

      <h2>Accent choices</h2>
      <p className="max-w-lg text-[13px] text-neutral-600 dark:text-neutral-400">
        Two curated values for <code>--fluid-accent</code>. Neutral is the default. Pilipinas is a
        clay tone informed by Philippine materials, not a recoloring of the flag. Both have a light
        and a dark value so the focus ring keeps its contrast in either appearance.
      </p>
      <Palette rows={[
        { token: "Neutral", role: "Default accent", light: "#6B97FF", dark: "#8FAEFF" },
        { token: "Pilipinas", role: "Curated accent", light: "#B15B3A", dark: "#E08A6B" },
      ]} />

      <h2>Ink and scale</h2>
      <p className="max-w-lg text-[13px] text-neutral-600 dark:text-neutral-400">
        Foreground, muted and border derive from one warm neutral ramp (<code>oklch(0.21 0.01 70)</code> foreground, <code>oklch(0.55 0.008 70)</code> muted). The text-size preference scales the type ladder and spacing together; see <a href="/docs/typography">Typography</a>. Density scales <code>--spacing</code> and, at Compact, control height.
      </p>
    </DocsArticle>
  );
}
