import type { Metadata } from "next";
import Link from "next/link";
import { PressLink } from "@/components/press-link";
import { ANNOUNCEMENTS, MC_LIST_URL } from "@/lib/documents";

export const metadata: Metadata = { title: "Announcements" };

const NOTICES = [
  {
    kind: "NOTICE TO PROCEED",
    meta: "PR No. 26-04-0836",
    title: "Supply and delivery of 300 laptop computers for the Office of the President",
    href: "https://op-proper.gov.ph/notice-to-proceed-ntp/",
  },
  {
    kind: "BID BULLETIN",
    meta: "PR No. 26-11-2662",
    title: "Supply, delivery and installation of office furniture and workstations, Mabini Hall",
    href: "https://op-proper.gov.ph/bid-bulletin-2/",
  },
  {
    kind: "NOTICE OF AWARD",
    meta: "PR No. 2026-12-1046",
    title: "Additional 2 Gbps dedicated internet service for enterprise connection",
    href: "https://op-proper.gov.ph/notice-of-awards-noa/",
  },
] as const;

export default function AnnouncementsPage() {
  return (
    <main className="mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-10 lg:px-20 lg:py-16">
      <div className="flex flex-col gap-5 border-b border-[var(--op-line)] pb-8">
        <p
          data-op-mono
          className="text-[10px] tracking-[0.1em] text-[var(--op-oxide)]"
        >
          ANNOUNCEMENTS
        </p>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h1 data-op-display className="op-display-page">
            Announcements.
          </h1>
          <p className="max-w-md font-serif text-lg leading-7 text-[var(--op-graphite)]">
            What the Office has published, newest first.
          </p>
        </div>
      </div>

      <ul className="m-0 mt-8 flex list-none flex-col overflow-hidden rounded-xl border border-[var(--op-line)] bg-[var(--op-paper)] p-0">
        {ANNOUNCEMENTS.map((item) => (
          <li key={item.href} className="border-b border-[var(--op-line)] last:border-b-0">
            <article className="group flex flex-col gap-5 px-5 py-6 transition-colors duration-150 hover:bg-[var(--op-archive)] sm:flex-row sm:gap-10 sm:px-6">
              <div className="flex w-full shrink-0 flex-col gap-1.5 sm:w-48">
                <p
                  data-op-mono
                  className="text-[10px] tracking-[0.06em] text-[var(--op-oxide)]"
                >
                  {item.kind.toUpperCase()}
                </p>
                <p data-op-mono className="text-[10px] text-[var(--op-graphite)]">
                  {item.date}
                </p>
              </div>
              <div className="flex max-w-[620px] flex-1 flex-col gap-2.5">
                <h2 data-op-display className="text-[26px] leading-tight">
                  <Link
                    href={item.href}
                    className="outline-none hover:underline hover:underline-offset-4 focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                  >
                    {item.title}
                  </Link>
                </h2>
                <p className="font-serif text-base leading-6 text-[var(--op-graphite)]">
                  {item.note}
                </p>
                <PressLink
                  href={item.href}
                  className="w-fit text-xs underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                >
                  Read →
                </PressLink>
              </div>
              <span
                aria-hidden
                className="hidden shrink-0 self-center text-[var(--op-graphite)] transition-transform duration-200 group-hover:translate-x-0.5 sm:block"
              >
                →
              </span>
            </article>
          </li>
        ))}
      </ul>

      <section aria-labelledby="latest-notices" className="mt-14">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[var(--op-ink)] pb-2">
          <h2 id="latest-notices" data-op-display className="text-2xl leading-tight">
            Latest procurement notices
          </h2>
          <Link
            href="/procurement"
            className="text-xs underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            All procurement →
          </Link>
        </div>
        <p className="mt-3 font-serif text-base text-[var(--op-graphite)]">
          As published on op-proper.gov.ph in the December 2026 crawl.
        </p>
        <ul className="m-0 mt-4 flex list-none flex-col p-0">
          {NOTICES.map((notice) => (
            <li key={notice.meta} className="border-b border-[var(--op-line)]">
              <a
                href={notice.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col gap-1.5 py-4 outline-none hover:underline hover:underline-offset-4 focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] sm:flex-row sm:items-baseline sm:gap-8"
              >
                <span className="flex w-full shrink-0 flex-col gap-1 sm:w-48">
                  <span
                    data-op-mono
                    className="block text-[10px] tracking-[0.06em] text-[var(--op-oxide)]"
                  >
                    {notice.kind}
                  </span>
                  <span
                    data-op-mono
                    className="block text-[10px] text-[var(--op-graphite)]"
                  >
                    {notice.meta}
                  </span>
                </span>
                <span className="font-serif text-lg leading-snug">{notice.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-10 max-w-2xl font-serif text-base leading-6 text-[var(--op-graphite)]">
        Official issuances live on the{" "}
        <a
          href={MC_LIST_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
        >
          Official Gazette
        </a>
        .
      </p>
    </main>
  );
}
