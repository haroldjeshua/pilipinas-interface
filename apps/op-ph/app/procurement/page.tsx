import type { Metadata } from "next";

export const metadata: Metadata = { title: "Procurement" };

const BASE = "https://op-proper.gov.ph";

/*
 * The OP Proper procurement shelf, consolidated from its real nav
 * (crawled 2026-12-20 — see docs/systems/op-ph/SITE-MAP.md). Notices
 * themselves live on op-proper.gov.ph; this page is the map, not a copy.
 */
const GROUPS = [
  {
    title: "Bid documents",
    items: [
      { label: "Invitation to Bid", href: "/op-proper/" },
      { label: "Bid Bulletin", href: "/bid-bulletin-2/" },
      { label: "Notice of Eligibility", href: "/notice-of-eligibility/" },
      { label: "Certification / Request for Expression of Interest", href: "/certification-2/" },
      { label: "Request for Quotation (RFQ)", href: "/request-for-quotation/" },
    ],
  },
  {
    title: "Awards and contracts",
    items: [
      { label: "Notice of Award (NOA)", href: "/notice-of-awards/" },
      { label: "Notice to Proceed (NTP) and Contract", href: "/notice-to-proceed-ntp/" },
      { label: "Notice for Negotiated Procurement (NNP)", href: "/notice-of-negotiated-procurement-nnp/" },
      { label: "Award Notice Abstract, PO and BAC Resolution", href: "/award-notice-abstract/" },
      { label: "Results of Bid Evaluation", href: "/results-of-bid-evaluation/" },
    ],
  },
  {
    title: "Changes and corrections",
    items: [
      { label: "Notice of Postponement", href: "/notice-of-postponement/" },
      { label: "Notice of Renewal (NOR)", href: "/notice-of-renewal-nor/" },
      { label: "Request for the Posting of Erratum", href: "/request-for-the-posting-of-erratum/" },
    ],
  },
  {
    title: "Disposal",
    items: [
      { label: "Invitation to Bid – Disposal", href: "/invitation-bid-disposal/" },
      { label: "Bid Bulletin – Disposal", href: "/bid-bulletin-disposal/" },
    ],
  },
] as const;

export default function ProcurementPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-14 sm:px-10">
      <p data-op-mono className="text-[11px] uppercase tracking-[0.14em] text-[var(--op-graphite)]">
        Procurement · Notices live on op-proper.gov.ph
      </p>
      <h1 data-op-display className="mt-4 text-4xl leading-tight">
        Every notice, <em>in its stage.</em>
      </h1>
      <p data-op-reading className="mt-4 text-[var(--op-graphite)]">
        The OP Proper site publishes procurement as a stream of notices. This page consolidates
        its seventeen notice categories into their lifecycle stages — each row links to the
        live list on the official site.
      </p>

      <div className="mt-12 flex flex-col gap-12">
        {GROUPS.map((group) => (
          <section key={group.title} aria-label={group.title}>
            <h2 className="text-lg font-medium">{group.title}</h2>
            <ul className="m-0 mt-4 flex list-none flex-col p-0">
              {group.items.map((item) => (
                <li key={item.href} className="border-t border-[var(--op-line)] last:border-b">
                  <a
                    href={`${BASE}${item.href}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-baseline justify-between gap-4 py-3.5 text-sm outline-none hover:underline hover:underline-offset-4 focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                  >
                    <span>{item.label}</span>
                    <span data-op-mono className="text-[11px] text-[var(--op-graphite)]">
                      op-proper.gov.ph{item.href.replace(/\/$/, "")}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className="mt-12 text-sm text-[var(--op-graphite)]">
        Consolidated from the live OP Proper navigation, 20 December 2026. Duplicate routes on
        the source site (e.g. two RFQ and two NTP listings) are merged here to the canonical
        category.
      </p>
    </main>
  );
}
