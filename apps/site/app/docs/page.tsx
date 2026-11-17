import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";
import { IconsTile } from "@/components/icons-tile";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Documentation",
};

const tile =
  "group flex flex-col rounded-2xl border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-[var(--surface-2)] dark:hover:border-neutral-700";

const tileCaption = "mt-4 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100";
const tileNote = "mt-0.5 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400";

export default function DocsIndexPage() {
  return (
    <DocsArticle kicker="Pilipinas Interface" title="Pilipinas Interface" titleClassName="font-display">
      <p>
        The components, tokens, icons and guidelines every project on this registry ships from.
        Open-source, copy-in source, installable with one shadcn command.
      </p>

      <div className="not-typeset my-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Link href="/docs/colors" className={tile} aria-label="Colors">
          <div className="flex h-28 items-center justify-center gap-2">
            <div className="size-9 rounded-lg" style={{ background: "var(--surface-1)", outline: "1px solid var(--border)" }} />
            <div className="size-9 rounded-lg" style={{ background: "var(--surface-3)", outline: "1px solid var(--border)" }} />
            <div className="size-9 rounded-lg" style={{ background: "var(--surface-5)", outline: "1px solid var(--border)" }} />
            <div className="size-9 rounded-lg" style={{ background: "var(--surface-7)", outline: "1px solid var(--border)" }} />
            <div className="size-9 rounded-lg bg-[var(--fluid-accent)]" />
          </div>
          <p className={tileCaption}>Colors</p>
          <p className={tileNote}>Every surface, wash and ring. The ladder our components render on.</p>
        </Link>

        <Link href="/docs/typography" className={tile} aria-label="Typography">
          <div className="flex h-28 flex-col items-center justify-center gap-1.5">
            <span className="font-display text-[46px] font-medium leading-none text-neutral-900 dark:text-neutral-100">Aa</span>
            <span className="font-sans text-[13px] text-neutral-500">Inter · size ladder · opsz axis</span>
          </div>
          <p className={tileCaption}>Typography</p>
          <p className={tileNote}>Display, body, caption and micro roles. Variable weight axes, Filipino-aware leading.</p>
        </Link>

        <Link href="/docs/icons" className={tile} aria-label="Icons">
          <IconsTile />
          <p className={tileCaption}>Icons</p>
          <p className={tileNote}>HugeIcons behind every role the components look up. Swap one provider to change all of them.</p>
        </Link>

        <Link href="/docs/foundations/expressions" className={tile} aria-label="Expressions">
          <div className="flex h-28 flex-col items-center justify-center gap-2">
            {[
              { label: "verified", bg: "oklch(0.2 0.05 150)", tone: "oklch(0.762 0.206 147)" },
              { label: "pending", bg: "oklch(0.2 0.05 80)", tone: "oklch(0.803 0.165 84)" },
              { label: "official", bg: "oklch(0.2 0.05 260)", tone: "oklch(0.706 0.153 262)" },
            ].map(({ label, bg, tone }) => (
              <span
                key={label}
                className="inline-flex h-5 items-center rounded-full px-2 text-[10px] font-medium"
                style={{ background: bg, color: tone }}
              >
                {label}
              </span>
            ))}
          </div>
          <p className={tileCaption}>Expressions</p>
          <p className={tileNote}>Opt-in semantics for PH.GOV surfaces. Never the default; shape only if an audience demands it.</p>
        </Link>

        <Link href="/docs/components/button" className={tile} aria-label="Components">
          <div className="flex h-28 flex-wrap items-center justify-center gap-2">
            <Button variant="primary" size="compact">Publish</Button>
            <Button variant="secondary" size="compact">Reject</Button>
            <Button variant="ghost" size="compact">Draft</Button>
          </div>
          <p className={tileCaption}>Components</p>
          <p className={tileNote}>Button, field, combobox, dialog and friends. Installed or copied, never forked as mystery cache.</p>
        </Link>

        <Link href="/docs/patterns/ph-address-input" className={tile} aria-label="Location Selector">
          <div className="flex h-28 flex-col items-center justify-center gap-1">
            {[
              "Rehiyon",
              "Lalawigan",
              "Lungsod/Bayan",
              "Barangay",
            ].map((label) => (
              <div
                key={label}
                className="w-36 rounded-md border border-neutral-200 px-2 py-0.5 text-[10px] text-neutral-500 dark:border-neutral-700 dark:text-neutral-400"
              >
                {label}
              </div>
            ))}
          </div>
          <p className={tileCaption}>Location Selector</p>
          <p className={tileNote}>PSGC cascade, consumer-injected data, Filipino-first labels by default.</p>
        </Link>
      </div>

      <h2 id="why">Why these docs are public</h2>
      <p>
        Pilipinas Interface is built because Philippine public services deserve better than a decade
        of hand-rolled forms and dropdowns. Every page on this site is written against the components
        and tokens it ships, and every component ships source, not a package. There is no paywall
        and there never will be. The one thing standing between this being useful or not is adoption.
      </p>

      <div className="not-typeset mt-6 flex justify-end">
        <Link
          href="/docs/get-started"
          className="inline-flex flex-col items-end rounded-xl bg-neutral-900 px-5 py-3 text-neutral-50 transition-colors hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
        >
          <span className="text-[10px] uppercase tracking-[0.12em] text-neutral-400 dark:text-neutral-500">Next</span>
          <span className="text-[13px] font-semibold">Get Started →</span>
        </Link>
      </div>
    </DocsArticle>
  );
}
