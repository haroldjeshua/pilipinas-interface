import type { Metadata } from "next";
import Link from "next/link";
import { ANNOUNCEMENTS } from "@/lib/documents";

export const metadata: Metadata = { title: "Announcements" };

export default function AnnouncementsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-14 sm:px-10">
      <p data-op-mono className="text-[11px] uppercase tracking-[0.14em] text-[var(--op-graphite)]">
        Announcements · Current communication
      </p>
      <h1 data-op-display className="mt-4 text-4xl leading-tight">
        Current communication, <em>kept with its source.</em>
      </h1>

      <ul className="m-0 mt-12 flex list-none flex-col p-0">
        {ANNOUNCEMENTS.map((item) => (
          <li key={item.href} className="border-t border-[var(--op-line)] py-7 last:border-b">
            <p data-op-mono className="m-0 text-[11px] tracking-[0.08em] text-[var(--op-oxide)]">
              {item.type}
            </p>
            <h2 className="mt-3 max-w-[34ch]">
              <Link
                href={item.href}
                className="text-2xl leading-snug font-medium outline-none hover:underline hover:underline-offset-4 focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                {item.title}
              </Link>
            </h2>
            <p className="mt-3 text-sm text-[var(--op-graphite)]">{item.date}</p>
            <p className="mt-1 text-sm text-[var(--op-graphite)]">{item.note}</p>
          </li>
        ))}
      </ul>

      <p className="mt-10 text-sm text-[var(--op-graphite)]">
        Sample records from the OP PH study. Official issuances live on the{" "}
        <a
          href="https://www.officialgazette.gov.ph/section/laws/executive-issuances/memorandum-circulars/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
        >
          Official Gazette
        </a>
        .
      </p>

      <section aria-label="Latest procurement notices" className="mt-16">
        <h2 className="text-lg font-medium">Latest procurement notices</h2>
        <p className="mt-2 text-sm text-[var(--op-graphite)]">
          As published on op-proper.gov.ph, December 2026 crawl. Full shelf:{" "}
          <Link
            href="/procurement"
            className="underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            Procurement
          </Link>
          .
        </p>
        <ul className="m-0 mt-6 flex list-none flex-col p-0">
          {[
            {
              kind: "Notice to Proceed · PR No. 26-04-0836",
              title: "Supply and delivery of 300 laptop computers for the Office of the President",
              href: "https://op-proper.gov.ph/notice-to-proceed-ntp/",
            },
            {
              kind: "Bid Bulletin · PR No. 26-11-2662",
              title: "Supply, delivery and installation of office furniture and workstations, Mabini Hall",
              href: "https://op-proper.gov.ph/bid-bulletin-2/",
            },
            {
              kind: "Notice of Award · PR No. 2026-12-1046",
              title: "Additional 2 Gbps dedicated internet service for enterprise connection",
              href: "https://op-proper.gov.ph/notice-of-awards-noa/",
            },
          ].map((item) => (
            <li key={item.kind} className="border-t border-[var(--op-line)] py-5 last:border-b">
              <p data-op-mono className="m-0 text-[11px] tracking-[0.08em] text-[var(--op-oxide)]">
                {item.kind}
              </p>
              <p className="mt-2 max-w-[52ch]">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium outline-none hover:underline hover:underline-offset-4 focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                >
                  {item.title}
                </a>
              </p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
