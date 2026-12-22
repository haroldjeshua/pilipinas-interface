import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Diagram } from "../diagram";

const PERSONAS = [
  {
    name: "Independent Developer",
    role: "Primary audience",
    line: "Ships client projects and products without a design team behind them.",
    shape: "circle" as const,
  },
  {
    name: "Small Product Team",
    role: "Primary audience",
    line: "Needs consistent screens without inventing and maintaining a full design system.",
    shape: "square" as const,
  },
  {
    name: "Designer Developer",
    role: "Designers beside developers",
    line: "Works from written contracts for type, tokens, and states instead of re-deciding per screen.",
    shape: "circle" as const,
  },
  {
    name: "Filipino Builder",
    role: "First audience",
    line: "Local realities shape the defaults. Address structures, bilingual labels, ID formats, budget devices.",
    shape: "circle" as const,
  },
  {
    name: "Civic-Tech Builder",
    role: "Strong secondary audience",
    line: "Building public-service flows where a confusing form costs a citizen real time and money.",
    shape: "square" as const,
  },
  {
    name: "Coding Agent",
    role: "Second reader, human-directed",
    line: "Reads the skill, guidance, and types, then implements inside conventions a human set and checks.",
    shape: "square" as const,
  },
];

export const metadata: Metadata = { title: "Why It Exists" };

export default function WhyItExistsPage() {
  return (
    <DocsArticle
      kicker="Introduction"
      title="Why It Exists"
      lede="Making thoughtful interface development more accessible."
    >
      <p>
        AI makes interface implementation increasingly accessible. But producing an interface and
        building a thoughtful, coherent, accessible, and maintainable product experience are
        different problems.
      </p>
      <p>
        A generated screen can be finished this afternoon. It can still leave every hard decision
        unmade. What the error state says. Whether the keyboard path reaches every action. What the
        labels assume about the reader. Someone inherits those gaps later, usually at the worst
        possible time. This project exists so a small team does not have to make the same decisions
        from scratch on every screen.
      </p>

      <h2 id="a-collection-is-not-a-system">A collection of components is not a system</h2>
      <p>
        A component settles one block. Its variants, its states, its focus behavior. It does not
        settle your type scale or your spacing rhythm. It does not decide what happens in the
        empty, loading, and error moments, which is where most of the felt quality of a product
        lives. Leave those decisions implicit and they drift, one screen at a time.
      </p>
      <p>
        So the foundations are written down and kept where you can argue with them.{" "}
        <Link href="/docs/foundations/colors">Colors</Link> holds the surface ladder and the roles
        components read. <Link href="/docs/foundations/accessibility">Accessibility</Link> states
        contrast floors and focus rules as numbers, not intentions. When a decision changes, it
        changes in one place and every copied file follows.
      </p>

      <figure className="not-typeset my-6 grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col rounded-2xl bg-neutral-100 p-5 dark:bg-neutral-800/40">
          <div className="flex flex-1 items-center justify-center py-8">
            <Button size="compact">Submit application</Button>
          </div>
          <p className="m-0 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">A component alone</p>
          <p className="m-0 mt-1 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
            Variants and states are settled. Type scale, spacing rhythm, and the error moment are
            still your invention, on every screen.
          </p>
        </div>
        <div className="flex flex-col rounded-2xl bg-neutral-100 p-5 dark:bg-neutral-800/40">
          <div className="flex flex-1 items-center justify-center py-4">
            <div className="w-full max-w-[240px] rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-700 dark:bg-neutral-900">
              <p className="m-0 text-[11px] font-medium text-neutral-800 dark:text-neutral-200">Full name</p>
              <div className="mt-1.5 h-8 rounded-md border border-neutral-300 dark:border-neutral-600" />
              <p className="m-0 mt-1.5 text-[10px] leading-4 text-neutral-500 dark:text-neutral-400">
                As written on your ID
              </p>
              <p className="m-0 mt-2 text-[10px] font-medium leading-4 text-red-600 dark:text-red-400" aria-hidden="true">
                Required
              </p>
              <div className="mt-3">
                <Button size="compact">Submit application</Button>
              </div>
            </div>
          </div>
          <p className="m-0 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">The same button, inside a system</p>
          <p className="m-0 mt-1 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
            Identical component. Type, spacing, helper text, and recovery were decided once, in the
            foundations, and stay decided.
          </p>
        </div>
        <figcaption className="text-[12px] leading-5 text-neutral-500 sm:col-span-2 dark:text-neutral-400">
          The button did not change. Everything around it did. That surrounding agreement is what
          turns a collection into a system.
        </figcaption>
      </figure>

      <h2 id="agents-need-direction">Agents write faster. They still need direction.</h2>
      <p>
        Coding agents have lowered the cost of writing interface code. That part is real, and it
        changes who gets to build. But an agent with no conventions invents them, fresh, per
        session. One form wires its description text correctly. The next one forgets. The code
        compiles either way.
      </p>
      <p>
        Shared conventions fix that. The <Link href="/docs/resources/skills">skill</Link> in the
        repository root teaches an agent which registry item to install for a job instead of
        writing a lookalike. Per-component guidance states what a component owns and what stays
        yours. TypeScript types make unsupported usage a compile error instead of a review comment
        nobody leaves. The human still directs and checks. The system just stops charging full
        price for the same judgment twice.
      </p>

      <Diagram
        idPrefix="why-agent-bridge"
        label="Diagram: A human directs the work. Pilipinas Interface sits between the human and the agent as skill, guidance, types, and registry. The agent implements inside those conventions, the build gets verified, and the human reviews the result and revises."
        caption="The bridge is the point. The agent never talks to the void. It works inside conventions a human set, and its output goes back through verification and human review before it ships."
        source={`flowchart LR
  H[Human directs] --> M[Pilipinas Interface]
  M --> A[Agent implements]
  A --> V[Verify the build]
  V --> R[Human reviews]
  R -.-> H`}
        narrowSource={`flowchart TB
  H[Human directs] --> M[Pilipinas Interface]
  M --> A[Agent implements]
  A --> V[Verify the build]
  V --> R[Human reviews]
  R -.-> H`}
      />

      <h2 id="who-this-is-for">Who this is for</h2>
      <p>
        People who ship React products without a design tower behind them. The same system serves
        all six, in very different amounts.
      </p>

      <div className="not-typeset my-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PERSONAS.map((persona) => (
          <div
            key={persona.name}
            className="flex flex-col gap-3 rounded-2xl bg-neutral-100 p-5 dark:bg-neutral-800/40"
          >
            <Avatar size="lg" name={persona.name} shape={persona.shape}>
              <AvatarFallback />
            </Avatar>
            <div>
              <p className="m-0 text-[13px] font-semibold leading-5 text-neutral-900 dark:text-neutral-100">
                {persona.name}
              </p>
              <p className="m-0 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-500 dark:text-neutral-400">
                {persona.role}
              </p>
              <p className="m-0 mt-2 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">{persona.line}</p>
            </div>
          </div>
        ))}
      </div>

      <h2 id="what-they-can-build">What they can build with it today</h2>
      <p>
        The libraries are still growing, so this list stays sized to what ships now, in docs, in
        the registry, and in the worked flows.
      </p>
      <ul>
        <li>
          <strong>Forms that finish.</strong> Field, Input, Select, Checkbox, Radio Group, Switch,
          Slider, Date Picker, and File Upload, with label, description, and error wiring arriving
          as one contract. The <Link href="/patterns/ph-address-input">address pattern</Link> and{" "}
          <Link href="/patterns/government-id-input">government ID pattern</Link> cover the
          Philippine cases.
        </li>
        <li>
          <strong>Records and lists.</strong> Table, Card, and Pagination for the steady state.
          Empty State and Skeleton for the moments before data arrives.
        </li>
        <li>
          <strong>Notices that must be seen.</strong> Banner, Alert, Dialog, and Sheet, each with
          its own rules for persistence and dismissal, so an advisory does not quietly behave like
          a modal.
        </li>
        <li>
          <strong>Service flows a person can resume.</strong> Stepper carries the stages, Status
          Tracker reports back afterwards. The{" "}
          <Link href="/implementation/scholarship-application">scholarship application</Link> in
          Implementation is the worked example, built only from registry items.
        </li>
      </ul>
      <p>
        Sector voices sit one layer later. One system is in progress and the rest remain labeled
        proposals until they earn a route. Read <Link href="/systems">Systems</Link> for the
        current state of each.
      </p>

      <h2 id="built-around-filipino-contexts">Built around Filipino contexts</h2>
      <p>
        Local context shapes the work as engineering constraints, not decoration. Where a
        Philippine condition changes the correct behavior, the pattern for it carries the decision
        with its failure modes written down. The{" "}
        <Link href="/research">research notes</Link> record how those conditions shaped the tokens,
        so the reasoning stays inspectable and revisable.
      </p>
      <p>
        The pattern, system, implementation, and research libraries will keep growing, and the
        claims on this site will grow with them. What is written here today is deliberately no
        larger than what ships. Start with the local cases and the work generalizes. Start generic
        and the local cases arrive later as exceptions, bolted on.
      </p>

      <h2 id="what-shared-conventions-buy">What you get for sharing the decisions</h2>
      <p>
        Fewer invented decisions per screen. Form wiring that arrives as one contract in{" "}
        <Link href="/docs/components/field">Field</Link> instead of a fresh negotiation on every
        form. And a verification step with teeth. An item is not done because it renders on the
        author's machine. It is done when a clean project installs it, type-checks, and builds it.
      </p>

      <Diagram
        idPrefix="why-verify"
        label="Diagram: Install an item, then type-check and build a clean project. If either fails, the item does not ship. If both pass, it ships."
        caption="The acceptance loop. Every registry item passes through it in CI before it ships, and the skill teaches agents to run the same steps after every install."
        source={`flowchart LR
  A["Install item\nshadcn CLI"] --> B{"Clean project\ntype-checks and builds?"}
  B -- No --> C["Item does not ship"]
  B -- Yes --> D["Ships in the registry"]`}
        narrowSource={`flowchart TB
  A["Install item\nshadcn CLI"] --> B{"Clean project\ntype-checks and builds?"}
  B -- No --> C["Item does not ship"]
  B -- Yes --> D["Ships in the registry"]`}
      />

      <p>
        <Link href="/docs/introduction/how-it-works">How it works</Link> shows where those
        conventions sit in the layer chain.
      </p>
    </DocsArticle>
  );
}
