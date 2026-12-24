import Link from "next/link";
import type { ReactNode } from "react";
import { MobileMenu } from "@/components/mobile-menu";
import {
  CHARTER_URL,
  CHART_URL,
  DIRECTORY_URL,
  FOI_URL,
  GAZETTE_URL,
  HISTORY_URL,
  OP_HOME,
  ORGANIZATION_URL,
  PRIVACY_URL,
  VISION_URL,
} from "@/lib/documents";

const NAV = [
  { href: "/institution", label: "The office" },
  { href: "/announcements", label: "Announcements" },
  { href: "/issuances", label: "Issuances" },
  { href: "/procurement", label: "Procurement" },
] as const;

const FOOTER_GROUPS: readonly {
  title: string;
  links: readonly { label: string; href: string; external?: boolean }[];
}[] = [
  {
    title: "The office",
    links: [
      { label: "History", href: HISTORY_URL, external: true },
      { label: "Mandate", href: "/announcements/mandate-and-functions" },
      { label: "Vision", href: VISION_URL, external: true },
      { label: "Organization", href: ORGANIZATION_URL, external: true },
      { label: "Directory", href: DIRECTORY_URL, external: true },
    ],
  },
  {
    title: "Documents",
    links: [
      { label: "Issuances", href: "/issuances" },
      { label: "Procurement", href: "/procurement" },
      { label: "FOI", href: FOI_URL, external: true },
      { label: "Citizen’s Charter", href: CHARTER_URL, external: true },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Announcements", href: "/announcements" },
      { label: "Resources", href: "/resources" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
      { label: "Accessibility", href: "/accessibility" },
      { label: "Privacy", href: PRIVACY_URL, external: true },
    ],
  },
  {
    title: "Sources",
    links: [
      { label: "OP Proper", href: OP_HOME, external: true },
      { label: "Official Gazette", href: GAZETTE_URL, external: true },
      { label: "FOI portal", href: FOI_URL, external: true },
      { label: "Organizational chart", href: CHART_URL, external: true },
    ],
  },
];

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-foreground underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:outline-none"
    >
      {children}
    </a>
  );
}

export function OpShell({ children }: { children: ReactNode }) {
  return (
    <div className="op-ph-type flex min-h-svh flex-col bg-[var(--op-paper)] text-[var(--op-ink)]">
      <div className="flex items-center justify-center gap-2 border-b border-[var(--op-line)] px-6 py-2.5 text-center">
        <span aria-hidden className="size-1.5 rounded-full bg-[var(--op-oxide)]" />
        <p data-op-mono className="text-[11px] tracking-[0.05em] text-[var(--op-graphite)]">
          Independent design exploration. Not an official government site.
        </p>
      </div>

      <header className="border-b border-[var(--op-line)]">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-8 px-6 py-4 sm:px-10 lg:px-20">
          <Link
            href="/"
            className="flex items-center gap-3 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            <span
              data-op-mono
              className="flex size-8 items-center justify-center border border-[var(--op-ink)] text-[10px] tracking-[0.06em]"
            >
              OP
            </span>
            <span className="text-[15px] font-medium tracking-[-0.01em]">
              Office of the President
            </span>
          </Link>

          <nav aria-label="OP PH sections" className="hidden items-center gap-7 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[13px] text-[var(--op-graphite)] outline-none transition-colors duration-150 hover:text-[var(--op-ink)] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-5 sm:flex">
            <Link
              href="/search"
              className="text-[13px] text-[var(--op-graphite)] outline-none transition-colors duration-150 hover:text-[var(--op-ink)] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            >
              Search
            </Link>
            <Link
              href="/issuances"
              className="flex items-center gap-2 rounded-full bg-[var(--op-ink)] px-4 py-2 text-xs font-medium text-[var(--op-paper)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            >
              Issuances <span aria-hidden>→</span>
            </Link>
          </div>

          <MobileMenu
            items={[...NAV, { href: "/search", label: "Search" }, { href: "/resources", label: "Services" }]}
          />
        </div>
      </header>

      <div className="flex-1">{children}</div>

      <footer className="border-t border-[var(--op-line)]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-6 py-12 sm:px-10 lg:px-20">
          <div className="flex flex-wrap justify-between gap-10">
            <div className="flex w-full max-w-80 flex-col gap-3">
              <div className="flex items-center gap-3">
                <span
                  data-op-mono
                  className="flex size-8 items-center justify-center border border-[var(--op-ink)] text-[10px] tracking-[0.06em]"
                >
                  OP
                </span>
                <span className="text-[15px] font-medium">Office of the President</span>
              </div>
              <p data-op-reading className="text-[var(--op-graphite)]">
                An independent exploration of the Office of the President and the
                documents it publishes.
              </p>
            </div>
            <div className="flex flex-wrap gap-x-14 gap-y-8">
              {FOOTER_GROUPS.map((group) => (
                <div key={group.title} className="flex min-w-32 flex-col gap-2">
                  <p
                    data-op-mono
                    className="text-[10px] tracking-[0.08em] text-[var(--op-oxide)]"
                  >
                    {group.title.toUpperCase()}
                  </p>
                  {group.links.map((link) =>
                    link.external ? (
                      <ExternalLink key={link.label} href={link.href}>
                        <span className="text-xs">{link.label}</span>
                      </ExternalLink>
                    ) : (
                      <Link
                        key={link.label}
                        href={link.href}
                        className="text-xs text-[var(--op-ink)] underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                      >
                        {link.label}
                      </Link>
                    ),
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-[var(--op-line)] pt-4">
            <p data-op-mono className="text-[10px] tracking-[0.04em] text-[var(--op-graphite)]">
              © 2026 Pilipinas Interface · Independent exploration
            </p>
            <p data-op-mono className="text-[10px] tracking-[0.04em] text-[var(--op-graphite)]">
              Malacañang photograph: Patrick Roque,{" "}
              <a
                href="https://creativecommons.org/licenses/by-sa/4.0/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2"
              >
                CC BY-SA 4.0
              </a>
            </p>
            <p data-op-mono className="text-[10px] tracking-[0.04em] text-[var(--op-graphite)]">
              Not affiliated with the Office of the President.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
