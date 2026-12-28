import type { Metadata } from "next";
import Link from "next/link";
import { IsometricStack } from "@/components/isometric-stack";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Contribute",
  description:
    "How to contribute to Pilipinas Interface across the whole taxonomy: foundations, components, systems, patterns and research.",
};

const PIPELINES = [
  {
    title: "Foundations",
    href: "/docs/foundations/colors",
    body: "Tokens, type, spacing, radius, shadows, motion and accessibility rules. A foundation change lands in globals.css first, then every surface that reads it updates. Bring measured contrast or type evidence, not preference.",
  },
  {
    title: "Components",
    href: "/docs/components",
    body: "Installable, copy-in React pieces. Search the inventory first. Compose or extend before adding. Every new component needs the one-sentence admission rule from CONTRIBUTING.md and a clean-install smoke test.",
  },
  {
    title: "Systems",
    href: "/systems/contribute",
    body: "Contextual design languages for one institution or environment, like the OP PH flagship study. Systems have their own detailed guide: how to research an institution, build its profile, and ship a study others can review.",
  },
  {
    title: "Patterns",
    href: "/patterns",
    body: "Researched flows grounded in Philippine-service reality. The PSGC address sheet, government ID input, official receipts. A pattern needs its research note beside it and a live, working demo with real-shaped data.",
  },
  {
    title: "Research",
    href: "/research",
    body: "The evidence layer: Filipino digital context, outdoor contrast, PSGC structure, service-flow UX. Field notes beat opinions; say what you observed, where, and what it changes in the design.",
  },
] as const;

export default function ContributePage() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 pb-20 pt-14 sm:px-10 sm:pt-20 lg:px-16">
      <section className="grid gap-10 border-b border-border pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:items-center">
        <div>
          <p className="m-0 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Resources · Contribute
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.6rem,6vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.02em] text-foreground [text-wrap:balance]">
            Build one layer of the stack
          </h1>
          <p className="mt-5 max-w-[58ch] text-[15px] leading-7 text-muted-foreground">
            Pilipinas Interface grows by admission, not catalog completeness. Every layer, from a token to a full institution study, has a named path in. This page is the map; each
            pipeline below says what to bring and what &ldquo;done&rdquo; looks like.
          </p>
          <div className="mt-6">
            <Button
              variant="secondary"
              render={
                <a
                  href="https://github.com/haroldjeshua/pilipinas-interface"
                  target="_blank"
                  rel="noreferrer"
                />
              }
            >
              View on GitHub
            </Button>
          </div>
        </div>
        <IsometricStack />
      </section>

      <section aria-labelledby="pipelines" className="pt-12">
        <h2 id="pipelines" className="m-0 text-[22px] font-semibold text-foreground">
          Contribution pipelines
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6">
          {PIPELINES.map((pipeline) => (
            <Link
              key={pipeline.title}
              href={pipeline.href}
              className="group block rounded-2xl border border-neutral-200 bg-white p-6 outline-none transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] motion-reduce:transform-none motion-reduce:transition-none dark:border-neutral-800 dark:bg-[var(--surface-2)] dark:hover:border-neutral-700"
            >
              <h3 className="m-0 text-[15px] font-semibold text-neutral-900 dark:text-neutral-50">
                {pipeline.title}
              </h3>
              <p className="m-0 mt-2 text-[13px] leading-5 text-neutral-600 dark:text-neutral-300">
                {pipeline.body}
              </p>
              <span className="mt-5 inline-flex items-center rounded-full bg-neutral-900 px-3.5 py-1.5 text-[12px] font-medium text-white dark:bg-neutral-100 dark:text-neutral-900">
                Open the {pipeline.title.toLowerCase()} pipeline
              </span>
            </Link>
          ))}
          <div className="rounded-2xl border border-dashed border-neutral-300 p-6 dark:border-neutral-700">
            <h3 className="m-0 text-[15px] font-semibold text-neutral-900 dark:text-neutral-50">
              Not sure which layer?
            </h3>
            <p className="m-0 mt-2 text-[13px] leading-5 text-neutral-600 dark:text-neutral-300">
              Start from the problem, not the layer. &ldquo;Our address form loses people&rdquo; is a
              pattern with research. &ldquo;We need a searchable picker&rdquo; is a component. Write
              the one sentence. <em>Why would a Filipino builder&rsquo;s product need this in their next release?</em> Answer it and the layer usually names itself.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="rules" className="mt-16 border-t border-border pt-12">
        <h2 id="rules" className="m-0 text-[22px] font-semibold text-foreground">
          Rules every pipeline shares
        </h2>
        <ul className="mt-5 grid max-w-none gap-3 text-[14px] leading-6 text-muted-foreground md:grid-cols-2">
          <li><strong className="text-foreground">Admission sentence first.</strong> If you cannot say why a Filipino builder needs it next release, in one concrete sentence, it is not ready.</li>
          <li><strong className="text-foreground">No invented Philippine data.</strong> PSGC codes, agency names, rates and dates come from verified sources or are labelled samples.</li>
          <li><strong className="text-foreground">Reuse before novelty.</strong> Search the inventory; compose existing components and tokens before proposing a new one.</li>
          <li><strong className="text-foreground">Live demos, not screenshots.</strong> Patterns and components must work end to end on this site with real-shaped data.</li>
          <li><strong className="text-foreground">Accessibility is the floor.</strong> Keyboard paths, visible focus, labelled controls and reduced-motion behavior are part of done.</li>
          <li><strong className="text-foreground">Small and reviewable.</strong> One pipeline, one concern per pull request; record exceptions in the relevant backlog instead of silencing checks.</li>
        </ul>
      </section>
    </div>
  );
}
