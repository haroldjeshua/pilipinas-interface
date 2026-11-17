import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { KeyCaps } from "@/lib/key-cap";

export default function Home() {
  return (
    <main className="relative flex min-h-svh flex-col bg-[var(--surface-1)] font-sans text-neutral-900 antialiased dark:text-neutral-100">
      {/* ── Nav: tiny centered pills, theme toggle trailing ───────────── */}
      <header className="relative flex h-14 shrink-0 items-center justify-center">
        <nav aria-label="Site sections" className="flex items-center gap-1 rounded-full bg-transparent text-[13px] text-neutral-600 dark:text-neutral-400">
          <span
            aria-current="page"
            className="rounded-full bg-neutral-200/70 px-3 py-1 font-medium text-neutral-900 dark:bg-neutral-800 dark:text-neutral-100"
          >
            Overview
          </span>
          <Link href="/docs" className="rounded-full px-3 py-1 transition-colors hover:text-neutral-900 dark:hover:text-neutral-100">
            Docs
          </Link>
          <Link href="/docs/registry" className="rounded-full px-3 py-1 transition-colors hover:text-neutral-900 dark:hover:text-neutral-100">
            Registry
          </Link>
          <a
            href="https://github.com/haroldjeshua/pilipinas-interface"
            rel="noreferrer"
            className="rounded-full px-3 py-1 transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
          >
            GitHub
          </a>
        </nav>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 sm:right-6">
          <ThemeToggle />
        </div>
      </header>

      {/* ── Artifact cluster ──────────────────────────────────────────── */}
      <section
        aria-hidden="true"
        className="relative mx-auto flex h-[300px] w-full max-w-3xl shrink-0 select-none items-center justify-center sm:h-[340px]"
      >
        {/* Keybar: new component via the repo command */}
        <div className="absolute left-[4%] top-[8%] flex -rotate-[5deg] items-center gap-3 rounded-xl border border-black/[0.08] bg-neutral-900 py-2 pl-4 pr-2.5 text-[13px] text-neutral-50 shadow-lg shadow-neutral-900/10 dark:border-white/[0.09] dark:bg-neutral-800 dark:shadow-black/40 sm:left-[8%]">
          <span className="text-neutral-300 dark:text-neutral-400">New component</span>
          <KeyCaps keys="return" tone="inverted" />
        </div>

        {/* Sticker: our registry namespace */}
        <div className="absolute right-[6%] top-[4%] rotate-[5deg] rounded-[10px] border border-black/[0.08] bg-neutral-900 px-5 py-2.5 shadow-lg shadow-neutral-900/10 dark:border-white/[0.09] dark:bg-neutral-800 dark:shadow-black/40 sm:right-[10%]">
          <span className="text-[15px] font-semibold tracking-wide text-[#8FAEFF]">@pilipinas</span>
        </div>

        {/* Accent pill: the install command's verb */}
        <div className="absolute left-[6%] top-[42%] -rotate-[3deg] rounded-full bg-[#6B97FF] px-5 py-2.5 text-[14px] font-semibold text-white shadow-lg shadow-[#6B97FF]/25 sm:left-[12%]">
          Install
        </div>

        {/* Spring chip: the actual spring tier every component uses */}
        <div className="absolute left-[26%] top-[58%] hidden -rotate-[1deg] flex-col rounded-full border border-neutral-200 bg-white px-4 py-2 font-mono text-[11px] text-neutral-700 shadow-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 md:flex">
          <span>spring.moderate</span>
          <span className="text-neutral-400 dark:text-neutral-500">0.16s · bounce 0</span>
        </div>

        {/* Specimen: the icon decision, as our select renders it */}
        <div className="absolute right-[4%] top-[30%] w-40 rotate-[2deg] overflow-hidden rounded-xl border border-black/[0.06] bg-white text-[12px] shadow-xl shadow-neutral-900/[0.06] dark:border-white/[0.08] dark:bg-neutral-800 dark:shadow-black/40 sm:right-[8%]">
          <p className="border-b border-black/[0.05] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.08em] text-neutral-400 dark:border-white/[0.06] dark:text-neutral-500">
            Icon library
          </p>
          <div className="flex items-center justify-between px-3 py-1.5">
            <span className="font-medium text-neutral-800 dark:text-neutral-100">HugeIcons</span>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-neutral-700 dark:text-neutral-300" aria-hidden="true">
              <path d="M2 6.5L4.8 9.2L10 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <p className="px-3 py-1.5 text-neutral-500 dark:text-neutral-400">Lucide, upstream</p>
        </div>

        {/* Notice: what install does, in one line */}
        <div className="absolute bottom-[6%] left-1/2 flex w-max -translate-x-1/2 -rotate-[1deg] items-center gap-2.5 rounded-xl border border-neutral-200 bg-white px-4 py-2 shadow-sm dark:border-neutral-700 dark:bg-neutral-800">
          <svg width="13" height="13" viewBox="0 0 12 12" fill="none" className="shrink-0 text-neutral-500 dark:text-neutral-400" aria-hidden="true">
            <path d="M2 6.5L4.8 9.2L10 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-serif text-[13px] italic text-neutral-700 dark:text-neutral-200">
            Copied, not installed.
          </span>
        </div>
      </section>

      {/* ── Headline block ────────────────────────────────────────────── */}
      <section className="flex flex-col items-center px-6 pb-6 pt-2 text-center">
        <h1 className="text-balance font-display text-[40px] font-medium leading-[1.06] tracking-[-0.02em] text-neutral-900 dark:text-neutral-50 sm:text-[54px]">
          Design, implemented.
        </h1>
        <p className="mt-4 max-w-md text-[15px] leading-6 text-neutral-600 dark:text-neutral-400">
          Install foundations, components, and patterns with the shadcn CLI. The source lands in
          your repo, yours to change.
        </p>
        <div className="mt-6 flex items-center gap-2">
          <Link
            href="/docs/get-started"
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
      <footer className="mt-auto flex shrink-0 items-center justify-center pb-5 pt-8 text-[12px] text-neutral-500 dark:text-neutral-500">
        <span>
          Open source and MIT.{" "}
          <a href="https://github.com/haroldjeshua/pilipinas-interface" rel="noreferrer" className="underline underline-offset-2 transition-colors hover:text-neutral-800 dark:hover:text-neutral-300">
            github.com/haroldjeshua/pilipinas-interface
          </a>
        </span>
      </footer>
    </main>
  );
}
