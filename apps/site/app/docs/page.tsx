import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { DocsArticle } from "@/components/docs-article";
import { DocsIconsTile } from "./icons-tile";

export const metadata: Metadata = { title: "Documentation" };

const tileClass = "not-typeset group block h-full";

/** Showcase tile: one surface, artwork on it, caption beneath inside the tile. */
function Tile({
  href,
  label,
  note,
  children,
}: {
  href: string;
  label: string;
  note: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={tileClass} aria-label={label}>
      <div className="flex h-full flex-col rounded-2xl bg-neutral-100 p-4 transition-colors group-hover:bg-neutral-200/70 dark:bg-neutral-800/40 dark:group-hover:bg-neutral-800">
        <div className="flex flex-1 items-center justify-center py-6">{children}</div>
        <div>
          <p className="text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">{label}</p>
          <p className="mt-0.5 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">{note}</p>
        </div>
      </div>
    </Link>
  );
}

export default function DocsIndexPage() {
  return (
    <DocsArticle
      title="Pilipinas Interface"
      lede="Foundations, components and shared guidance for builders working in a Philippine context. Source installs with the shadcn CLI and stays yours."
    >
      <div className="my-8 grid gap-x-4 gap-y-10 sm:grid-cols-2 md:grid-cols-3">
        <Tile href="/docs/introduction" label="Introduction" note="What Pilipinas Interface is, why it exists, and how its layers fit.">
          <span className="font-display text-[26px] font-medium leading-tight text-neutral-900 dark:text-neutral-100">
            Building better digital interfaces, with intention.
          </span>
        </Tile>

        <Tile href="/docs/foundations/get-started" label="Get Started" note="Register the registry and install your first component.">
          <div className="flex flex-col gap-1 font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
            <span><span className="text-neutral-900 dark:text-neutral-100">$</span> add @pilipinas/button</span>
            <span className="h-1 w-24 rounded bg-neutral-300 dark:bg-neutral-600" />
            <span className="h-1 w-16 rounded bg-neutral-200 dark:bg-neutral-700" />
          </div>
        </Tile>

        <Tile href="/docs/foundations/installation" label="Installation" note="Existing project, new project, or manual copy. Three ways in.">
          <div className="flex flex-col gap-1 font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
            <span><span className="text-neutral-900 dark:text-neutral-100">$</span> registry add @pilipinas</span>
            <span><span className="text-neutral-900 dark:text-neutral-100">$</span> add @pilipinas/button</span>
            <span className="h-1 w-20 rounded bg-emerald-500" />
          </div>
        </Tile>

        <Tile href="/docs/foundations/colors" label="Colors" note="Surface ladder, washes and rings.">
          <div className="flex items-center gap-1">
            {["var(--surface-1)", "var(--surface-3)", "var(--surface-5)", "var(--surface-7)"].map((bg) => (
              <div key={bg} className="size-6 rounded-md" style={{ background: bg, outline: "1px solid var(--border)" }} />
            ))}
            <div className="size-6 rounded-md" style={{ background: "var(--fluid-accent)" }} />
          </div>
        </Tile>

        <Tile href="/docs/foundations/typography" label="Typography" note="Display, text and mono. Filipino-aware leading.">
          <span className="font-display text-[38px] font-medium leading-none text-neutral-900 dark:text-neutral-100">Aa</span>
        </Tile>

        <Tile href="/docs/foundations/icons" label="Icons" note="Slot map behind every icon the components use.">
          <DocsIconsTile />
        </Tile>

        <Tile href="/docs/foundations/spacing" label="Spacing" note="One spacing base, density-scaled, with a job for every value.">
          <div className="flex flex-col gap-1.5">
            <div className="h-2 w-32 rounded bg-neutral-300 dark:bg-neutral-600" />
            <div className="h-2 w-24 rounded bg-neutral-300 dark:bg-neutral-600" />
            <div className="h-2 w-16 rounded bg-neutral-300 dark:bg-neutral-600" />
          </div>
        </Tile>

        <Tile href="/docs/foundations/layout" label="Layout" note="Flow, flex and grid. Containers, breakpoints and composition.">
          <div className="grid grid-cols-3 gap-1.5">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span key={i} className="h-4 w-8 rounded-sm bg-neutral-300 dark:bg-neutral-600" />
            ))}
          </div>
        </Tile>

        <Tile href="/docs/foundations/radius" label="Radius" note="Sharp, Rounded and Pill. Corners by role, nested by formula.">
          <div className="flex items-center gap-2">
            <span className="size-6 rounded-[1px] bg-neutral-400 dark:bg-neutral-500" />
            <span className="size-6 rounded-lg bg-neutral-500 dark:bg-neutral-400" />
            <span className="size-6 rounded-full bg-neutral-700 dark:bg-neutral-300" />
          </div>
        </Tile>

        <Tile href="/docs/foundations/shadows" label="Shadows" note="Eight levels above the substrate. Ring first, drops after.">
          <div className="flex items-center gap-2">
            {[1, 3, 6].map((level) => (
              <span
                key={level}
                className="size-6 rounded-md bg-white dark:bg-neutral-800"
                style={{ boxShadow: `var(--shadow-${level})`, outline: "1px solid var(--border)" }}
              />
            ))}
          </div>
        </Tile>

        <Tile href="/docs/foundations/accessibility" label="Accessibility" note="Focus you can see, contrast you can measure, motion you can refuse.">
          <span className="rounded-md px-2 py-1 text-[11px] font-medium text-neutral-800 ring-2 ring-(--focus-ring) ring-offset-2 ring-offset-neutral-100 dark:text-neutral-100 dark:ring-offset-neutral-800">
            Focused
          </span>
        </Tile>

        <Tile href="/docs/foundations/states" label="States & Feedback" note="Loading, empty, error, recovery and offline.">
          <div className="flex items-center gap-2">
            <span className="size-3 rounded-full border-2 border-neutral-400" />
            <span className="size-3 rounded-full bg-amber-400" />
            <span className="size-3 rounded-full bg-emerald-500" />
          </div>
        </Tile>

        <Tile href="/docs/foundations/motion" label="Motion & Transitions" note="Spring tiers, restraint and reduced motion.">
          <div className="flex items-center gap-2">
            {[6, 10, 14].map((size) => (
              <span key={size} className="rounded-full bg-neutral-800 dark:bg-neutral-200" style={{ width: size, height: size }} />
            ))}
          </div>
        </Tile>

        <Tile href="/docs/foundations/expressions" label="Expressions" note="Theme studies, cultural palettes and sector overlays.">
          <div className="flex flex-col items-center gap-1">
            {[
              ["oklch(0.90 0.02 240)", "oklch(0.35 0.06 255)"],
              ["oklch(0.92 0.03 200)", "oklch(0.38 0.08 225)"],
              ["oklch(0.85 0.06 65)", "oklch(0.50 0.10 55)"],
            ].map(([bg, ink]) => (
              <span key={bg} className="inline-flex h-4 w-24 items-center rounded-full px-1.5 text-[8px] font-medium" style={{ background: bg, color: ink }}>
                study
              </span>
            ))}
          </div>
        </Tile>

        <Tile href="/docs/components" label="Components" note="The reusable building blocks, each with a live specimen.">
          <div className="grid grid-cols-2 gap-1.5">
            {["var(--surface-3)", "var(--surface-3)", "var(--fluid-accent)", "var(--surface-3)"].map((bg, i) => (
              <span key={i} className="size-5 rounded" style={{ background: bg, outline: "1px solid var(--border)" }} />
            ))}
          </div>
        </Tile>

        <Tile href="/systems" label="Systems" note="Six proposed sector directions. Expressions of the base components.">
          <div className="grid grid-cols-3 gap-1.5">
            {["#1B3A5F", "#0E5A72", "#173F5F", "#141A1F", "#123F3C", "#C2410C"].map((c) => (
              <span key={c} className="size-4 rounded" style={{ background: c }} aria-hidden="true" />
            ))}
          </div>
        </Tile>

        <Tile href="/patterns" label="Patterns" note="PSGC cascade, ID input. Documented and installable.">
          <div className="flex flex-col gap-0.5">
            {["Rehiyon", "Lalawigan", "Lungsod"].map((label) => (
              <div key={label} className="w-24 rounded border border-neutral-200 px-1 py-0.5 text-[8px] leading-tight text-neutral-500 dark:border-neutral-700 dark:text-neutral-400">
                {label}
              </div>
            ))}
          </div>
        </Tile>

        <Tile href="/implementation" label="Implementation" note="Worked examples built entirely from the registry.">
          <div className="flex flex-col gap-1">
            {[true, true, true, false].map((done, i) => (
              <span key={i} className={`flex size-3 items-center justify-center rounded-full border text-[7px] ${done ? "border-emerald-600 bg-emerald-600 text-white" : "border-neutral-300 text-transparent"}`}>
                ✓
              </span>
            ))}
          </div>
        </Tile>

        <Tile href="/docs/changelog" label="Changelog" note="Major updates to the registry and docs, newest first.">
          <div className="flex flex-col items-start gap-1">
            <span className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400">2026-12-22</span>
            <span className="text-[12px] font-medium leading-5 text-neutral-700 dark:text-neutral-300">
              Introduction section ships
            </span>
            <span className="h-1 w-20 rounded bg-neutral-300 dark:bg-neutral-700" />
          </div>
        </Tile>

        <Tile href="/research" label="Research" note="The assumptions behind the tokens, written down.">
          <div className="flex flex-col items-start gap-1">
            <span className="font-mono text-[18px] font-medium text-neutral-800 dark:text-neutral-100">01</span>
            <span className="h-1 w-16 rounded bg-neutral-300 dark:bg-neutral-700" />
            <span className="h-1 w-10 rounded bg-neutral-200 dark:bg-neutral-800" />
          </div>
        </Tile>
      </div>

      <h2 id="build">What you can build</h2>
      <p>
        Most screens start from the catalog. A form takes Field, Input and Button. A records
        screen takes Table, Badge and Pagination. The foundation pages explain the tokens and
        type those components read, so a copied file still behaves when you change it.
      </p>
      <ul>
        <li>
          <strong>Forms that finish.</strong> Field, Input, Select, Checkbox, Radio Group,
          Switch, Slider, Date Picker and File Upload. Address cascade and government ID input
          cover the Philippine cases.
        </li>
        <li>
          <strong>Records and lists.</strong> Table, Card and Pagination for the steady state.
          Empty State and Skeleton cover the moments before data arrives.
        </li>
        <li>
          <strong>Notices that must be seen.</strong> Banner, Alert, Dialog and Sheet, each with
          its own rules for persistence and dismissal.
        </li>
        <li>
          <strong>Sector doorways.</strong> Systems dress the same components for six proposed
          contexts. Research records why the tokens look the way they do.
        </li>
      </ul>
      <p>
        Start with <Link href="/docs/foundations/get-started">Get Started</Link>. Register the
        registry once, add one component, and read the file you now own.
      </p>
    </DocsArticle>
  );
}
