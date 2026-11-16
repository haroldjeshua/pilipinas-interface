import Link from "next/link";
import { SiteSearch } from "@/components/site-search";

export function LogoMark() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="size-5">
      <rect x="1" y="1" width="30" height="30" rx="8" fill="currentColor" />
      <path d="M11 21V9h7a5 5 0 0 1 0 10h-7" stroke="#fafafa" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SiteHeader({ action }: { action?: React.ReactNode }) {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/70 bg-[var(--surface-1)]/80 backdrop-blur-md dark:border-neutral-800 dark:bg-[var(--surface-1)]/80">
      <div className="mx-auto flex h-12 max-w-5xl items-center justify-between px-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm font-semibold tracking-tight text-neutral-900 dark:text-neutral-100"
        >
          <LogoMark />
          Pilipinas Interface
        </Link>
        <nav aria-label="Site" className="flex items-center gap-5 text-[13px] text-neutral-600 dark:text-neutral-400">
          <Link href="/docs/get-started" className="transition-colors hover:text-neutral-900 dark:hover:text-neutral-100">
            Get Started
          </Link>
          <Link href="/docs/components/button" className="transition-colors hover:text-neutral-900 dark:hover:text-neutral-100">
            Components
          </Link>
          <SiteSearch />
          <a
            href="https://github.com/haroldjeshua/pilipinas-interface"
            className="transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
            rel="noreferrer"
          >
            GitHub
          </a>
          {action}
        </nav>
      </div>
    </header>
  );
}
