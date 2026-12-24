import type { Metadata } from "next";
import { CAREERS_URL } from "@/lib/documents";

export const metadata: Metadata = { title: "Careers" };

export default function CareersPage() {
  return (
    <main className="mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-10 lg:px-20 lg:py-16">
      <div className="max-w-[760px]">
        <p
          data-op-mono
          className="text-[10px] tracking-[0.1em] text-[var(--op-oxide)]"
        >
          CAREERS
        </p>
        <h1 data-op-display className="op-display-page mt-4">
          Vacancies.
        </h1>
        <p className="mt-4 font-serif text-lg leading-7 text-[var(--op-graphite)]">
          Vacancy announcements are published as PDFs on the official site.
        </p>
        <p className="mt-8 overflow-hidden rounded-xl border border-[var(--op-line)] bg-[var(--op-paper)]">
          <a
            href={CAREERS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between px-5 py-4 text-sm outline-none transition-colors duration-150 hover:bg-[var(--op-archive)] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            <span>Job vacancies on op-proper.gov.ph</span>
            <span
              aria-hidden
              className="text-[var(--op-graphite)] transition-transform duration-200 group-hover:translate-x-0.5"
            >
              →
            </span>
          </a>
        </p>
        <p className="mt-8 font-serif text-base leading-6 text-[var(--op-graphite)]">
          Check the posting date on each PDF before you apply.
        </p>
      </div>
    </main>
  );
}
