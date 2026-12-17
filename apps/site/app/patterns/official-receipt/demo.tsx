"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useIcons } from "@/lib/icon-context";
import { cn } from "@/lib/utils";

const ITEMS = [
  { label: "Barangay clearance", amount: "120.00" },
  { label: "Business permit fee", amount: "850.00" },
  { label: "Documentary stamp", amount: "30.00" },
];

const RECEIPT_TEXT = [
  "Official Receipt (sample)",
  "Barangay San Roque, Quezon City",
  "OR No. 2026-08415 · Dec 16, 2026",
  "Received from: Juan Dela Cruz",
  "Barangay clearance — ₱120.00",
  "Business permit fee — ₱850.00",
  "Documentary stamp — ₱30.00",
  "Total: ₱1,000.00 · Paid in cash",
  "Reference: BRGY-2026-08415",
].join("\n");

type PartId = "identity" | "payer" | "fees" | "total" | "footer";

const PARTS: { id: PartId; label: string; rule: string; specs: string[] }[] = [
  {
    id: "identity",
    label: "Identity",
    rule: "Office, OR number and date first. The reference carries every later lookup, so it sits above the payer, not in a footer.",
    specs: ["Eyebrow: mono 9px, uppercase, wide tracking", "Title: display 20px", "Meta: mono 10px tabular, 16px below the title rule"],
  },
  {
    id: "payer",
    label: "Payer",
    rule: "Name only. No account numbers, no IDs beyond what the transaction needs. The label sits 16px under the meta line, closer to the name than to anything above it.",
    specs: ["Label: 11px muted", "Name: 14px medium", "Gap from meta: 16px (group gap, double the 8px inside the block)"],
  },
  {
    id: "fees",
    label: "Fee lines",
    rule: "One fee per line, amount right-aligned in tabular figures. Grouped services carry a count and one group total: Treatment (2) … ₱300.00.",
    specs: ["Rows: 13px, 10px vertical padding", "Hairline dividers between rows", "Amounts: mono, tabular, right-aligned"],
  },
  {
    id: "total",
    label: "Total and tender",
    rule: "The total is the hero: largest number on the receipt, under a 2px rule. Tendered, change and method each get their own quiet row below the perforation dash.",
    specs: ["Total: 17px bold tabular", "2px top rule, 12px above the amount", "Detail rows: 12px, 6px apart, dashed separator above"],
  },
  {
    id: "footer",
    label: "Verification footer",
    rule: "Received-by name and the verification reference close the receipt. The hairline here is earned: this block is a different record part, signed rather than merely listed.",
    specs: ["Label: mono 8px uppercase", "Name: 12px medium", "Reference: mono 10px, right-aligned"],
  },
];

function ReceiptCard({ highlight }: { highlight?: PartId | null }) {
  const partClass = (id: PartId) =>
    cn(
      "transition-opacity duration-200",
      highlight && highlight !== id && "opacity-35",
      highlight === id && "rounded-md ring-2 ring-(--focus-ring) ring-offset-2 ring-offset-white dark:ring-offset-neutral-900"
    );

  return (
    <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-[var(--shadow-2)] dark:border-neutral-800 dark:bg-[var(--surface-1)]">
      <div className={cn("border-b border-neutral-200 px-5 pt-5 dark:border-neutral-800", partClass("identity"))}>
        <p className="m-0 font-mono text-[9px] uppercase tracking-[0.14em] text-neutral-400">
          Barangay San Roque · Quezon City
        </p>
        <div className="mt-1.5 flex items-center justify-between gap-3">
          <p className="m-0 font-display text-[20px] font-medium leading-none text-neutral-900 dark:text-neutral-100">
            Official Receipt
          </p>
          <Badge color="emerald" variant="dot">
            Paid
          </Badge>
        </div>
        <p className="m-0 mb-4 mt-2 font-mono text-[10px] text-neutral-500 dark:text-neutral-400">
          OR No. 2026-08415 · Dec 16, 2026
        </p>
      </div>

      <div className="p-5">
        <div className={partClass("payer")}>
          <p className="m-0 text-[12px] text-neutral-500 dark:text-neutral-400">Received from</p>
          <p className="m-0 mt-0.5 text-[14px] font-medium text-neutral-900 dark:text-neutral-100">
            Juan Dela Cruz
          </p>
        </div>

        <div className={cn("mt-4", partClass("fees"))}>
          {ITEMS.map((item) => (
            <div
              key={item.label}
              className="flex items-baseline justify-between gap-4 border-b border-neutral-100 py-2.5 text-[13px] last:border-b-0 dark:border-neutral-800"
            >
              <span className="text-neutral-600 dark:text-neutral-300">{item.label}</span>
              <span className="font-mono tabular-nums text-neutral-900 dark:text-neutral-100">{item.amount}</span>
            </div>
          ))}
        </div>

        <div className={cn("mt-2", partClass("total"))}>
          <div className="flex items-baseline justify-between border-t-2 border-neutral-900 pt-3 dark:border-neutral-100">
            <span className="text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">Total paid</span>
            <span className="font-mono text-[17px] font-bold tabular-nums text-neutral-900 dark:text-neutral-100">
              ₱1,000.00
            </span>
          </div>
          <div className="mt-3 flex flex-col gap-1.5 border-t border-dashed border-neutral-300 pt-3 text-[12px] dark:border-neutral-700">
            {[
              ["Amount paid", "₱1,000.00"],
              ["Change", "₱0.00"],
              ["Payment method", "Cash"],
            ].map(([label, value]) => (
              <div key={label} className="flex items-baseline justify-between gap-4">
                <span className="text-neutral-500 dark:text-neutral-400">{label}</span>
                <span className="font-mono tabular-nums text-neutral-800 dark:text-neutral-200">{value}</span>
              </div>
            ))}
          </div>
        </div>

        <div
          className={cn("mt-4 flex items-end justify-between gap-3 border-t border-neutral-200 pt-3 dark:border-neutral-800", partClass("footer"))}
        >
          <div>
            <p className="m-0 text-[11px] text-neutral-500 dark:text-neutral-400">Received by</p>
            <p className="m-0 mt-0.5 text-[12px] font-medium text-neutral-900 dark:text-neutral-100">
              M. Santos, Treasurer
            </p>
          </div>
          <p className="m-0 font-mono text-[10px] text-neutral-400">BRGY-2026-08415</p>
        </div>
      </div>
    </div>
  );
}

export function OfficialReceiptDemo() {
  const icons = useIcons();
  const CopyIcon = icons.copy;
  const CheckIcon = icons.check;
  const [copied, setCopied] = useState(false);

  return (
    <div className="mx-auto w-full max-w-sm">
      <ReceiptCard />
      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="m-0 text-[11px] leading-4 text-neutral-500 dark:text-neutral-400">
          Sample receipt for pattern demonstration. Not a legal document.
        </p>
        <Button
          size="compact"
          variant="outline"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(RECEIPT_TEXT);
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1600);
            } catch {
              // clipboard unavailable — leave the state untouched
            }
          }}
        >
          <span aria-hidden className="inline-flex">
            {copied ? <CheckIcon size={13} strokeWidth={2} /> : <CopyIcon size={13} strokeWidth={2} />}
          </span>
          {copied ? "Copied" : "Copy receipt details"}
        </Button>
      </div>
    </div>
  );
}

/** Dissects the specimen part by part: select a part to isolate it on the
 *  receipt and read its measurements and rule beside it. */
export function AnatomyExplorer() {
  const [active, setActive] = useState<PartId>("identity");
  const part = PARTS.find((item) => item.id === active) ?? PARTS[0];

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div className="mx-auto w-full max-w-sm">
        <ReceiptCard highlight={active} />
      </div>
      <div>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Receipt parts">
          {PARTS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={active === item.id}
              onClick={() => setActive(item.id)}
              className={cn(
                "inline-flex h-8 items-center rounded-md border px-2.5 text-[11px] font-medium transition-[background-color,color,border-color,transform] duration-150 ease-out active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--focus-ring)",
                active === item.id
                  ? "border-neutral-900 bg-neutral-900 text-neutral-50 dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900"
                  : "border-neutral-200 text-neutral-600 hover:bg-[var(--hover)] dark:border-neutral-700 dark:text-neutral-400"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="mt-4 rounded-xl border border-neutral-200 p-4 dark:border-neutral-800" aria-live="polite">
          <p className="m-0 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">{part.label}</p>
          <p className="m-0 mt-1.5 text-[12px] leading-5 text-neutral-600 dark:text-neutral-300">{part.rule}</p>
          <ul className="m-0 mt-3 flex list-none flex-col gap-1.5 p-0">
            {part.specs.map((spec) => (
              <li key={spec} className="font-mono text-[10px] leading-4 text-neutral-500 dark:text-neutral-400">
                {spec}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
