"use client";

import { useState, type CSSProperties } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Input } from "@/components/ui/input";
import { spring } from "@/lib/springs";
import { LabChip, LabFrame, LabReadout, LabToolbar } from "@/components/docs-lab";
import { contrastRatio, formatRatio, inkOn } from "@/lib/color-contrast";
import { useIcons, type IconName } from "@/lib/icon-context";
import { cn } from "@/lib/utils";

type View = "themes" | "sector" | "guide";

interface ThemeStudy {
  name: string;
  group: string;
  descriptor: string;
  note: string;
  status: string;
  colors: readonly string[];
  ground: string;
  ink: string;
  accent: string;
  border: string;
  narrative: string;
}

// The recovered Fumadocs-era studies, kept in one place with the newer Abaca
// direction. Each uses its historical light-mode brand/ink values as the scope.
export const THEMES: ThemeStudy[] = [
  {
    name: "National", group: "Reference", descriptor: "Flag reference", note: "Cobalt, sun and crimson on paper.", status: "reference",
    colors: ["oklch(0.964 0.010 93.6)", "oklch(0.859 0.153 92.4)", "oklch(0.410 0.196 264.1)", "oklch(0.460 0.178 14.1)", "oklch(0.246 0.004 128.6)"],
    ground: "oklch(0.964 0.010 93.6)", ink: "oklch(0.246 0.004 128.6)", accent: "oklch(0.410 0.196 264.1)", border: "oklch(0.900 0.048 264.1)",
    narrative: "Reference values from the flag, held in both appearances. Not an official palette.",
  },
  {
    name: "Amihan", group: "Monsoon & sea", descriptor: "Northeast monsoon", note: "Cool, crisp, high contrast.", status: "draft",
    colors: ["oklch(0.90 0.02 240)", "oklch(0.75 0.05 245)", "oklch(0.55 0.08 250)", "oklch(0.35 0.06 255)", "oklch(0.20 0.04 260)"],
    ground: "oklch(0.90 0.02 240)", ink: "oklch(0.20 0.04 260)", accent: "oklch(0.35 0.06 255)", border: "oklch(0.75 0.05 245)",
    narrative: "The dry monsoon reads as clear air: pale ground, deep ink, a blue that never shouts.",
  },
  {
    name: "Habagat", group: "Monsoon & sea", descriptor: "Southwest monsoon", note: "Warm, humid, deep tones.", status: "draft",
    colors: ["oklch(0.92 0.02 60)", "oklch(0.78 0.04 55)", "oklch(0.58 0.06 50)", "oklch(0.40 0.05 220)", "oklch(0.22 0.04 230)"],
    ground: "oklch(0.92 0.02 60)", ink: "oklch(0.22 0.04 230)", accent: "oklch(0.40 0.05 220)", border: "oklch(0.78 0.04 55)",
    narrative: "The wet monsoon: warm humid ground over a deep rain-blue ink. A study in contrast under low light.",
  },
  {
    name: "Dagat", group: "Monsoon & sea", descriptor: "Sea", note: "Deep blues, teals, coastal light.", status: "draft",
    colors: ["oklch(0.92 0.03 200)", "oklch(0.78 0.06 210)", "oklch(0.55 0.10 220)", "oklch(0.38 0.08 225)", "oklch(0.20 0.06 230)"],
    ground: "oklch(0.92 0.03 200)", ink: "oklch(0.20 0.06 230)", accent: "oklch(0.38 0.08 225)", border: "oklch(0.78 0.06 210)",
    narrative: "Coastal light over deep water. The accent sits at the depth of the sea, not its foam.",
  },
  {
    name: "Sampaguita", group: "Flora", descriptor: "National flower", note: "White, cream, soft green accents.", status: "draft",
    colors: ["oklch(0.99 0.01 95)", "oklch(0.95 0.02 90)", "oklch(0.88 0.03 85)", "oklch(0.92 0.02 140)", "oklch(0.82 0.04 145)"],
    ground: "oklch(0.99 0.01 95)", ink: "oklch(0.20 0.03 85)", accent: "oklch(0.63 0.04 145)", border: "oklch(0.88 0.03 85)",
    narrative: "A quiet ground lets the soft green accent carry a gentle, ceremonial voice.",
  },
  {
    name: "Narra", group: "Flora", descriptor: "National tree", note: "Rich hardwood browns, warm gold.", status: "reference",
    colors: ["oklch(0.85 0.06 65)", "oklch(0.68 0.08 60)", "oklch(0.50 0.10 55)", "oklch(0.35 0.08 50)", "oklch(0.45 0.10 70)"],
    ground: "oklch(0.85 0.06 65)", ink: "oklch(0.35 0.08 50)", accent: "oklch(0.45 0.10 70)", border: "oklch(0.68 0.08 60)",
    narrative: "The gold accent measures 4.77:1 on its ground; the dark brown used for text measures 7.24:1.",
  },
  {
    name: "Palay", group: "Flora", descriptor: "Rice", note: "Harvest golds, warm earth, green stalks.", status: "draft",
    colors: ["oklch(0.90 0.06 85)", "oklch(0.80 0.08 80)", "oklch(0.65 0.10 75)", "oklch(0.88 0.04 140)", "oklch(0.72 0.06 145)"],
    ground: "oklch(0.90 0.06 85)", ink: "oklch(0.25 0.06 145)", accent: "oklch(0.57 0.10 75)", border: "oklch(0.80 0.08 80)",
    narrative: "Harvest gold and stalk green. A food-and-livelihood palette that stays legible in bright light.",
  },
  {
    name: "Abaca", group: "Flora", descriptor: "Abaca fibre", note: "Pale straw, woven bands, durable gold.", status: "exploration",
    colors: ["oklch(0.94 0.02 95)", "oklch(0.85 0.03 92)", "oklch(0.72 0.05 88)", "oklch(0.50 0.06 80)", "oklch(0.28 0.05 75)"],
    ground: "oklch(0.94 0.02 95)", ink: "oklch(0.28 0.05 75)", accent: "oklch(0.60 0.10 85)", border: "oklch(0.82 0.04 90)",
    narrative: "Named in the master context but never built. A new study: straw ground, woven rhythm, a fibre-strong gold.",
  },
  {
    name: "Kawayan", group: "Flora", descriptor: "Bamboo", note: "Structural greens, pale yellow, earthy brown.", status: "draft",
    colors: ["oklch(0.92 0.04 120)", "oklch(0.82 0.06 115)", "oklch(0.65 0.08 110)", "oklch(0.90 0.05 85)", "oklch(0.55 0.06 70)"],
    ground: "oklch(0.92 0.04 120)", ink: "oklch(0.25 0.04 70)", accent: "oklch(0.58 0.08 110)", border: "oklch(0.82 0.06 115)",
    narrative: "Bamboo reads as structure: green at the load path, pale at the joints, brown at the root.",
  },
  {
    name: "Mayon", group: "Land & water", descriptor: "Perfect cone volcano", note: "Symmetrical, dramatic, gray-greens and ash.", status: "draft",
    colors: ["oklch(0.88 0.02 160)", "oklch(0.72 0.03 155)", "oklch(0.55 0.04 150)", "oklch(0.40 0.03 145)", "oklch(0.25 0.02 140)"],
    ground: "oklch(0.88 0.02 160)", ink: "oklch(0.25 0.02 140)", accent: "oklch(0.55 0.04 150)", border: "oklch(0.72 0.03 155)",
    narrative: "A restrained ash-and-green ramp. Drama comes from the silhouette, not from saturation.",
  },
  {
    name: "Sierra", group: "Land & water", descriptor: "Mountain range", note: "Misty blues, forest greens, high contrast.", status: "draft",
    colors: ["oklch(0.88 0.03 230)", "oklch(0.72 0.05 235)", "oklch(0.85 0.04 160)", "oklch(0.60 0.06 155)", "oklch(0.30 0.04 240)"],
    ground: "oklch(0.88 0.03 230)", ink: "oklch(0.30 0.04 240)", accent: "oklch(0.55 0.06 155)", border: "oklch(0.72 0.05 235)",
    narrative: "Mist blue foreground, forest green accent. A range read from the valley up.",
  },
  {
    name: "Taal", group: "Land & water", descriptor: "Crater lake", note: "Volcanic grays, deep teal water, steam whites.", status: "draft",
    colors: ["oklch(0.95 0.01 90)", "oklch(0.82 0.02 85)", "oklch(0.60 0.03 80)", "oklch(0.50 0.08 210)", "oklch(0.35 0.06 215)"],
    ground: "oklch(0.95 0.01 90)", ink: "oklch(0.25 0.02 85)", accent: "oklch(0.50 0.08 210)", border: "oklch(0.82 0.02 85)",
    narrative: "Steam white above, crater teal below. The accent carries the lake, not the ash.",
  },
] as const;

interface SectorStudy {
  name: string;
  descriptor: string;
  note: string;
  brand: string;
  ink: string;
  fill: string;
  roles: readonly string[];
  icon: IconName;
  scene: { status: string; title: string; rows: readonly { label: string; value: string }[]; action: string; foot: string };
}

// The sectors already named in the theme phase notes and system briefs, plus
// the domains the project is explicitly exploring (LTO, DOST, tourism).
export const SECTORS: SectorStudy[] = [
  {
    name: "Healthcare", descriptor: "Clinics & records", note: "Clinical calm, high legibility.",
    brand: "oklch(0.55 0.10 185)", ink: "oklch(0.50 0.12 200)", fill: "oklch(0.953 0.050 181)",
    roles: ["Info status", "Official trust", "Focus ring"], icon: "heart",
    scene: { status: "Booked", title: "Next appointment", rows: [{ label: "Clinic", value: "Rizal Provincial Clinic" }, { label: "When", value: "Fri, Dec 18 · 9:40 AM" }, { label: "Reference", value: "HC-2026-1187" }], action: "Confirm visit", foot: "Bring PhilHealth ID" },
  },
  {
    name: "Agriculture", descriptor: "Farm & harvest", note: "Warm earth, harvest green.",
    brand: "oklch(0.54 0.19 150)", ink: "oklch(0.45 0.12 150)", fill: "oklch(0.982 0.018 156)",
    roles: ["Success status", "Gold ramp"], icon: "folder",
    scene: { status: "Delivered", title: "Copra delivery · Lot 44", rows: [{ label: "Buyer", value: "Lucena Coconut Traders" }, { label: "Weight", value: "1,240 kg" }, { label: "Amount", value: "₱18,600.00" }], action: "Record delivery", foot: "Paid · Dec 12" },
  },
  {
    name: "Education", descriptor: "Schools & enrollment", note: "Warm amber, energetic but readable.",
    brand: "oklch(0.58 0.16 58)", ink: "oklch(0.50 0.14 70)", fill: "oklch(0.987 0.021 95)",
    roles: ["Info status", "Official trust", "Focus ring"], icon: "users",
    scene: { status: "Enrolled", title: "Enrollment · Grade 7", rows: [{ label: "School", value: "San Roque National High School" }, { label: "Section", value: "Section B" }, { label: "Learner ref", value: "LRN 1042-2210-5518" }], action: "View requirements", foot: "Classes open Jun 15" },
  },
  {
    name: "Tourism", descriptor: "Places & travel", note: "Coastal blue, wayfinding clarity.",
    brand: "oklch(0.55 0.12 230)", ink: "oklch(0.32 0.08 250)", fill: "oklch(0.975 0.020 225)",
    roles: ["Info status", "Place accents", "Focus ring"], icon: "globe",
    scene: { status: "Open", title: "Coron island hopping", rows: [{ label: "Departs", value: "Bancuang wharf · 7:30 AM" }, { label: "Duration", value: "Full day · 5 stops" }, { label: "Coast guard", value: "Clear to sail" }], action: "Save place", foot: "4.9 · 2,318 reviews" },
  },
  {
    name: "Transport · LTO", descriptor: "Road & renewal", note: "Signal amber on a calm working ground.",
    brand: "oklch(0.57 0.14 80)", ink: "oklch(0.32 0.05 250)", fill: "oklch(0.975 0.015 90)",
    roles: ["Step marker", "Checklist trust", "Focus ring"], icon: "file",
    scene: { status: "Due soon", title: "Vehicle registration", rows: [{ label: "Plate", value: "NBA 2041" }, { label: "Due", value: "Jul 31, 2026" }, { label: "Amount", value: "₱390.00" }], action: "Renew online", foot: "Surcharge ₱500 after deadline" },
  },
  {
    name: "Science · DOST", descriptor: "Research & grants", note: "Focused indigo for evidence-heavy work.",
    brand: "oklch(0.55 0.14 265)", ink: "oklch(0.30 0.08 270)", fill: "oklch(0.970 0.015 265)",
    roles: ["Info status", "Verified trust", "Focus ring"], icon: "lightbulb",
    scene: { status: "In review", title: "Proposal · Flood sensor array", rows: [{ label: "Track", value: "Engineering research" }, { label: "Budget", value: "₱1.2M requested" }, { label: "Submitted", value: "Nov 28, 2026" }], action: "Track proposal", foot: "Ref DOST-2026-0441" },
  },
  {
    name: "Disaster response", descriptor: "Advisories & alerts", note: "Urgent red held to a short signal.",
    brand: "oklch(0.58 0.18 30)", ink: "oklch(0.35 0.10 25)", fill: "oklch(0.975 0.015 40)",
    roles: ["Advisory scale", "Warning status", "Focus ring"], icon: "bell",
    scene: { status: "Advisory", title: "Typhoon signal advisory", rows: [{ label: "Area", value: "Quezon Province" }, { label: "Wind", value: "85 km/h gusts" }, { label: "Issued", value: "Dec 16 · 6:00 AM" }], action: "Set up alerts", foot: "PAGASA bulletin 7" },
  },
  {
    name: "Culture & heritage", descriptor: "Archives & records", note: "Ochre, paper, a quiet curatorial voice.",
    brand: "oklch(0.55 0.12 60)", ink: "oklch(0.32 0.06 55)", fill: "oklch(0.975 0.018 85)",
    roles: ["Reference ink", "Trust marker", "Focus ring"], icon: "palette",
    scene: { status: "Archived", title: "Archive record · Kudyapi", rows: [{ label: "Type", value: "Instrument · Maguindanaon" }, { label: "Donor", value: "Cultural Center collection" }, { label: "ID", value: "NCCA-2026-0093" }], action: "Add a record", foot: "Digitized · 4K scan" },
  },
  {
    name: "Social protection", descriptor: "Programs & claims", note: "Marigold dignity, harvest-sage confirmation.",
    brand: "oklch(0.58 0.17 45)", ink: "oklch(0.30 0.05 80)", fill: "oklch(0.980 0.010 85)",
    roles: ["Entitlement trust", "Confirmed state", "Focus ring"], icon: "users",
    scene: { status: "Scheduled", title: "4Ps health grant", rows: [{ label: "Amount", value: "₱750.00" }, { label: "Release", value: "Dec 8 · week 1" }, { label: "Venue", value: "Barangay Rizal hall, Quezon City" }], action: "See schedule", foot: "Bring 4Ps ID" },
  },
] as const;

function copy(text: string) {
  try {
    void navigator.clipboard?.writeText(text).catch(() => {});
  } catch {
    // the value is visible on screen; the clipboard is only a convenience
  }
}

function scopeFor(theme: ThemeStudy): CSSProperties {
  return {
    background: theme.ground,
    "--background": theme.ground,
    "--foreground": theme.ink,
    "--card": theme.ground,
    "--border": theme.border,
    "--accent": theme.border,
    "--muted-foreground": `color-mix(in oklab, ${theme.ink} 62%, ${theme.ground})`,
    "--tint": `color-mix(in oklab, ${theme.accent} 10%, transparent)`,
    "--tint-hover": `color-mix(in oklab, ${theme.accent} 16%, transparent)`,
    "--hover": `color-mix(in oklab, ${theme.accent} 10%, transparent)`,
    "--focus-ring": theme.accent,
    "--system-accent": theme.accent,
    "--system-accent-ink": inkOn(theme.accent, theme.ink),
    color: theme.ink,
  } as CSSProperties;
}

// Each theme study is previewed through a sector-faithful faux window:
// the screen belongs to an industry (a clinic visit, a harvest delivery),
// rendered only in the theme's scoped tokens. The sector changes what the
// screen says; the theme only changes how it is filed.
const THEME_SECTOR: Record<string, string> = {
  National: "Social protection",
  Amihan: "Disaster response",
  Habagat: "Science · DOST",
  Dagat: "Tourism",
  Sampaguita: "Culture & heritage",
  Narra: "Education",
  Palay: "Agriculture",
  Abaca: "Culture & heritage",
  Kawayan: "Healthcare",
  Mayon: "Disaster response",
  Sierra: "Healthcare",
  Taal: "Tourism",
};

function ThemeScene({ theme }: { theme: ThemeStudy }) {
  const [copied, setCopied] = useState<string | null>(null);
  const textContrast = formatRatio(contrastRatio(theme.ink, theme.ground));
  const accentContrast = formatRatio(contrastRatio(theme.accent, theme.ground));
  const sector = SECTORS.find((item) => item.name === THEME_SECTOR[theme.name]) ?? SECTORS[0];
  const scene = sector.scene;
  const line = `color-mix(in oklab, ${theme.ink} 14%, transparent)`;
  return (
    <div className="rounded-xl border p-5 shadow-[var(--shadow-2)]" style={scopeFor(theme)}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="m-0 font-mono text-[10px] uppercase tracking-[0.14em] opacity-60">Study · {theme.descriptor}</p>
          <p className="m-0 mt-1 font-display text-[28px] leading-tight tracking-tight">{theme.name}</p>
          <p className="m-0 mt-1 text-[12px] opacity-70">{theme.note}</p>
        </div>
        <Badge color="gray" variant="ghost">{theme.status}</Badge>
      </div>

      <div
        className="mt-5 overflow-hidden rounded-xl border shadow-[var(--shadow-1)]"
        style={{ borderColor: theme.border, background: theme.ground }}
      >
        <div
          className="flex items-center gap-2 border-b px-4 py-2.5"
          style={{ borderColor: line, background: `color-mix(in oklab, ${theme.accent} 8%, ${theme.ground})` }}
        >
          <span aria-hidden className="flex gap-1.5">
            <span className="size-2.5 rounded-full" style={{ background: theme.border }} />
            <span className="size-2.5 rounded-full" style={{ background: theme.accent, opacity: 0.55 }} />
            <span className="size-2.5 rounded-full" style={{ background: theme.ink, opacity: 0.35 }} />
          </span>
          <span className="ml-2 truncate font-mono text-[10px] uppercase tracking-[0.12em] opacity-70">
            {sector.name} · {sector.descriptor}
          </span>
          <span
            className="ml-auto shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium"
            style={{ background: `color-mix(in oklab, ${theme.accent} 16%, transparent)`, color: theme.ink }}
          >
            {scene.status}
          </span>
        </div>
        <div className="p-4 sm:p-5">
          <p className="m-0 text-[15px] font-semibold">{scene.title}</p>
          <div className="mt-1">
            {scene.rows.map((row) => (
              <div
                key={row.label}
                className="flex items-baseline justify-between gap-4 border-b py-2 last:border-b-0"
                style={{ borderColor: line }}
              >
                <span className="text-[11px] opacity-60">{row.label}</span>
                <span className="text-right text-[12px] font-medium tabular-nums">{row.value}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <Button variant="brand" size="compact">{scene.action}</Button>
            <span className="font-mono text-[9px] opacity-60">{scene.foot}</span>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {theme.colors.map((color) => (
          <button
            key={color}
            type="button"
            onClick={() => { copy(color); setCopied(color); }}
            title={`Copy ${color}`}
            className="h-10 w-10 rounded-md border border-black/10 transition-transform duration-150 ease-out active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[currentColor] dark:border-white/20"
            style={{ background: color }}
            aria-label={`Copy ${color}`}
          />
        ))}
      </div>
      <p className="m-0 mt-2 font-mono text-[10px] opacity-60" aria-live="polite">
        {copied ?? "Click a swatch to copy its value"}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5 border-t pt-3 opacity-80" style={{ borderColor: theme.border }}>
        <Badge color="emerald" variant="dot">Text {textContrast}</Badge>
        <Badge color="blue" variant="dot">Accent fill {accentContrast}</Badge>
      </div>
      <p className="m-0 mt-3 max-w-[52ch] text-[11px] leading-4 opacity-70">{theme.narrative}</p>
    </div>
  );
}

function sectorScope(area: SectorStudy): CSSProperties {
  return {
    "--background": area.fill,
    "--foreground": area.ink,
    "--surface-1": area.fill,
    "--fluid-accent": area.brand,
    "--fluid-accent-ink": inkOn(area.brand, area.ink),
    "--focus-ring": area.brand,
    "--muted-foreground": `color-mix(in oklab, ${area.ink} 65%, ${area.fill})`,
    background: area.fill,
    color: area.ink,
  } as CSSProperties;
}

/** One staged working surface per sector: a believable slice of the real
 *  product (a clinic visit, a harvest delivery, a renewal) dressed only in
 *  the sector's scoped tokens. Real words on the subject, hairlines between
 *  data rows, one brand action. Selection crossfades on the shared spring. */
function SectorScene({ sector }: { sector: SectorStudy }) {
  const icons = useIcons();
  const Icon = icons[sector.icon];
  const { scene } = sector;
  const line = `color-mix(in oklab, ${sector.ink} 14%, transparent)`;
  return (
    <div
      className="rounded-xl border p-4 shadow-[var(--shadow-2)] sm:p-5"
      style={{ ...sectorScope(sector), borderColor: `color-mix(in oklab, ${sector.ink} 18%, transparent)` }}
    >
      <div
        className="rounded-lg border bg-white/70 p-4 shadow-[var(--shadow-1)]"
        style={{ borderColor: line }}
      >
        <div className="flex items-center gap-3">
          <span
            aria-hidden
            className="flex size-9 shrink-0 items-center justify-center rounded-lg"
            style={{ background: `color-mix(in oklab, ${sector.brand} 16%, transparent)`, color: sector.ink }}
          >
            <Icon size={18} strokeWidth={2} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="m-0 truncate text-[13px] font-semibold">{sector.name}</p>
            <p className="m-0 text-[10px] uppercase tracking-[0.1em] opacity-60">{sector.descriptor}</p>
          </div>
          <span
            className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium"
            style={{ background: `color-mix(in oklab, ${sector.brand} 16%, transparent)`, color: sector.ink }}
          >
            {scene.status}
          </span>
        </div>

        <p className="m-0 mt-4 text-[15px] font-semibold">{scene.title}</p>
        <div className="mt-1">
          {scene.rows.map((row) => (
            <div
              key={row.label}
              className="flex items-baseline justify-between gap-4 border-b py-2 last:border-b-0"
              style={{ borderColor: line }}
            >
              <span className="text-[11px] opacity-60">{row.label}</span>
              <span className="text-right text-[12px] font-medium tabular-nums">{row.value}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <Button size="compact" variant="brand">
            {scene.action}
          </Button>
          <span className="font-mono text-[9px] opacity-60">{scene.foot}</span>
        </div>
      </div>
    </div>
  );
}

/** Sector stills follow the Themes lab pattern above: a list on the left,
 *  one staged surface on the right. The list item carries the sector's own
 *  three colours so the choice reads before anything is selected. */
function SectorStage() {
  const [selected, setSelected] = useState(0);
  const [copied, setCopied] = useState<string | null>(null);
  const reduce = useReducedMotion() ?? false;
  const sector = SECTORS[selected];

  return (
    <div className="grid gap-5 p-4 sm:p-5 md:grid-cols-[220px_1fr]">
      <div className="-mx-4 min-w-0 px-4 pb-1 sm:-mx-5 sm:px-5 md:mx-0 md:px-0">
        <div className="scroll-fade-x flex snap-x gap-2 overflow-x-auto pb-2 md:scroll-fade md:max-h-[540px] md:snap-none md:flex-col md:overflow-x-visible md:overflow-y-auto md:pb-0 md:pr-3 md:[animation-timeline:scroll(self),scroll(self)] md:[mask-image:linear-gradient(to_bottom,rgba(0,0,0,var(--sf-start))_0,#000_var(--scroll-fade-size),#000_calc(100%-var(--scroll-fade-size)),rgba(0,0,0,var(--sf-end))_100%)] md:[-webkit-mask-image:linear-gradient(to_bottom,rgba(0,0,0,var(--sf-start))_0,#000_var(--scroll-fade-size),#000_calc(100%-var(--scroll-fade-size)),rgba(0,0,0,var(--sf-end))_100%)]">
            {SECTORS.map((item, index) => (
              <button
                key={item.name}
                type="button"
                aria-pressed={index === selected}
                onClick={() => setSelected(index)}
                className={cn(
                  "w-[176px] shrink-0 snap-start rounded-xl border p-3 text-left transition-[background-color,border-color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] md:w-full md:shrink",
                  index === selected
                    ? "border-neutral-900 bg-neutral-50 dark:border-neutral-100 dark:bg-neutral-900/40"
                    : "border-neutral-200 hover:bg-[var(--hover)] dark:border-neutral-800"
                )}
              >
                <span className="flex items-baseline justify-between gap-2">
                  <span className="text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">{item.name}</span>
                  <span className="font-mono text-[9px] tabular-nums text-neutral-400">
                    {formatRatio(contrastRatio(item.ink, item.fill))}
                  </span>
                </span>
                <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.1em] text-neutral-400">
                  {item.descriptor}
                </span>
                <span className="mt-2 flex h-3 w-full overflow-hidden rounded-sm" aria-hidden>
                  <span className="flex-1" style={{ background: item.fill }} />
                  <span className="flex-1" style={{ background: item.brand }} />
                  <span className="flex-1" style={{ background: item.ink }} />
                </span>
              </button>
            ))}
        </div>
      </div>

      <div>
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={sector.name}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={reduce ? { duration: 0.12 } : spring.moderate}
          >
            <SectorScene sector={sector} />
          </motion.div>
        </AnimatePresence>

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
          <button
            type="button"
            onClick={() => {
              copy(sector.brand);
              setCopied(sector.brand);
            }}
            className="flex items-center gap-2 font-mono text-[10px] underline decoration-dotted underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            <span className="size-3 rounded-full" style={{ background: sector.brand }} aria-hidden />
            {copied === sector.brand ? "Copied" : sector.brand}
          </button>
          <span className="font-mono text-[10px] text-neutral-400" aria-live="polite">
            {formatRatio(contrastRatio(sector.ink, sector.fill))} ink on fill
          </span>
          <span className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-neutral-400">Re-filed</span>
            {sector.roles.map((role) => (
              <span
                key={role}
                className="rounded-full border border-neutral-200 px-2 py-0.5 text-[10px] text-neutral-600 dark:border-neutral-700 dark:text-neutral-300"
              >
                {role}
              </span>
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}

/** An exploration surface, not a shipped theme engine. Every preview scopes
 *  CSS variables to its own subtree, the same contract a System would use. */
export function ExpressionGallery() {
  const [view, setView] = useState<View>("themes");
  const [themeIndex, setThemeIndex] = useState(0);
  const [query, setQuery] = useState("");
  const theme = THEMES[themeIndex];

  const matches = THEMES.map((item, index) => ({ item, index })).filter(
    ({ item }) => !query.trim() || `${item.name} ${item.descriptor} ${item.group}`.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <LabFrame>
      <LabToolbar>
        <div className="flex flex-wrap gap-1.5">
          {([
            ["themes", "Themes"],
            ["sector", "Sector"],
            ["guide", "Scope"],
          ] as const).map(([value, label]) => (
            <LabChip key={value} selected={view === value} onClick={() => setView(value)}>
              {label}
            </LabChip>
          ))}
        </div>
        <span className="font-mono text-[11px] text-neutral-400">
          {view === "themes" ? `${THEMES.length} studies` : view === "sector" ? `${SECTORS.length} domains` : "reference only"}
        </span>
      </LabToolbar>

      {view === "themes" ? (
        <div className="grid gap-5 p-4 sm:p-5 md:grid-cols-[220px_1fr]">
          <div className="flex min-w-0 flex-col gap-2">
            <Input
              aria-label="Filter theme studies"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter studies…"
            />
            {/* Selector strip: swipeable on small screens so the preview
                stays one tap away instead of a long cascade below the list.
                Vertical scroll column from md up. */}
            <div className="scroll-fade-x -mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-2 sm:-mx-5 sm:px-5 md:scroll-fade md:mx-0 md:max-h-[440px] md:snap-none md:flex-col md:overflow-x-visible md:overflow-y-auto md:px-0 md:pb-0 md:pr-3 md:[animation-timeline:scroll(self),scroll(self)] md:[mask-image:linear-gradient(to_bottom,rgba(0,0,0,var(--sf-start))_0,#000_var(--scroll-fade-size),#000_calc(100%-var(--scroll-fade-size)),rgba(0,0,0,var(--sf-end))_100%)] md:[-webkit-mask-image:linear-gradient(to_bottom,rgba(0,0,0,var(--sf-start))_0,#000_var(--scroll-fade-size),#000_calc(100%-var(--scroll-fade-size)),rgba(0,0,0,var(--sf-end))_100%)]">
              {matches.length === 0 ? (
                <p className="w-full rounded-xl border border-dashed border-neutral-300 p-4 text-center text-[11px] text-neutral-500 dark:border-neutral-700">
                  No study matches “{query}”.
                </p>
              ) : matches.map(({ item, index }, position) => {
                const firstOfGroup = position === 0 || matches[position - 1].item.group !== item.group;
                return (
                  <div key={item.name} className="shrink-0 snap-start md:shrink md:snap-none">
                    {firstOfGroup ? (
                      <p className="mb-1 mt-1 hidden font-mono text-[9px] uppercase tracking-[0.12em] text-neutral-400 md:block">
                        {item.group}
                      </p>
                    ) : null}
                    <button
                      type="button"
                      aria-pressed={index === themeIndex}
                      onClick={() => setThemeIndex(index)}
                      className={cn(
                        "w-[168px] rounded-xl border p-3 text-left transition-[background-color,border-color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] md:w-full",
                        index === themeIndex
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
                  </div>
                );
              })}
            </div>
            <p className="m-0 mt-1 text-[11px] leading-4 text-neutral-500">
              Select a study to preview its scoped tokens. Click any swatch to copy its value.
            </p>
          </div>
          <ThemeScene theme={theme} />
        </div>
      ) : null}

      {view === "sector" ? <SectorStage /> : null}

      {view === "guide" ? (
        <div className="grid gap-5 p-4 sm:p-5 md:grid-cols-2">
          <div>
            <p className="m-0 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">An expression may re-file</p>
            <ul className="m-0 mt-3 flex list-none flex-col gap-2 p-0">
              {["Brand and focus ink", "Status hues for one domain", "Washes drawn from a new ramp", "A name and a scope"].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[12px] leading-5 text-neutral-600 dark:text-neutral-400">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--success)]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="m-0 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">It may not change</p>
            <ul className="m-0 mt-3 flex list-none flex-col gap-2 p-0">
              {["Surface elevation scale", "Type ladder or size steps", "Motion tiers or behavior", "Keyboard and focus semantics"].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[12px] leading-5 text-neutral-600 dark:text-neutral-400">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--destructive)]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2 rounded-xl bg-neutral-50 p-4 dark:bg-neutral-900/40">
            <p className="m-0 text-[12px] leading-5 text-neutral-600 dark:text-neutral-400">
              There is no theme engine on main. A future one keeps these boundaries and scopes its
              output to a subtree, the way these previews do.
            </p>
          </div>
        </div>
      ) : null}

      <LabReadout>
        <span>view: {view}</span>
        <span>
          scoped variables:{" "}
          {view === "sector" ? "--fluid-accent · --foreground · --focus-ring" : "--system-accent · --foreground · --border"}
        </span>
        <span>registry tokens untouched</span>
      </LabReadout>
    </LabFrame>
  );
}
