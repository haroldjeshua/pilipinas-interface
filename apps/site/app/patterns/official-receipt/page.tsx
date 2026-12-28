import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUTurnLeft } from "@keyline-icons/react";
import { DocsArticle } from "@/components/docs-article";
import { AnatomyExplorer, OfficialReceiptDemo } from "./demo";

export const metadata: Metadata = {
  title: "Official Receipt",
};

const CHEATSHEET = [
  "OR number, date and issuing office first. The reference carries every later lookup.",
  "Fees itemized, one per line. Amounts right-aligned in tabular figures.",
  "Total is the hero. Everything else sits one step quieter.",
  "Tendered, change and payment method each get their own row.",
  "Status in words beside its colour. Paid is a sentence, not a dot colour.",
  "Received-by name and verification reference close the receipt.",
  "Edges follow the medium: straight in-app, torn zigzag on paper.",
  "Samples say they are samples. Summaries never dress as official text.",
];

export default function OfficialReceiptPage() {
  return (
    <DocsArticle
      kicker={
        <Link
          href="/patterns"
          className="group inline-flex items-center gap-2 text-[13px] text-neutral-500 outline-none transition-colors hover:text-neutral-900 focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:text-neutral-400 dark:hover:text-neutral-100"
        >
          <ArrowUTurnLeft className="size-3.5" aria-hidden />
          <span>Back to patterns</span>
        </Link>
      }
      title="Official Receipt & Transaction Record"
      lede="A transparent digital record of payment: who paid, for what, how much, and how the payer can verify it later. The anatomy is the pattern; the card is only its specimen."
    >
      <h2>Live example</h2>
      <p className="text-[13px] text-neutral-500 dark:text-neutral-400">
        Illustrative transaction data. Real receipts carry the issuing office&apos;s reference
        numbers and must link to a verifiable source; this specimen fabricates none of that
        authority.
      </p>
      <div className="not-typeset my-6">
        <OfficialReceiptDemo />
      </div>

      <h2 id="anatomy">
        <span className="mr-2 font-mono text-[13px] font-normal text-neutral-400">01</span>
        Anatomy
      </h2>
      <p>
        Five parts, in this order. Skip one and the receipt stops answering a question the payer
        will eventually ask. Select a part to isolate it on the specimen and read its
        measurements beside it.
      </p>
      <div className="not-typeset my-6">
        <AnatomyExplorer />
      </div>
      <p>
        A dashed perforation between the total block and the footer borrows the paper receipt
        convention: it marks where the record of payment ends and the accountability details
        begin. Space separates first; the dash is a reminder, not decoration.
      </p>
      <p>
        <strong>Edge treatment follows the medium.</strong> Straight is the in-app record: a
        bordered card that belongs to the product. A torn zigzag across the top and bottom
        borrows the paper stub, which reads correctly when the receipt is printed or shared as an
        image of a document. Curved waves soften the tear into a scalloped edge, closer to a
        ticket stub than a torn pad. The live
        example carries all three. None of them changes the anatomy; they change what the surface
        claims to be, so pick by where the receipt will live, not by taste.
      </p>

      <h2 id="rules">
        <span className="mr-2 font-mono text-[13px] font-normal text-neutral-400">02</span>
        Rules that hold
      </h2>
      <p>
        <strong>Never present a mockup as a legal document.</strong> Samples say so plainly, in
        the specimen and in surrounding copy. A plain-language summary is labelled as a summary and
        kept apart from official text. Never rewrite the official text itself.
      </p>
      <p>
        <strong>Amounts get tabular figures and right alignment.</strong> Thousands line up by
        digit when every amount shares the same decimal places. Pesos sign stays with the total;
        fee lines can run bare numbers because the total anchors the unit.
      </p>
      <p>
        <strong>Fit the paper.</strong> A receipt is a narrow column, 400 to 560px wide even on
        desktop. Padding starts at the largest internal gap: with 16px between fee lines, the card
        takes at least 16px, usually 20 to 24px. Stretching fees edge to edge across a wide
        screen breaks the metaphor and the scan.
      </p>
      <p>
        <strong>Print from the app, not the page.</strong> Isolate the receipt region with print
        styles in the consuming product. This pattern specifies content and order; the printer
        belongs to the app.
      </p>
      <p>
        <strong>Test with the extremes.</strong> A one-word payer name and a four-word one, a
        single fee and twelve, zero change and exact tender. Decide the truncation and wrapping
        for each case before they ship, because placeholder data is always the perfect length.
      </p>

      <div className="not-typeset my-6 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="m-0 text-[12px] text-neutral-500">Borders, dividers and backgrounds</p>
          <div className="mt-2 rounded-xl border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-900/40">
            <div className="flex flex-col gap-2">
              {[
                ["Barangay clearance", "₱120.00"],
                ["Business permit fee", "₱850.00"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between rounded-lg border border-neutral-200 bg-white px-3 py-2 text-[12px] dark:border-neutral-700 dark:bg-neutral-900"
                >
                  <span>{label}</span>
                  <span className="font-mono tabular-nums">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div>
          <p className="m-0 text-[12px] font-medium text-[var(--fluid-accent)]">Space alone</p>
          <div className="mt-2 rounded-xl bg-neutral-50 p-3 dark:bg-neutral-900/40">
            <div className="flex flex-col gap-3 px-1 py-1">
              {[
                ["Barangay clearance", "₱120.00"],
                ["Business permit fee", "₱850.00"],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between text-[12px]">
                  <span>{label}</span>
                  <span className="font-mono tabular-nums">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <p>Separate with space first, then a subtle background, then a border. Never two at once.</p>

      <div className="not-typeset my-6 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="m-0 text-[12px] text-neutral-500">Padding smaller than the gaps</p>
          <div className="relative mt-2 rounded-lg border border-neutral-200 bg-neutral-50 p-2 dark:border-neutral-800 dark:bg-neutral-900/40">
            <div className="rounded-md bg-white p-2 dark:bg-neutral-900">
              <p className="m-0 text-[13px] font-semibold">Official Receipt</p>
              <p className="m-0 mt-2 text-[11px] leading-4 text-neutral-500">Fees due for the quarter.</p>
            </div>
            <span className="absolute -right-2 top-2 rounded-full bg-[var(--fluid-accent)] px-1.5 py-px font-mono text-[9px] font-semibold text-[var(--fluid-accent-ink)]">
              8
            </span>
            <span className="absolute -right-2 top-9 rounded-full bg-[var(--fluid-accent)] px-1.5 py-px font-mono text-[9px] font-semibold text-[var(--fluid-accent-ink)]">
              16
            </span>
          </div>
        </div>
        <div>
          <p className="m-0 text-[12px] font-medium text-[var(--fluid-accent)]">Padding bigger than the gaps</p>
          <div className="relative mt-2 rounded-lg border border-neutral-200 bg-neutral-50 p-5 dark:border-neutral-800 dark:bg-neutral-900/40">
            <div className="rounded-md bg-white p-2 dark:bg-neutral-900">
              <p className="m-0 text-[13px] font-semibold">Official Receipt</p>
              <p className="m-0 mt-2 text-[11px] leading-4 text-neutral-500">Fees due for the quarter.</p>
            </div>
            <span className="absolute -right-2 top-5 rounded-full bg-[var(--fluid-accent)] px-1.5 py-px font-mono text-[9px] font-semibold text-[var(--fluid-accent-ink)]">
              20
            </span>
            <span className="absolute -right-2 top-12 rounded-full bg-[var(--fluid-accent)] px-1.5 py-px font-mono text-[9px] font-semibold text-[var(--fluid-accent-ink)]">
              16
            </span>
          </div>
        </div>
      </div>
      <p>
        Padding at least as big as the gaps inside, or the content looks like it might spill out.
        On this receipt the card padding is 20px against 10px row gaps, so nothing crowds the edge.
      </p>

      <h2 id="failure">
        <span className="mr-2 font-mono text-[13px] font-normal text-neutral-400">03</span>
        Failure and recovery
      </h2>
      <p>
        A lost receipt is recovered by reference number and payer name at the same office, never
        by paying again. An amount mismatch is disputed line by line against what was tendered,
        while the receipt number and payment channel are still at hand. Offline or interrupted
        payment capture records the channel and reference before any confirmation screen claims
        success.
      </p>

      <h2 id="cheatsheet">
        <span className="mr-2 font-mono text-[13px] font-normal text-neutral-400">04</span>
        Cheatsheet
      </h2>
      <div className="not-typeset my-5 overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
        {CHEATSHEET.map((line, index) => (
          <div
            key={line}
            className="flex gap-4 border-b border-neutral-200 px-5 py-3 last:border-b-0 dark:border-neutral-800"
          >
            <span className="font-mono text-[10px] tabular-nums text-neutral-400">
              {String(index + 1).padStart(2, "0")}
            </span>
            <p className="m-0 text-[13px] leading-5 text-neutral-800 dark:text-neutral-200">{line}</p>
          </div>
        ))}
      </div>

      <h2>Related</h2>
      <p>
        <a href="/docs/components/card">Card</a> carries the surface,{" "}
        <a href="/docs/components/table">Table</a> owns the fee lines at ledger scale, and{" "}
        <a href="/docs/components/badge">Badge</a> states the payment status. The flow that ends
        in a receipt is <a href="/research/05-service-flows">Research 05</a>; the dated stages
        after submission are <a href="/docs/components/status-tracker">Status Tracker</a>.
      </p>
    </DocsArticle>
  );
}
