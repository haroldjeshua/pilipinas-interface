import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MC_141, MC_LIST_URL } from "@/lib/documents";

export const metadata: Metadata = {
  title: "Memorandum Circular No. 141, s. 2026 — Summary",
};

function ExternalButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Button variant="outline" size="compact" asChild>
      <Link href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </Link>
    </Button>
  );
}

export default function Mc141DocumentPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-14 sm:px-10">
      <div className="h-[3px] w-10 bg-[var(--op-oxide)]" aria-hidden />
      <p data-op-mono className="mt-6 text-[11px] tracking-[0.08em] text-[var(--op-graphite)]">
        {MC_141.type} · {MC_141.number} · Signed {MC_141.signedDate}
      </p>
      <h1 data-op-display className="mt-4 text-4xl leading-tight">
        Directing agencies to comply with RA 12009 <em>on common-use procurement.</em>
      </h1>
      <p data-op-mono className="mt-6 text-[11px] tracking-[0.08em] text-[var(--op-graphite)]">
        {MC_141.office}
      </p>
      <p data-op-reading className="mt-4 text-[var(--op-graphite)]">
        Summary, not official text. {MC_141.summary}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-2">
        <ExternalButton href={MC_141.sourceUrl}>Gazette entry</ExternalButton>
        {MC_141.pdfUrl ? <ExternalButton href={MC_141.pdfUrl}>View original PDF</ExternalButton> : null}
        <ExternalButton href={MC_LIST_URL}>All circulars</ExternalButton>
      </div>

      <p className="mt-12 text-sm text-[var(--op-graphite)]">
        <Link
          href="/issuances"
          className="underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
        >
          ← Back to the register
        </Link>{" "}
        · Source: Official Gazette. This page is an independent summary, not an official copy.
      </p>
    </main>
  );
}
