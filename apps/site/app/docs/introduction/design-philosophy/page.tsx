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
    body: "A variant, a token, a paragraph: one sentence on what it does for the reader. The same test gates every new registry item.",
  },
  {
    id: "refined-not-excessive",
    title: "Refined, not excessive",
    lead: "Refinement lives in alignment, rhythm, and hierarchy.",
    body: "A hover fill travelling across a calendar month. A press state that answers the finger. That is the level. Gradients earning nothing, shadows stacked three deep, motion on every scroll: cut the layer, and if nothing breaks it was never carrying weight.",
  },
  {
    id: "modern-not-overcomplicated",
    title: "Modern, not overcomplicated",
    lead: "Adopt current platforms where they remove work.",
    body: (
      <>
        Refuse them where they add ceremony. Touch, keyboard, and reduced motion are baseline
        requirements, written down on the{" "}
        <Link href="/docs/foundations/accessibility">Accessibility</Link> and{" "}
        <Link href="/docs/foundations/motion">Motion</Link> pages so nobody re-litigates them per
        component.
      </>
    ),
  },
  {
    id: "familiar-not-generic",
    title: "Familiar, not generic",
    lead: "Keep the skeleton people already know. Fill it with the specifics of the place.",
    body: "A form row should read as a form row. Then labels switch language correctly, the address cascade respects its structure, and the ID field validates per document instead of forcing one mask on nine formats. Generic is familiar with the context stripped out.",
  },
  {
    id: "accessible-and-considered",
    title: "Accessible and considered",
    lead: "Accessibility is a foundation decision, made once, measured in numbers.",
    body: "Contrast floors, visible focus, targets and motion that respect the person holding the phone. Considered goes past the checklist: error copy in the reader's language, an empty state that says why and offers one next action, progress saved on a shared device so a closed tab does not restart a government form.",
  },
  {
    id: "human-directed-agent-assisted",
    title: "Human-directed, agent-assisted",
    lead: "People set the conventions. Agents work inside them.",
    body: (
      <>
        An agent is a fast pair of hands with no memory between sessions. Given a drift-checked{" "}
        <Link href="/docs/resources/skills">skill</Link>, typed APIs, and written rules, it
        produces work a reviewer can check. Left to invent conventions, the review cost eats the
        speed gain. Nothing here is agent-authored by default, and claimed capabilities stay behind
        shipped code. The <Link href="/docs/resources/mcp">MCP page</Link> is the standing example
        of that discipline.
      </>
    ),
  },
  {
    id: "quality-over-quantity",
    title: "Quality over quantity",
    lead: "Fewer items that install cleanly beat many that merely render.",
    body: "The catalog grows by admission, not completeness. Gaps stay labeled, proposals stay proposals, and a Coming soon card links nowhere on purpose. An item is done only when a clean project installs, type-checks, and builds it.",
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
        Three concerns pull against each other: useful, refined, accessible. Most design arguments
        are between them, and the overlap is where a decision has to live. This project takes that
        side, against zombie UI. Hover or tap a circle to see what each one guards.
      </p>

      <BalanceFigure />

      <p>Seven principles settle what the figure cannot. Each ends in a decision you can check.</p>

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

      <h2 id="one-system-two-readers">Documentation has two readers</h2>
      <p>
        Two talks frame this work.{" "}
        <a href="https://www.youtube.com/watch?v=JeJhPtsbIGA" target="_blank" rel="noreferrer noopener">
          Cassie Groos at Unily
        </a>{" "}
        points out that a design system now has a third reader beside designers and developers: the
        agent.{" "}
        <a href="https://www.youtube.com/watch?v=GLvFTMtw4Jk" target="_blank" rel="noreferrer noopener">
          Katie Dill at Stripe
        </a>{" "}
        says the quiet part out loud: without a point of view of your own, an AI will hand you the
        most probable answer instead of the right one. Distilled to four lines, those talks become
        the bets below.
      </p>

      <figure className="not-typeset my-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-900/40">
          <p className="m-0 flex items-center gap-2 px-1 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
            <span aria-hidden className="size-2 rounded-full" style={{ background: "var(--ph-cobalt-500)" }} />
            For humans
          </p>
          <div className="mt-3 rounded-xl border border-neutral-200 bg-white p-4 shadow-[var(--shadow-1)] dark:border-neutral-800 dark:bg-neutral-950">
            <p className="m-0 flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="text-[20px] font-semibold leading-tight text-neutral-900 dark:text-neutral-100">
                Components · Tokens · Governance
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-2 py-0.5 font-mono text-[10px] text-neutral-600 dark:border-neutral-700 dark:text-neutral-300">
                <span aria-hidden className="size-1.5 rounded-full bg-[var(--success)]" />
                Install &amp; ship
              </span>
            </p>
            <ul className="m-0 mt-3 flex list-none flex-col gap-1.5 p-0 text-[13px] leading-5 text-neutral-700 dark:text-neutral-300">
              <li className="flex gap-2"><span aria-hidden className="mt-[9px] size-1.5 shrink-0 rounded-full" style={{ background: "var(--ph-cobalt-500)" }} /><span><strong>Components.</strong> What you install and ship.</span></li>
              <li className="flex gap-2"><span aria-hidden className="mt-[9px] size-1.5 shrink-0 rounded-full" style={{ background: "var(--ph-cobalt-500)" }} /><span><strong>Tokens.</strong> The decisions underneath, named once.</span></li>
              <li className="flex gap-2"><span aria-hidden className="mt-[9px] size-1.5 shrink-0 rounded-full" style={{ background: "var(--ph-cobalt-500)" }} /><span><strong>Governance.</strong> The admission rule and the checks.</span></li>
              <li className="flex gap-2"><span aria-hidden className="mt-[9px] size-1.5 shrink-0 rounded-full" style={{ background: "var(--ph-cobalt-500)" }} /><span><strong>Documentation.</strong> Written for a person on a deadline.</span></li>
            </ul>
          </div>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-900/40">
          <p className="m-0 flex items-center gap-2 px-1 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
            <span aria-hidden className="size-2 rounded-full" style={{ background: "var(--ph-crimson-500)" }} />
            For agents
          </p>
          <div className="mt-3 rounded-xl border border-neutral-200 bg-white p-4 shadow-[var(--shadow-1)] dark:border-neutral-800 dark:bg-neutral-950">
            <p className="m-0 flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="text-[20px] font-semibold leading-tight text-neutral-900 dark:text-neutral-100">
                Context · Skills · Tooling
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-2 py-0.5 font-mono text-[10px] text-neutral-600 dark:border-neutral-700 dark:text-neutral-300">
                <span aria-hidden className="size-1.5 rounded-full bg-[var(--warning)]" />
                MCP in evaluation
              </span>
            </p>
            <ul className="m-0 mt-3 flex list-none flex-col gap-1.5 p-0 text-[13px] leading-5 text-neutral-700 dark:text-neutral-300">
              <li className="flex gap-2"><span aria-hidden className="mt-[9px] size-1.5 shrink-0 rounded-full" style={{ background: "var(--ph-crimson-500)" }} /><span><strong>Context first.</strong> The same facts, structured so a model can act without guessing.</span></li>
              <li className="flex gap-2"><span aria-hidden className="mt-[9px] size-1.5 shrink-0 rounded-full" style={{ background: "var(--ph-crimson-500)" }} /><span><strong>Skills.</strong> Repeatable instructions for how work gets done here.</span></li>
              <li className="flex gap-2"><span aria-hidden className="mt-[9px] size-1.5 shrink-0 rounded-full" style={{ background: "var(--ph-crimson-500)" }} /><span><strong>Tooling access.</strong> MCP and CLI paths, still in evaluation. See the <Link href="/docs/resources/mcp">MCP page</Link>.</span></li>
            </ul>
          </div>
        </div>

        <figcaption className="text-[12px] leading-5 text-neutral-500 sm:col-span-2 dark:text-neutral-400">
          One fact, written once where it originates. For a human that becomes documentation. For an
          agent it is context. Pilipinas Interface keeps the two synced by generating one from the
          other, so they cannot drift apart.
        </figcaption>
      </figure>

      <div className="mt-4">
        {([
          {
            title: "The system stays at the core",
            body: "Screens and flows can be generated on demand now. They are fluid and disposable. Components, tokens, and context are the stable layer underneath, so the system is where the permanent decisions live.",
          },
          {
            title: "Judgement stays human",
            body: "Up-front context is what closes the gap. An agent left to guess will fill the gap with total confidence. So the decision gets written down at its origin, in the component brief, before anything is built. Vigilance work like drift checks can be delegated to agents. Answerability cannot. When something ships wrong, the person who owns the system answers for it.",
          },
          {
            title: "Done is not good",
            body: "AI makes an interface look finished in seconds. That is the temptation to refuse. Someone still has to edit the whole journey like a user would, account for every pixel, and add the detail nobody asked for but everybody feels. A system can satisfy every rule and still be dead.",
          },
          {
            title: "Raise the ceiling, not just the floor",
            body: "Models return the most probable answer. Probable is generic. The savings from faster building should go into the specific thing: a PSGC cascade that respects barangay structure, a label that switches language correctly. That protected strangeness is what keeps a product from becoming zombie UI.",
          },
        ] as const).map((bet, index) => (
          <section
            key={bet.title}
            className="grid gap-2 border-t border-neutral-200 py-6 last:border-b sm:grid-cols-[64px_1fr] sm:gap-6 dark:border-neutral-800"
          >
            <p aria-hidden="true" className="m-0 font-mono text-[13px] tabular-nums text-neutral-400 dark:text-neutral-500">
              0{index + 1}
            </p>
            <div>
              <h3 className="!mt-0">{bet.title}</h3>
              <p>{bet.body}</p>
            </div>
          </section>
        ))}
      </div>

      <h2 id="when-principles-conflict">When principles conflict</h2>
      <p>
        They do. Practicality and refinement argue daily, and neither wins for good. The resolution
        is written down, with its reasoning, in <Link href="/research">Research</Link> or in the
        component&apos;s own guidance, so the next builder can read it, disagree, and change it in
        the open.
      </p>

      <footer className="mt-12 border-t border-neutral-200 pt-4 dark:border-neutral-800">
        <p className="m-0 text-[12px] text-neutral-400 dark:text-neutral-500">
          Practical, never careless. Refined, never ornamental.
        </p>
      </footer>
    </DocsArticle>
  );
}
