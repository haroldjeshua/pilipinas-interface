import type { Metadata } from "next";
import { OpRegister } from "@/components/op-register";

export const metadata: Metadata = { title: "Issuances register" };

/* Issuance types as the OP Proper nav presents them — all live on the
   Official Gazette; this app models one record (MC 141) in full. */
const TYPES = [
  { label: "Administrative Orders", href: "https://www.officialgazette.gov.ph/section/executive-issuances/administrative-orders/" },
  { label: "Executive Orders", href: "https://www.officialgazette.gov.ph/section/executive-orders/" },
  { label: "Proclamations", href: "https://www.officialgazette.gov.ph/section/executive-issuances/proclamations/" },
  { label: "Memorandum Circulars", href: "https://www.officialgazette.gov.ph/section/executive-issuances/memorandum-circulars/" },
  { label: "Memorandum Orders", href: "https://www.officialgazette.gov.ph/section/executive-issuances/memorandum-orders/" },
  { label: "Republic Acts", href: "https://www.officialgazette.gov.ph/tag/republic-acts/" },
] as const;

export default function IssuancesPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-14 sm:px-10">
      <p data-op-mono className="text-[11px] uppercase tracking-[0.14em] text-[var(--op-graphite)]">
        Issuances · Archive register
      </p>
      <h1 data-op-display className="mt-4 text-4xl leading-tight">
        Provenance on <em>every record.</em>
      </h1>

      <nav aria-label="Issuance types on the Official Gazette" className="mt-10">
        <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
          {TYPES.map((t) => (
            <li key={t.label}>
              <a
                href={t.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-7 items-center rounded-full border border-[var(--op-line)] bg-[var(--op-paper)] px-3 text-[13px] outline-none hover:bg-[var(--hover)] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                {t.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-[var(--op-graphite)]">
          Official texts live on the Official Gazette; this register models the OP subset.
        </p>
      </nav>

      <div className="mt-12">
        <OpRegister />
      </div>
    </main>
  );
}
