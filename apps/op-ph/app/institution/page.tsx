import type { Metadata } from "next";
import {
  CHARTER_URL,
  DIRECTORY_URL,
  HISTORY_URL,
  MANDATE_URL,
} from "@/lib/documents";

export const metadata: Metadata = { title: "The office" };

/* The full "About OP" shelf from the real site's nav (crawled
   2026-12-20), condensed: our modelled mandate article first, the rest
   link to their live pages on op-proper.gov.ph. */
const INDEX = [
  { n: "01", label: "History", href: HISTORY_URL, external: true },
  { n: "02", label: "Mandate and Functions", href: "/announcements/mandate-and-functions", external: false },
  { n: "03", label: "Vision, Mission and Core Values", href: "https://op-proper.gov.ph/vision-mission/", external: true },
  { n: "04", label: "Organization", href: "https://op-proper.gov.ph/organizational-profile/", external: true },
  { n: "05", label: "Organizational Chart", href: "https://op-proper.gov.ph/organizational-chart/", external: true },
  { n: "06", label: "Organizational directory", href: DIRECTORY_URL, external: true },
  { n: "07", label: "Citizens Charter", href: CHARTER_URL, external: true },
] as const;

export default function InstitutionPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-14 sm:px-10">
      <p data-op-mono className="text-[11px] uppercase tracking-[0.14em] text-[var(--op-graphite)]">
        The office · Institution
      </p>
      <h1 data-op-display className="mt-4 text-4xl leading-tight">
        The office, <em>in plain order.</em>
      </h1>
      <div data-op-reading className="mt-8 flex flex-col gap-4">
        <p>
          The Office supports the President through management, research, legislative, project
          and administrative functions. Its public site carries that formal mandate alongside
          holidays, procurement notices and links outward to separate sources for news and
          issuances.
        </p>
        <p>
          This exploration treats the office as an institution to be understood, a publisher of
          current communication, and a gateway to official documents. Those three jobs get
          distinct places instead of competing in one feed.
        </p>
        <p className="text-[var(--op-graphite)]">
          Illustration, not official text. The sources stay on the page.
        </p>
      </div>

      <nav aria-label="Institutional material" className="mt-14">
        <ol className="m-0 flex list-none flex-col p-0 sm:grid sm:grid-cols-3 sm:gap-8">
          {INDEX.map((row) => (
            <li key={row.n} className="border-t border-[var(--op-line)] py-5 sm:border-t-0 sm:py-0">
              <p data-op-mono className="m-0 text-[11px] text-[var(--op-oxide)]">
                {row.n}
              </p>
              <p className="mt-2">
                {row.external ? (
                  <a
                    href={row.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                  >
                    {row.label}
                  </a>
                ) : (
                  <a
                    href={row.href}
                    className="font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                  >
                    {row.label}
                  </a>
                )}
              </p>
            </li>
          ))}
        </ol>
      </nav>

      <p className="mt-12 text-sm text-[var(--op-graphite)]">
        Source:{" "}
        <a
          href={MANDATE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
        >
          Mandate and functions, op-proper.gov.ph
        </a>
      </p>
    </main>
  );
}
