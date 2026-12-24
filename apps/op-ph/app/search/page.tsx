import type { Metadata } from "next";
import { SearchExperience } from "@/components/search-experience";

export const metadata: Metadata = { title: "Search" };

export default function SearchPage() {
  return (
    <main className="mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-10 lg:px-20 lg:py-16">
      <div className="max-w-[760px]">
        <p
          data-op-mono
          className="text-[10px] tracking-[0.1em] text-[var(--op-oxide)]"
        >
          SEARCH
        </p>
        <h1 data-op-display className="op-display-page mt-4">
          Find a record.
        </h1>
        <p className="mt-4 font-serif text-lg leading-7 text-[var(--op-graphite)]">
          Start with a number. “141” finds the modelled circular.
        </p>
        <div className="mt-10">
          <SearchExperience />
        </div>
      </div>
    </main>
  );
}
