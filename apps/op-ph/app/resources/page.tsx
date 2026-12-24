import type { Metadata } from "next";
import { CHARTER_URL, FOI_URL } from "@/lib/documents";

export const metadata: Metadata = { title: "Resources" };

const BASE = "https://op-proper.gov.ph";

type ResourceItem = {
  title: string;
  format: string;
  href: string;
};

const GROUPS: readonly {
  title: string;
  note: string;
  items: readonly ResourceItem[];
}[] = [
  {
    title: "Freedom of Information",
    note: "The published FOI documents. The portal accepts requests.",
    items: [
      {
        title: "People’s FOI Manual",
        format: "PDF",
        href: `${BASE}/wp-content/uploads/2021/01/Peoples-FOI-Manual-v1.pdf`,
      },
      {
        title: "Annex A. Standard FOI Request Form",
        format: "PDF",
        href: `${BASE}/wp-content/uploads/2016/11/Standard-FOI-Request-Form.pdf`,
      },
      {
        title: "Annex B. List of Exceptions to FOI",
        format: "PDF",
        href: `${BASE}/wp-content/uploads/2021/01/Peoples-FOI-Manual-Annex-B.pdf`,
      },
      {
        title: "Annex C. Documents that may be requested",
        format: "PDF",
        href: `${BASE}/wp-content/uploads/2021/01/Peoples-FOI-Manual-Annex-C.pdf`,
      },
      {
        title: "Annex D. FOI Request Flow Chart",
        format: "PDF",
        href: `${BASE}/wp-content/uploads/2021/01/Peoples-FOI-Manual-Annex-D.pdf`,
      },
      {
        title: "FOI procedure, one page (English)",
        format: "JPEG",
        href: `${BASE}/wp-content/uploads/2026/07/One-Page-FOI-Manual-English-version.jpg`,
      },
      {
        title: "FOI procedure, one page (Filipino)",
        format: "JPEG",
        href: `${BASE}/wp-content/uploads/2026/07/One-Page-FOI-Manual-Tagalog-version-1.jpg`,
      },
      {
        title: "Memorandum Circular No. 15, s. 2023",
        format: "PDF",
        href: `${BASE}/wp-content/uploads/2026/10/Memorandum-Circular-No.-15-s-2023.pdf`,
      },
      {
        title: "Exceptions to Right of Access to Information",
        format: "PDF",
        href: `${BASE}/wp-content/uploads/2016/11/Exceptions-to-Right-of-Access-to-Information.pdf`,
      },
      {
        title: "Schedule of Fees",
        format: "PDF",
        href: `${BASE}/wp-content/uploads/2016/11/Schedule-of-Fees-FOI-Manual-Section-13.2.pdf`,
      },
    ],
  },
  {
    title: "Forms",
    note: "Published forms and portals for transactions with the Office.",
    items: [
      {
        title: "Civil Service Form No. 6 (Revised 2020). Application for Leave",
        format: "HTML",
        href: `${BASE}/civil-service-form-no-6-revised-2020/`,
      },
      { title: "Online Forms", format: "HTML", href: `${BASE}/online-forms/` },
      {
        title: "Request for Documents",
        format: "HTML",
        href: `${BASE}/request-for-documents/`,
      },
    ],
  },
  {
    title: "Transparency",
    note: "Published transparency material and the Citizen’s Charter.",
    items: [
      {
        title: "Transparency Documents",
        format: "HTML",
        href: `${BASE}/transparency-seal-2/`,
      },
      { title: "Citizen’s Charter", format: "PDF", href: CHARTER_URL },
    ],
  },
] as const;

export default function ResourcesPage() {
  return (
    <main className="mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-10 lg:px-20 lg:py-16">
      <div className="flex flex-col gap-5 border-b border-[var(--op-line)] pb-8">
        <p
          data-op-mono
          className="text-[10px] tracking-[0.1em] text-[var(--op-oxide)]"
        >
          RESOURCES
        </p>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h1 data-op-display className="op-display-page">
            Services and documents.
          </h1>
          <p className="max-w-md font-serif text-lg leading-7 text-[var(--op-graphite)]">
            Forms and published documents of the Office.
          </p>
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-12">
        {GROUPS.map((group) => (
          <section key={group.title} aria-labelledby={`resources-${group.title}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[var(--op-ink)] pb-2">
              <h2
                id={`resources-${group.title}`}
                data-op-display
                className="text-2xl leading-tight"
              >
                {group.title}
              </h2>
              <p className="font-serif text-base text-[var(--op-graphite)]">
                {group.note}
              </p>
            </div>
            <ul className="m-0 mt-4 flex list-none flex-col overflow-hidden rounded-xl border border-[var(--op-line)] bg-[var(--op-paper)] p-0">
              {group.items.map((item) => (
                <li key={item.href} className="border-b border-[var(--op-line)] last:border-b-0">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col gap-1 px-5 py-3.5 outline-none transition-colors duration-150 hover:bg-[var(--op-archive)] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:px-6"
                  >
                    <span className="font-serif text-lg leading-snug">
                      {item.title}
                    </span>
                    <span className="flex shrink-0 items-baseline gap-3">
                      <span
                        data-op-mono
                        className="text-[9px] tracking-[0.06em] text-[var(--op-graphite)]"
                      >
                        {item.format} · OP-PROPER.GOV.PH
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

      <p className="mt-10 max-w-2xl font-serif text-base leading-6 text-[var(--op-graphite)]">
        File a request through the{" "}
        <a
          href={FOI_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
        >
          FOI portal
        </a>
        .
      </p>
    </main>
  );
}
