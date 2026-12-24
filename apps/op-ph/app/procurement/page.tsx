import type { Metadata } from "next";

export const metadata: Metadata = { title: "Procurement" };

const BASE = "https://op-proper.gov.ph";

/*
 * The OP Proper procurement shelf, consolidated from its real nav
 * (crawled 2026-12-20 - see docs/systems/op-ph/SITE-MAP.md). Notices
 * themselves live on op-proper.gov.ph; this page is the map, not a copy.
 */
const GROUPS = [
  {
    slug: "bid-documents",
    title: "Bid documents",
    items: [
      { label: "Invitation to Bid", href: "/op-proper/" },
      { label: "Bid Bulletin", href: "/bid-bulletin-2/" },
      { label: "Notice of Eligibility", href: "/notice-of-eligibility/" },
      {
        label: "Certification / Request for Expression of Interest",
        href: "/certification-2/",
      },
      { label: "Request for Quotation (RFQ)", href: "/request-for-quotation/" },
    ],
  },
  {
    slug: "awards",
    title: "Awards and contracts",
    items: [
      { label: "Notice of Award (NOA)", href: "/notice-of-awards/" },
      {
        label: "Notice to Proceed (NTP) and Contract",
        href: "/notice-to-proceed-ntp/",
      },
      {
        label: "Notice for Negotiated Procurement (NNP)",
        href: "/notice-of-negotiated-procurement-nnp/",
      },
      {
        label: "Award Notice Abstract, PO and BAC Resolution",
        href: "/award-notice-abstract/",
      },
      { label: "Results of Bid Evaluation", href: "/results-of-bid-evaluation/" },
    ],
  },
  {
    slug: "changes",
    title: "Changes and corrections",
    items: [
      { label: "Notice of Postponement", href: "/notice-of-postponement/" },
      { label: "Notice of Renewal (NOR)", href: "/notice-of-renewal-nor/" },
      {
        label: "Request for the Posting of Erratum",
        href: "/request-for-the-posting-of-erratum/",
      },
    ],
  },
  {
    slug: "disposal",
    title: "Disposal",
    items: [
      { label: "Invitation to Bid - Disposal", href: "/invitation-bid-disposal/" },
      { label: "Bid Bulletin - Disposal", href: "/bid-bulletin-disposal/" },
    ],
  },
] as const;

export default function ProcurementPage() {
  return (
    <main className="mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-10 lg:px-20 lg:py-16">
      <div className="flex flex-col gap-5 border-b border-[var(--op-line)] pb-8">
        <p
          data-op-mono
          className="text-[10px] tracking-[0.1em] text-[var(--op-oxide)]"
        >
          PROCUREMENT · NOTICES LIVE ON OP-PROPER.GOV.PH
        </p>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h1 data-op-display className="op-display-page">
            Every notice, <em>in its stage.</em>
          </h1>
          <p className="max-w-md font-serif text-lg leading-7 text-[var(--op-graphite)]">
            Notices are grouped by stage. Select a category to open the live
            list on the official site.
          </p>
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-12">
        {GROUPS.map((group) => (
          <section key={group.slug} aria-labelledby={`group-${group.slug}`}>
            <div className="flex items-baseline justify-between gap-4 border-b border-[var(--op-ink)] pb-2">
              <h2
                id={`group-${group.slug}`}
                data-op-display
                className="text-2xl leading-tight"
              >
                {group.title}
              </h2>
              <p
                data-op-mono
                className="shrink-0 text-[9px] tracking-[0.06em] text-[var(--op-graphite)]"
              >
                {group.items.length} CATEGORIES
              </p>
            </div>
            <ul className="m-0 mt-4 flex list-none flex-col overflow-hidden rounded-xl border border-[var(--op-line)] bg-[var(--op-paper)] p-0">
              {group.items.map((item) => (
                <li key={item.href} className="border-b border-[var(--op-line)] last:border-b-0">
                  <a
                    href={`${BASE}${item.href}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col gap-1 px-5 py-3.5 text-sm outline-none transition-colors duration-150 hover:bg-[var(--op-archive)] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:px-6"
                  >
                    <span>{item.label}</span>
                    <span className="flex shrink-0 items-baseline gap-3">
                      <span
                        data-op-mono
                        className="text-[9px] text-[var(--op-graphite)]"
                      >
                        op-proper.gov.ph{item.href.replace(/\/$/, "")}
                      </span>
                      <span
                        aria-hidden
                        className="text-[var(--op-graphite)] transition-transform duration-200 group-hover:translate-x-0.5"
                      >
                        →
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className="mt-12 max-w-2xl font-serif text-base leading-6 text-[var(--op-graphite)]">
        Consolidated from the live OP Proper navigation, 20 December 2026. Duplicate
        routes on the source site (for example two RFQ and two NTP listings) are merged
        here to the canonical category.
      </p>
    </main>
  );
}
