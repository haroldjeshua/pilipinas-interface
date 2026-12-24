import type { Metadata } from "next";
import { ProvenanceNote } from "@/components/ui/provenance-note";
import {
  CHARTER_URL,
  DIRECTORY_URL,
  HISTORY_URL,
  MANDATE_URL,
} from "@/lib/documents";

export const metadata: Metadata = {
  title: "Mandate and functions, in plain order",
};

function External({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-fit text-sm underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
    >
      {children}
    </a>
  );
}

export default function MandateArticlePage() {
  return (
    <main className="mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-10 lg:px-20 lg:py-16">
      <div className="flex flex-col gap-12 lg:flex-row lg:gap-20">
        <article className="flex max-w-[760px] flex-1 flex-col gap-6">
          <p
            data-op-mono
            className="text-[10px] tracking-[0.1em] text-[var(--op-oxide)]"
          >
            INSTITUTIONAL INFORMATION
          </p>
          <h1 data-op-display className="op-display-page">
            Mandate and functions, <em>in plain order.</em>
          </h1>
          <p data-op-reading className="text-[var(--op-graphite)]">
            Management, research, legislative, project and administrative support,
            set out in plain order.
          </p>

          <div data-op-reading className="mt-2 flex flex-col gap-4">
            <p>
              The office responds to the specific needs of the President. Its
              functions include management support, research, legislative
              assistance, special projects, and internal administration.
            </p>
            <p>
              This exploration treats the office as an institution to be
              understood. It also publishes current communication and keeps
              official documents findable. Those jobs need separate places.
            </p>
            <ProvenanceNote kind="illustration" sourceLabel="op-proper.gov.ph" sourceHref={MANDATE_URL}>
              The source stays on the page.
            </ProvenanceNote>
          </div>
        </article>

        <aside className="flex flex-col gap-7 border-t border-[var(--op-line)] pt-6 lg:w-72 lg:shrink-0 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <div className="flex flex-col gap-4">
            <p
              data-op-mono
              className="text-[10px] tracking-[0.08em] text-[var(--op-oxide)]"
            >
              SOURCE
            </p>
            <p data-op-mono className="text-[10px] text-[var(--op-graphite)]">
              About 1 minute read
            </p>
            <External href={MANDATE_URL}>Mandate and functions on op-proper.gov.ph</External>
          </div>
          <nav aria-label="Related institutional material" className="flex flex-col gap-3">
            <p
              data-op-mono
              className="text-[10px] tracking-[0.08em] text-[var(--op-oxide)]"
            >
              RELATED
            </p>
            <External href={HISTORY_URL}>History</External>
            <External href={DIRECTORY_URL}>Organizational directory</External>
            <External href={CHARTER_URL}>Citizen’s Charter</External>
          </nav>
        </aside>
      </div>
    </main>
  );
}
