import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MC_141, MC_LIST_URL } from "@/lib/documents";

export const metadata: Metadata = {
  title: "Memorandum Circular No. 141, s. 2026",
};

const FIELDS = [
  ["Type", "Memorandum Circular"],
  ["Number", "141"],
  ["Series", "2026"],
  ["Signed", "23 November 2026"],
  ["Office", "Office of the President"],
  ["Source", "Official Gazette"],
  ["Format", "HTML entry · PDF"],
] as const;

export default function Mc141DocumentPage() {
  return (
    <main className="mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-10 lg:px-20 lg:py-16">
      <div className="flex flex-col gap-12 lg:flex-row lg:gap-20">
        <article className="flex max-w-[760px] flex-1 flex-col gap-5">
          <div className="h-[3px] w-10 bg-[var(--op-oxide)]" aria-hidden />
          <p
            data-op-mono
            className="text-[10px] tracking-[0.06em] text-[var(--op-graphite)]"
          >
            MEMORANDUM CIRCULAR · NO. 141 · SERIES OF 2026 · SIGNED 23 NOVEMBER 2026
          </p>
          <h1 data-op-display className="op-display-page">
            Directing agencies to comply with RA 12009{" "}
            <em>on common-use procurement.</em>
          </h1>
          <p data-op-mono className="text-[10px] tracking-[0.06em]">
            OFFICE OF THE PRESIDENT
          </p>

          <div className="mt-2 flex flex-col gap-2 border-t border-[var(--op-line)] pt-5">
            <p
              data-op-mono
              className="text-[9px] tracking-[0.08em] text-[var(--op-oxide)]"
            >
              SUMMARY, NOT OFFICIAL TEXT
            </p>
            <p data-op-reading className="text-[var(--op-ink)]">
              {MC_141.summary}
            </p>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-3">
            <Button asChild variant="primary" size="compact">
              <Link href={MC_141.sourceUrl} target="_blank" rel="noopener noreferrer">
                Gazette entry
              </Link>
            </Button>
            {MC_141.pdfUrl ? (
              <Button asChild variant="outline" size="compact">
                <Link href={MC_141.pdfUrl} target="_blank" rel="noopener noreferrer">
                  Original PDF
                </Link>
              </Button>
            ) : null}
            <Button asChild variant="outline" size="compact">
              <Link href={MC_LIST_URL} target="_blank" rel="noopener noreferrer">
                All circulars
              </Link>
            </Button>
          </div>

          <Link
            href="/issuances"
            className="mt-2 w-fit text-sm underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            ← Back to the register
          </Link>
        </article>

        <aside className="flex flex-col gap-7 border-t border-[var(--op-line)] pt-6 lg:w-72 lg:shrink-0 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <div className="flex flex-col gap-3">
            <p
              data-op-mono
              className="text-[10px] tracking-[0.08em] text-[var(--op-oxide)]"
            >
              PROVENANCE
            </p>
            <dl className="m-0 flex flex-col">
              {FIELDS.map(([key, value]) => (
                <div
                  key={key}
                  className="flex justify-between gap-4 border-b border-[var(--op-line)] py-2"
                >
                  <dt data-op-mono className="text-[10px] text-[var(--op-graphite)]">
                    {key}
                  </dt>
                  <dd data-op-mono className="m-0 text-right text-[10px]">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col gap-2">
            <p
              data-op-mono
              className="text-[10px] tracking-[0.08em] text-[var(--op-oxide)]"
            >
              RELATED
            </p>
            <Link
              href="/issuances"
              className="w-fit text-sm underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            >
              Issuances register
            </Link>
            <Link
              href={MC_LIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit text-sm underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            >
              All memorandum circulars
            </Link>
            <Link
              href="https://www.officialgazette.gov.ph/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit text-sm underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            >
              Official Gazette
            </Link>
          </div>

          <p className="font-serif text-sm leading-6 text-[var(--op-graphite)]">
            Independent summary. The official text and its PDF live on the Official
            Gazette.
          </p>
        </aside>
      </div>
    </main>
  );
}
