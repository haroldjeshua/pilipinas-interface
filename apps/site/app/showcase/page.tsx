import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Showcase: More to Come",
  description:
    "Showcase is deliberately unfinished. Project ideas recovered from the original backlog live below as suggestions anyone can pick up.",
};

const SUGGESTIONS = [
  {
    title: "Filipino Free Font Library",
    category: "Foundation",
    status: "Parked",
    body: "A curated, browsable directory of free fonts by Filipino designers and type foundries. Links only, no hosting, free tier only. The reference builders reach for instead of defaulting to Google Fonts because it is the only obvious one.",
    note: "Potential home: @pilipinas/typography",
  },
  {
    title: "Filipinas Heritage Library",
    category: "Research",
    status: "Parked",
    body: "Modern archive presentation for Philippine heritage content: artifacts, pre-colonial scripts, archival photography, cultural records. Not a replacement for the National Library or Ayala Museum, and not a copyright workaround. A design exploration of what those archives could feel like with contemporary web craft.",
    note: "Working names: arkibo or pamana",
  },
  {
    title: "Filipino Artists Showcase",
    category: "Companion",
    status: "Parked",
    body: "A canvas-first showcase built only for Filipino artists, designers, and creatives. Spatial and exploratory, closer to a creative space than a static portfolio grid. Not a marketplace, hiring platform, or social network. The emphasis is on the work.",
    note: "Working names: likhain or gawa",
  },
  {
    title: "Pattern candidates",
    category: "Pattern",
    status: "Someday",
    body: "Future additions to the pattern library, beyond the current phase plan: barangay directory layout, election results display by precinct and province, public transportation information for MRT, LRT, bus, and jeepney contexts, and a disaster preparedness checklist adapted for NDRRMC and PAGASA alert contexts.",
    note: "None scheduled yet",
  },
  {
    title: "Research topics worth a note",
    category: "Research",
    status: "Watching",
    body: "Filipino reading patterns on screen, regional language considerations beyond Filipino and English (Cebuano, Ilocano, Hiligaynon), Philippine color culture and what it means for semantic tokens, and low-bandwidth interaction design for prepaid data budgets.",
    note: "A note lands when a measurement does",
  },
] as const;

export default function ShowcasePage() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 pb-20 pt-14 sm:px-10 sm:pt-20 lg:px-16">
      <section className="border-b border-border pb-12">
        <p className="m-0 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
          Showcase
        </p>
        <h1 className="mt-3 font-display text-[clamp(3rem,7vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.03em] text-foreground [text-wrap:balance]">
          More to come
        </h1>
        <p className="mt-5 max-w-[58ch] text-[15px] leading-7 text-muted-foreground">
          This page is intentionally unfinished. Showcase will collect finished work built on
          Pilipinas Interface as it earns its place, one audited piece at a time. Until then, the
          space belongs to the ideas below: documented in the project from the start, recovered
          from the original project backlog, and open for anyone to pick up. These are
          conversation starters, not ownership claims. Building one needs no permission.
        </p>
        <div className="mt-6">
          <Button variant="outline" render={<Link href="/contribute" />}>
            How to contribute
          </Button>
        </div>
      </section>

      <section aria-labelledby="suggestions" className="pt-12">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="suggestions" className="m-0 text-[22px] font-semibold text-foreground">
            Suggestions from the backlog
          </h2>
          <p className="m-0 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            Original backlog · initial-vision era
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {SUGGESTIONS.map((idea) => (
            <article
              key={idea.title}
              className="flex flex-col rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-[var(--surface-2)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge color="gray">{idea.category}</Badge>
                <Badge color="amber" variant="dot">{idea.status}</Badge>
              </div>
              <h3 className="m-0 mt-4 text-[16px] font-semibold leading-6 text-neutral-900 dark:text-neutral-50">
                {idea.title}
              </h3>
              <p className="m-0 mt-2 flex-1 text-[13px] leading-5 text-neutral-600 dark:text-neutral-300">
                {idea.body}
              </p>
              <p className="m-0 mt-4 border-t border-neutral-100 pt-3 font-mono text-[10px] leading-4 text-neutral-400 dark:border-neutral-800 dark:text-neutral-500">
                {idea.note}
              </p>
            </article>
          ))}

          <div className="flex flex-col justify-center rounded-2xl border border-dashed border-neutral-300 p-6 dark:border-neutral-700">
            <h3 className="m-0 text-[16px] font-semibold text-neutral-900 dark:text-neutral-50">
              Your idea here
            </h3>
            <p className="m-0 mt-2 text-[13px] leading-5 text-neutral-500 dark:text-neutral-400">
              Drop it in the open with one sentence on why a Filipino builder needs it next
              release. If it helps someone else build something meaningful, it has served its
              purpose.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
