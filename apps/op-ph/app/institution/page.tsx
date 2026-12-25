import type { Metadata } from "next";
import Link from "next/link";
import {
  CHARTER_URL,
  CHART_URL,
  DIRECTORY_URL,
  HISTORY_URL,
  ORGANIZATION_URL,
  PRIVACY_URL,
  VISION_URL,
} from "@/lib/documents";

export const metadata: Metadata = { title: "The office" };

const INDEX = [
  {
    n: "01",
    title: "History",
    note: "The creation of the Office, from the source.",
    href: HISTORY_URL,
    action: "Source",
    external: true,
  },
  {
    n: "02",
    title: "Mandate and functions",
    note: "What the Office does, in plain order.",
    href: "/announcements/mandate-and-functions",
    action: "Read",
    external: false,
  },
  {
    n: "03",
    title: "Vision, mission and core values",
    note: "The Office’s stated direction.",
    href: VISION_URL,
    action: "Source",
    external: true,
  },
  {
    n: "04",
    title: "Organization",
    note: "Offices and structure.",
    href: ORGANIZATION_URL,
    action: "Source",
    external: true,
  },
  {
    n: "05",
    title: "Organizational chart",
    note: "The structure as published.",
    href: CHART_URL,
    action: "Source",
    external: true,
  },
  {
    n: "06",
    title: "Officials directory",
    note: "Who holds key positions, as of its date.",
    href: DIRECTORY_URL,
    action: "Source",
    external: true,
  },
  {
    n: "07",
    title: "Citizen’s Charter",
    note: "Services and requirements.",
    href: CHARTER_URL,
    action: "PDF",
    external: true,
  },
  {
    n: "08",
    title: "Privacy policy",
    note: "How the Office handles data.",
    href: PRIVACY_URL,
    action: "Source",
    external: true,
  },
] as const;

export default function InstitutionPage() {
  return (
    <main className="mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-10 lg:px-20 lg:py-16">
      <div className="flex flex-col gap-10 lg:flex-row lg:gap-20">
        <div className="flex flex-col gap-5 lg:w-80 lg:shrink-0">
          <p data-op-mono className="text-[10px] tracking-[0.1em] text-[var(--op-oxide)]">
            THE OFFICE · INSTITUTION
          </p>
          <h1 data-op-display className="op-display-page">
            The office, <em>in plain order.</em>
          </h1>
          <p className="font-serif text-lg leading-7 text-[var(--op-graphite)]">
            Eight places to understand the institution.
          </p>
          <div className="flex flex-col gap-1 border-t border-[var(--op-ink)] pt-3">
            <p data-op-mono className="text-[9px] tracking-[0.08em] text-[var(--op-graphite)]">
              SOURCE
            </p>
            <p data-op-mono className="text-[10px]">
              op-proper.gov.ph · officialgazette.gov.ph
            </p>
          </div>
        </div>

        <nav aria-label="Institutional material" className="flex-1">
          <ol className="m-0 flex list-none flex-col overflow-hidden rounded-xl border border-[var(--op-line)] bg-[var(--op-paper)] p-0">
            {INDEX.map((row) => (
              <li
                key={row.n}
                className="group flex flex-col gap-2 border-b border-[var(--op-line)] px-5 py-5 transition-colors duration-150 last:border-b-0 hover:bg-[var(--op-archive)] sm:flex-row sm:items-baseline sm:gap-6 sm:px-6"
              >
                <p
                  data-op-mono
                  className="w-7 shrink-0 text-[10px] text-[var(--op-oxide)]"
                >
                  {row.n}
                </p>
                <p
                  data-op-display
                  className="text-2xl leading-tight sm:w-64 sm:shrink-0"
                >
                  {row.title}
                </p>
                <p className="flex-1 font-serif text-base leading-6 text-[var(--op-graphite)]">
                  {row.note}
                </p>
                {row.external ? (
                  <a
                    href={row.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-op-mono
                    className="w-fit text-[10px] underline underline-offset-[3px] outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                  >
                    {row.action} →
                  </a>
                ) : (
                  <Link
                    href={row.href}
                    data-op-mono
                    className="w-fit text-[10px] underline underline-offset-[3px] outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                  >
                    {row.action} →
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </main>
  );
}
