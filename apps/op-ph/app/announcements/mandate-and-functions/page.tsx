import type { Metadata } from "next";
import { CHARTER_URL, DIRECTORY_URL, HISTORY_URL, MANDATE_URL } from "@/lib/documents";

export const metadata: Metadata = { title: "Mandate and functions, in plain order" };

function External({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
    >
      {children}
    </a>
  );
}

export default function MandateArticlePage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-14 sm:px-10">
      <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_220px]">
        <article>
          <p data-op-mono className="text-[11px] uppercase tracking-[0.14em] text-[var(--op-graphite)]">
            Institutional information
          </p>
          <h1 data-op-display className="mt-4 text-4xl leading-tight">
            Mandate and functions, <em>in plain order.</em>
          </h1>
          <p data-op-reading className="mt-4 text-[var(--op-graphite)]">
            Management, research, legislative, project and administrative support, set out in
            plain order.
          </p>
          <div data-op-reading className="mt-8 flex flex-col gap-4">
            <p>
              The office responds to the specific needs of the President. Its functions include
              management support, research, legislative assistance, special projects, and
              internal administration.
            </p>
            <p>
              This exploration treats the office as an institution to be understood, a publisher
              of current communication, and a gateway to official documents — three jobs that
              deserve three distinct places instead of competing in one feed.
            </p>
            <p className="text-[var(--op-graphite)]">
              Illustration, not official text. The source stays on the page.
            </p>
          </div>
        </article>
        <aside className="border-t border-[var(--op-line)] pt-5 md:border-t-0 md:pt-1">
          <p data-op-mono className="m-0 text-[11px] text-[var(--op-graphite)]">
            Institutional information
          </p>
          <p data-op-mono className="mt-2 text-[11px]">
            1 minute read
          </p>
          <p className="mt-2 text-sm">
            <External href={MANDATE_URL}>Source</External>
          </p>
          <p data-op-mono className="mt-6 text-[11px] text-[var(--op-graphite)]">
            Related institutional material
          </p>
          <ul className="mt-2 flex list-none flex-col gap-1.5 p-0 text-sm">
            <li><External href={HISTORY_URL}>History</External></li>
            <li><External href={DIRECTORY_URL}>Organizational directory</External></li>
            <li><External href={CHARTER_URL}>Citizens Charter</External></li>
          </ul>
        </aside>
      </div>
    </main>
  );
}
