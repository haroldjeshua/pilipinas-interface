import Link from "next/link";
import { LogoMark } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
  return (
    <main className="mx-auto flex max-w-6xl flex-col px-6">
      {/* ── Brand strip ─────────────────────────────────────────────── */}
      <header className="flex h-14 items-center justify-between border-b border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center gap-2 text-[13px] font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
          <LogoMark />
          Pilipinas Interface
        </div>
        <nav className="flex items-center gap-4 text-[12px] text-neutral-600 dark:text-neutral-400">
          <Link href="/docs" className="rounded-md px-2 py-1 hover:bg-[var(--hover)] hover:text-neutral-900 dark:hover:text-neutral-100">
            Documentation
          </Link>
          <a
            href="https://github.com/haroldjeshua/pilipinas-interface"
            rel="noreferrer"
            className="rounded-md px-2 py-1 hover:bg-[var(--hover)] hover:text-neutral-900 dark:hover:text-neutral-100"
          >
            GitHub
          </a>
          <ThemeToggle />
        </nav>
      </header>

      {/* ── Hero ────────────────────────────────────────────────────── */}
      <section className="flex min-h-[calc(100svh-3.5rem)] flex-col justify-center py-16 lg:py-24">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-neutral-500">
              Foundations, components, patterns
            </p>
            <h1 className="mt-3 max-w-xl text-balance font-display text-[52px] font-medium leading-[0.98] tracking-[-0.02em] text-neutral-900 dark:text-neutral-50 sm:text-[80px] lg:text-[96px]">
              Design, implemented.
            </h1>
            <p className="mt-6 max-w-md text-[15px] leading-6 text-neutral-600 dark:text-neutral-400">
              A fixed system of springs, surfaces, and type, decided once. Install components with
              the shadcn CLI and own the source.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <Link
                href="/docs/get-started"
                className="inline-flex h-10 items-center rounded-md bg-neutral-900 px-5 text-[13px] font-medium text-neutral-50 transition-colors hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
              >
                Get started
              </Link>
              <Link
                href="/docs/components/button"
                className="inline-flex h-10 items-center rounded-md border border-neutral-200 px-5 text-[13px] font-medium text-neutral-800 transition-colors hover:bg-neutral-50 dark:border-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-900"
              >
                Browse components
              </Link>
            </div>
          </div>

          {/* ── Specimen grid ────────────────────────────────────────── */}
          <div className="flex w-full max-w-md flex-col gap-3 rounded-xl border border-neutral-200 bg-neutral-50/40 p-4 dark:border-neutral-800 dark:bg-neutral-900/30 lg:max-w-sm">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-neutral-500">
              Specimen
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="primary">Publish</Button>
              <Button variant="secondary">Preview</Button>
              <Button variant="ghost">Discard</Button>
            </div>
            <Input placeholder="Declare intent…" />
            <p className="text-[11px] text-neutral-500">
              Springs, focus rings, aria-live announcements are built in, not bolted on.
            </p>
          </div>
        </div>

        {/* ── Distribution line ──────────────────────────────────────── */}
        <dl className="mt-16 flex flex-col gap-6 border-t border-neutral-200 pt-8 text-[12px] dark:border-neutral-800 md:flex-row md:items-center md:justify-between">
          <div>
            <dt className="font-medium text-neutral-700 dark:text-neutral-300">Distribution</dt>
            <dd className="mt-0.5 text-neutral-500 dark:text-neutral-400">shadcn registry + copyable source</dd>
          </div>
          <div>
            <dt className="font-medium text-neutral-700 dark:text-neutral-300">Primitives</dt>
            <dd className="mt-0.5 text-neutral-500 dark:text-neutral-400">Base UI, motion springs</dd>
          </div>
          <div>
            <dt className="font-medium text-neutral-700 dark:text-neutral-300">Type</dt>
            <dd className="mt-0.5 text-neutral-500 dark:text-neutral-400">Inter · Newsreader · Geist Serif</dd>
          </div>
        </dl>
      </section>
    </main>
  );
}
