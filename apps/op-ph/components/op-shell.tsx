import Link from "next/link";
import type { ReactNode } from "react";

const NAV = [
  { href: "/institution", label: "The office" },
  { href: "/announcements", label: "Announcements" },
  { href: "/issuances", label: "Issuances" },
  { href: "/procurement", label: "Procurement" },
] as const;

export function OpShell({ children }: { children: ReactNode }) {
  return (
    <div className="op-ph-type flex min-h-svh flex-col bg-[var(--op-archive)] text-[var(--op-ink)]">
      <header className="border-b border-[var(--op-line)]">
        <div className="mx-auto flex w-full max-w-5xl items-baseline justify-between px-6 py-4 sm:px-10">
          <Link href="/" className="text-base font-medium tracking-tight outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]">
            OP <em>PH</em>
          </Link>
          <nav aria-label="OP PH sections" className="flex items-baseline gap-5">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-[var(--op-graphite)] outline-none hover:text-[var(--op-ink)] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <div className="flex-1">{children}</div>
      <footer className="border-t border-[var(--op-line)]">
        <p
          data-op-mono
          className="mx-auto w-full max-w-5xl px-6 py-5 text-[11px] leading-5 text-[var(--op-graphite)] sm:px-10"
        >
          Independent design exploration by Pilipinas Interface. Not commissioned by, affiliated
          with, endorsed by, or an official redesign of the Office of the President.
        </p>
      </footer>
    </div>
  );
}
