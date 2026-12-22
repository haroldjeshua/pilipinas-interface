import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";
import { BalanceFigure } from "./balance-figure";

export const metadata: Metadata = { title: "Design Philosophy" };

const PRINCIPLES: { id: string; title: string; lead: string; body: React.ReactNode }[] = [
  {
    id: "purposeful-by-default",
    title: "Purposeful by default",
    lead: "State the job before you add the thing.",
    body: "A variant, a token, a section of prose. Name what it does for the reader in one sentence. The project applies the same test to new registry items. An addition with no sentence attached is decoration looking for a reason.",
  },
  {
    id: "refined-not-excessive",
    title: "Refined, not excessive",
    lead: "Refinement lives in alignment, rhythm, and hierarchy.",
    body: "A hover fill that travels across a calendar month. A press state that answers the finger. That is enough. Gradients earning nothing, shadows stacked three deep, animation on every scroll trigger. Cut the layer. If nothing breaks, it was never carrying weight.",
  },
  {
    id: "modern-not-overcomplicated",
    title: "Modern, not overcomplicated",
    lead: "Adopt current platforms where they remove work.",
    body: (
      <>
        Refuse them where they add ceremony. Touch, keyboard, and reduced motion are baseline
        requirements, not enhancements. They are written down on the{" "}
        <Link href="/docs/foundations/accessibility">Accessibility</Link> and{" "}
        <Link href="/docs/foundations/motion">Motion</Link> pages so nobody has to re-litigate them
        per component.
      </>
    ),
  },
  {
    id: "familiar-not-generic",
    title: "Familiar, not generic",
    lead: "Keep the skeleton people already know. Fill it with the specifics of the place.",
    body: "A form row should look like a form row. Then the labels switch language correctly, the address cascade respects its structure, and the ID field validates per document instead of forcing one mask on nine formats. Generic is familiar with the context stripped out. That trade loses readers and gains nothing.",
  },
  {
    id: "accessible-and-considered",
    title: "Accessible and considered",
    lead: "Accessibility is a foundation decision, made once, measured in numbers.",
    body: "Contrast floors. Visible focus. Targets and motion that respect the person holding the phone. Considered goes one step past the checklist. Error copy in the language the user chose. An empty state that says why, and offers one next action. Progress saved on a shared device, so closing the tab does not restart a government form.",
  },
  {
    id: "human-directed-agent-assisted",
    title: "Human-directed, agent-assisted",
    lead: "People set the conventions. Agents work inside them.",
    body: (
      <>
        An agent is a fast pair of hands with no memory between sessions. Give it a drift-checked{" "}
        <Link href="/docs/resources/skills">skill</Link>, typed component APIs, and written rules,
        and it produces work a reviewer can actually check. Leave it to invent conventions and the
        review cost eats the speed gain. Nothing here is agent-authored by default, and claimed
        capabilities stay behind shipped code. The{" "}
        <Link href="/docs/resources/mcp">MCP page</Link> is the standing example of that discipline.
      </>
    ),
  },
  {
    id: "quality-over-quantity",
    title: "Quality over quantity",
    lead: "Forty-one items that install cleanly beat two hundred that merely render.",
    body: "The catalog grows by admission, not by completeness targets. Gaps get labeled as gaps. Proposed systems stay proposals. A Coming soon card links nowhere, on purpose. And an item counts as done only when a clean project installs, type-checks, and builds it.",
  },
];

export default function DesignPhilosophyPage() {
  return (
    <DocsArticle
      kicker="Introduction"
      title="Design Philosophy"
      lede="Useful by nature. Considered by design."
    >
      <p>
        Practical, but never careless. Refined, but never decorative for its own sake. Modern, but
        never needlessly complicated. Familiar, but never generic. Expressive, but always usable.
      </p>
      <p>
        Those five balances reduce to three competing concerns. Useful. Refined. Accessible. In
        plain terms: practical, aesthetics, accessible. Most design arguments are really arguments
        between them, and the overlap is where a decision has to live. This project takes a side in
        that argument. Against zombie UI. Hover or tap a circle to see what it guards.
      </p>

      <BalanceFigure />

      <p>
        Seven principles hold the balance in daily work. Each one ends in a decision you can check.
      </p>

      <div className="mt-4">
        {PRINCIPLES.map((principle, index) => (
          <section
            key={principle.id}
            className="grid gap-2 border-t border-neutral-200 py-7 last:border-b sm:grid-cols-[64px_1fr] sm:gap-6 dark:border-neutral-800"
          >
            <p aria-hidden="true" className="m-0 font-mono text-[13px] tabular-nums text-neutral-400 dark:text-neutral-500">
              0{index + 1}
            </p>
            <div>
              <h2 id={principle.id} className="!mt-0">
                {principle.title}
              </h2>
              <p>
                <strong>{principle.lead}</strong> {principle.body}
              </p>
            </div>
          </section>
        ))}
      </div>

      <h2 id="when-principles-conflict">When principles conflict</h2>
      <p>
        They do. Practicality and refinement argue daily, and nobody wins permanently. The resolution
        gets written down as a decision with its reasoning, in{" "}
        <Link href="/research">Research</Link> or in the component's own guidance. A future builder
        can read it, disagree, and change it in the open. Taste alone settles nothing here.
      </p>
    </DocsArticle>
  );
}
