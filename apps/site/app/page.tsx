import Link from "next/link";
import { SiteNav } from "@/components/site-nav";
import { SiteByline } from "@/components/site-byline";
import { HomeCarousel } from "@/components/home-carousel";

export default function Home() {
  return (
    <main className="relative flex min-h-svh flex-col bg-[var(--surface-1)] font-sans text-neutral-900 antialiased dark:text-neutral-100">
      <SiteNav />

      {/* ── Component marquee: continuous left → right strip of our registry ── */}
      <section aria-hidden="true" className="relative flex min-h-[220px] flex-1 select-none flex-col justify-center overflow-hidden">
        <HomeCarousel />
      </section>

      {/* ── Headline block: anchored low, above the byline ───────────── */}
      <section className="flex shrink-0 flex-col items-center px-6 pb-6 pt-2 text-center">
        <h1 className="text-balance font-display text-[40px] font-medium leading-[1.06] tracking-[-0.02em] text-neutral-900 dark:text-neutral-50 sm:text-[52px]">
          Pilipinas Interface
        </h1>
        <p className="mt-4 max-w-lg text-[15px] leading-6 text-neutral-600 dark:text-neutral-400">
          Pilipinas Interface is an open-source design system for Filipino builders: accessible
          React components, shared tokens and docs, installed with the shadcn CLI and yours to own.
        </p>
        <div className="mt-6 flex items-center gap-2">
          <Link
            href="/docs/foundations/get-started"
            className="inline-flex h-9 items-center rounded-lg bg-neutral-200/70 px-4 text-[13px] font-medium text-neutral-900 transition-colors hover:bg-neutral-300/70 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700"
          >
            Get started
          </Link>
          <Link
            href="/docs/components/button"
            className="inline-flex h-9 items-center rounded-lg bg-neutral-200/70 px-4 text-[13px] font-medium text-neutral-900 transition-colors hover:bg-neutral-300/70 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700"
          >
            Browse components
          </Link>
        </div>
      </section>

      {/* ── Byline ─────────────────────────────────────────────────────── */}
      <footer className="flex shrink-0 items-center justify-center pb-5 pt-4 text-[12px] text-neutral-500 dark:text-neutral-500">
        <SiteByline />
      </footer>
    </main>
  );
}
