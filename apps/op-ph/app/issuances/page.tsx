import type { Metadata } from "next";
import { OpRegister } from "@/components/op-register";

export const metadata: Metadata = { title: "Issuances register" };

/* Issuance types as the OP Proper nav presents them. All live on the
   Official Gazette; this app models one record in full. */
const TYPES = [
  {
    label: "Administrative Orders",
    href: "https://www.officialgazette.gov.ph/section/executive-issuances/administrative-orders/",
  },
  { label: "Executive Orders", href: "https://www.officialgazette.gov.ph/section/executive-orders/" },
  {
    label: "Proclamations",
    href: "https://www.officialgazette.gov.ph/section/executive-issuances/proclamations/",
  },
  {
    label: "Memorandum Circulars",
    href: "https://www.officialgazette.gov.ph/section/executive-issuances/memorandum-circulars/",
  },
  {
    label: "Memorandum Orders",
    href: "https://www.officialgazette.gov.ph/section/executive-issuances/memorandum-orders/",
  },
  { label: "Republic Acts", href: "https://www.officialgazette.gov.ph/tag/republic-acts/" },
] as const;

export default function IssuancesPage() {
  return (
    <main className="mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-10 lg:px-20 lg:py-16">
      <div className="flex flex-col gap-5">
        <p data-op-mono className="text-[10px] tracking-[0.1em] text-[var(--op-oxide)]">
          ISSUANCES · ARCHIVE REGISTER
        </p>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h1 data-op-display className="op-display-page">
            Provenance on <em>every record.</em>
          </h1>
          <p className="max-w-sm font-serif text-lg leading-7 text-[var(--op-graphite)]">
            A small register of documents kept with their type, number, signed date,
            office and source.
          </p>
        </div>

        <div className="flex flex-col gap-3 border-t border-[var(--op-line)] pt-3 sm:flex-row sm:items-baseline sm:justify-between">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            {TYPES.map((type, index) => (
              <span key={type.label} className="flex items-baseline gap-2">
                <a
                  href={type.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs underline underline-offset-[3px] outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                >
                  {type.label}
                </a>
                {index < TYPES.length - 1 ? (
                  <span aria-hidden className="text-xs text-[#C9C9C3]">
                    /
                  </span>
                ) : null}
              </span>
            ))}
          </div>
          <p
            data-op-mono
            className="shrink-0 text-[9px] tracking-[0.06em] text-[var(--op-graphite)]"
          >
            OFFICIAL TEXTS ON THE GAZETTE
          </p>
        </div>
      </div>

      <div className="mt-10">
        <OpRegister />
      </div>
    </main>
  );
}
