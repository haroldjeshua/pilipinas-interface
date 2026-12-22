import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";
import { LogoMark } from "@/components/site-header";
import { SiteByline } from "@/components/site-byline";
import { Diagram } from "./diagram";
import { ComponentsCanvas } from "./canvas";
import {
  ACTIVE_SYSTEM_COUNT,
  COMPONENT_PAGE_COUNT,
  PATTERN_COUNT,
  REGISTRY_ITEM_COUNT,
} from "@/lib/project-stats";

export const metadata: Metadata = { title: "Introduction" };

const EVIDENCE = [
  {
    value: String(REGISTRY_ITEM_COUNT),
    label: "registry items, every one smoke-installed into a fresh project in CI",
  },
  {
    value: String(COMPONENT_PAGE_COUNT),
    label: "documented components, each with a live specimen and an agent brief",
  },
  {
    value: String(PATTERN_COUNT),
    label: "patterns for problems Filipino interfaces keep re-solving",
  },
  {
    value: String(ACTIVE_SYSTEM_COUNT),
    label: `${ACTIVE_SYSTEM_COUNT === 1 ? "system" : "systems"} in progress, the rest labeled proposals`,
  },
] as const;

export default function IntroductionOverviewPage() {
  return (
    <DocsArticle
      kicker="Introduction"
      title="Introduction"
      lede="Building better digital interfaces, with intention."
    >
      <figure className="not-typeset my-6 rounded-2xl bg-neutral-100 p-6 sm:p-10 dark:bg-neutral-800/40">
        <LogoMark size={60} />
        <p className="m-0 mt-6 font-display text-[42px] font-medium leading-none tracking-[-0.02em] text-neutral-900 sm:text-[56px] dark:text-neutral-50">
          Pilipinas Interface
        </p>
        <p className="m-0 mt-5 text-[12px] text-neutral-500 dark:text-neutral-400">
          <SiteByline />
        </p>
      </figure>

      <p>
        Pilipinas Interface is an independent, Philippines-first design and implementation system
        for digital builders. It is not an official government design system. {REGISTRY_ITEM_COUNT}{" "}
        components are the visible part, and the count is still growing. Underneath them sits what makes them
        behave the same way everywhere they are copied. Tokens, type, and spacing. Accessibility
        rules stated as numbers. Patterns for the situations a component alone cannot settle.
      </p>
      <p>
        It starts with Filipino builders and the conditions they ship under. Solved properly,
        those constraints produce foundations that travel anywhere. This page is that global
        picture. The Foundation overview, further down the sidebar, inventories what the project
        is built from.
      </p>

      <h2 id="the-canvas">The components, on one canvas</h2>
      <p>
        No screenshots. These are the actual registry components, rendered live, some of them
        working. Try the toggles.
      </p>

      {/* Breakout: wider than the article column, centered on it. Width accounts
          for the docs sidebar at lg so the canvas never pushes past the viewport. */}
      <div className="not-typeset relative left-1/2 my-8 w-[min(1120px,calc(100vw-2rem))] -translate-x-1/2 lg:w-[min(1120px,calc(100vw-19rem))]">
        <div className="rounded-3xl bg-[var(--surface-2)] p-5 ring-1 ring-black/[0.04] sm:p-8 dark:ring-white/[0.06]">
          <ComponentsCanvas registryCount={REGISTRY_ITEM_COUNT} />
        </div>
        <p className="m-0 mt-3 px-1 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
          Live registry components on one ground. The calendar, one-time code boxes, and accordion
          are static specimens. Everything else is the real item, installable with one command.{" "}
          <Link href="/docs/components">Browse the component catalog</Link>.
        </p>
      </div>

      <Diagram
        idPrefix="intro-system"
        label="Diagram: solid arrows run Foundations to Components to Patterns to Systems to Implementation. Dashed arrows return from Patterns, Systems, and Implementation to Components, and from Components to Foundations. Agent readiness reads the whole chain."
        caption="Solid edges are the build order. Dashed edges are the return trip, and they are the honest part: a pattern, a system, or a worked flow that cannot be built from what exists is how the next component gets admitted, and a component that needs an unstated rule sends work back to Foundations. Agent readiness reads the whole chain as structured context."
        source={`flowchart LR
  subgraph chain ["Build order"]
    F[Foundations] --> C[Components]
    C --> P[Patterns]
    P --> S[Systems]
    S --> I[Implementation]
    P -.-> C
    S -.-> C
    I -.-> C
    C -.-> F
  end
  chain -.-> A[Agent readiness]`}
        narrowSource={`flowchart TB
  subgraph chain ["Build order"]
    F[Foundations] --> C[Components]
    C --> P[Patterns]
    P --> S[Systems]
    S --> I[Implementation]
    P -.-> C
    S -.-> C
    I -.-> C
    C -.-> F
  end
  chain -.-> A[Agent readiness]`}
      />

      <div className="not-typeset my-6 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-neutral-200 py-5 lg:grid-cols-4 dark:border-neutral-800">
        {EVIDENCE.map((item) => (
          <div key={item.label}>
            <p className="m-0 font-display text-[28px] font-medium leading-none tabular-nums text-neutral-900 dark:text-neutral-100">
              {item.value}
            </p>
            <p className="m-0 mt-2 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">{item.label}</p>
          </div>
        ))}
      </div>

      <h2 id="who-it-is-for">Who it is for</h2>
      <p>
        Independent developers and small product teams building React products. Client work,
        internal tools, public-service flows, everyday applications. Filipino builders are the
        first audience the decisions are shaped for, because they are the people who hit the local
        constraints first. AI coding agents read this documentation too, and the structure is built
        so they can. They are a second reader, not the reason the writing exists.
      </p>

      <h2 id="where-to-go-next">Where to go next</h2>
      <ul>
        <li>
          <Link href="/docs/introduction/why-it-exists">Why it exists</Link> explains the problem
          underneath the project, and why cheaper code generation makes shared conventions worth
          more, not less.
        </li>
        <li>
          <Link href="/docs/introduction/how-it-works">How it works</Link> walks the four layers and
          the two supports, with the boundary each one keeps.
        </li>
        <li>
          <Link href="/docs/introduction/design-philosophy">Design philosophy</Link> states the
          seven principles that settle arguments a component cannot.
        </li>
        <li>
          <Link href="/docs/foundations/installation">Installation</Link> covers the three starting
          points, from an existing project to a manual copy.
        </li>
      </ul>
    </DocsArticle>
  );
}
