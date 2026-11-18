import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { DocsArticle } from "@/components/docs-article";

export const metadata: Metadata = {
  title: "Documentation",
};

const tileClass =
  "group flex flex-col gap-3";

/** Showcase tile: neutral outer square, white inner vignette, caption below. */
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
      <div className="flex h-44 items-center justify-center rounded-2xl bg-neutral-100 transition-colors group-hover:bg-neutral-200/70 dark:bg-neutral-800/40 dark:group-hover:bg-neutral-800">
        <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-xl bg-white shadow-sm dark:bg-neutral-900">
          {children}
        </div>
      </div>
      <div>
        <p className="text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">{label}</p>
        <p className="mt-0.5 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">{note}</p>
      </div>
    </Link>
  );
}

export default function DocsIndexPage() {
  return (
    <DocsArticle title="Pilipinas Interface" titleClassName="font-display">
      <p>
        The components, tokens, icons and guidelines every project on this registry ships from.
        Open-source, copy-in source, installable with one shadcn command.
      </p>

      <div className="my-8 grid gap-x-4 gap-y-10 sm:grid-cols-2 md:grid-cols-3">
        <Tile href="/docs/colors" label="Colors" note="Surface ladder, washes and rings.">
          <div className="flex items-center gap-1">
            {["var(--surface-1)", "var(--surface-3)", "var(--surface-5)", "var(--surface-7)"].map((bg) => (
              <div key={bg} className="size-6 rounded-md" style={{ background: bg, outline: "1px solid var(--border)" }} />
            ))}
            <div className="size-6 rounded-md" style={{ background: "var(--fluid-accent)" }} />
          </div>
        </Tile>

        <Tile href="/docs/typography" label="Typography" note="Display, text and mono. Filipino-aware leading.">
          <span className="font-display text-[38px] font-medium leading-none text-neutral-900 dark:text-neutral-100">Aa</span>
        </Tile>

        <Tile href="/docs/icons" label="Icons" note="HugeIcons behind every role the components look up.">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-neutral-800 dark:text-neutral-100" aria-hidden="true">
            <path d="M17 17L21 21" />
            <circle cx="11" cy="11" r="8" />
          </svg>
        </Tile>

        <Tile href="/docs/foundations/expressions" label="Expressions" note="Opt-in semantics for PH.GOV surfaces. Never the default.">
          <div className="flex flex-col items-center gap-1">
            {[
              { label: "verified", bg: "oklch(0.2 0.05 150)", tone: "oklch(0.762 0.206 147)" },
              { label: "pending", bg: "oklch(0.2 0.05 80)", tone: "oklch(0.803 0.165 84)" },
              { label: "official", bg: "oklch(0.2 0.05 260)", tone: "oklch(0.706 0.153 262)" },
            ].map(({ label, bg, tone }) => (
              <span key={label} className="inline-flex h-4 items-center rounded-full px-1.5 text-[8px] font-medium" style={{ background: bg, color: tone }}>
                {label}
              </span>
            ))}
          </div>
        </Tile>

        <Tile href="/systems" label="Systems" note="Six sector directions, plus pilipinas.gov in design.">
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

        <Tile href="/research" label="Research" note="The assumptions behind the tokens, written down.">
          <div className="flex flex-col items-start gap-1">
            <span className="font-mono text-[18px] font-medium text-neutral-800 dark:text-neutral-100">01</span>
            <span className="h-1 w-16 rounded bg-neutral-300 dark:bg-neutral-700" />
            <span className="h-1 w-10 rounded bg-neutral-200 dark:bg-neutral-800" />
          </div>
        </Tile>
      </div>

      <h2 id="why">Why these docs are public</h2>
      <p>
        Pilipinas Interface is built because Philippine public services deserve better than a decade
        of hand-rolled forms and dropdowns. Every page on this site is written against the components
        and tokens it ships, and every component ships source, not a package. There is no paywall
        and there never will be. The one thing standing between this being useful or not is adoption.
      </p>
    </DocsArticle>
  );
}
