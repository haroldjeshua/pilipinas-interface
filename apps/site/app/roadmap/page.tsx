import type { Metadata } from "next";
import Link from "next/link";
import { RoadmapLifeline, type RoadmapMilestone } from "@/components/roadmap-lifeline";
import { Badge } from "@/components/ui/badge";
import { Card, CardAction, CardDescription, CardGroup, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Roadmap",
  description:
    "Where Pilipinas Interface is headed: released work, what is in progress, and the essential components and systems planned next.",
};

const MILESTONES: readonly RoadmapMilestone[] = [
  {
    title: "Foundations, 40+ components, Patterns & Research",
    body: "The base taxonomy ships today: semantic tokens and surfaces, the registry component set, researched patterns (address, IDs, receipts) and the research notes behind them.",
    state: "done",
    href: "/docs",
    hrefLabel: "Read the docs",
  },
  {
    title: "OP PH flagship System study",
    body: "The first contextual System: full study, foundations and a working implementation, kept separate as study vs build. Its polish continues in its own track.",
    state: "done",
    href: "/systems/op-ph",
    hrefLabel: "Open the study",
  },
  {
    title: "Address pattern that works out of the box",
    body: "The staged-sheet address picker (one summary field, step rail, per-level search) backed by a real PSGC dataset per region, plus the inline cascade variant with the NCR province step correctly skipped.",
    state: "now",
    href: "/patterns/ph-address-input",
    hrefLabel: "Try the pattern",
  },
  {
    title: "Systems roster by public recognition",
    body: "SSS joins PhilSys, PhilHealth and Pag-IBIG as coming-soon studies, ordered by how widely Filipinos actually meet them. One roster feeds the gallery, this roadmap and the planned gov.ph directory.",
    state: "now",
    href: "/systems",
    hrefLabel: "See the roster",
  },
  {
    title: "Navigation patterns: header stages, nested sheet, gov.ph grid",
    body: "Default / floating / floating-divided headers pattern-ized, a nested side-panel sheet for responsive menus, and a grid command menu for PH government websites. A verified site list comes first before real data ships.",
    state: "next",
    href: "/patterns/navigation",
    hrefLabel: "Preview the demos",
  },
  {
    title: "MCP server & CLI tooling",
    body: "Agent-facing access to the registry and docs, marked Soon in the sidebar until the contracts are ready to be promised.",
    state: "next",
  },
  {
    title: "More System studies",
    body: "SSS deepened from roster entry to full study, then the remaining roster (DFA, LTO, DSWD) one institution at a time. Contributed, per the Systems guide, not just maintained here.",
    state: "later",
    href: "/systems/contribute",
    hrefLabel: "Create a System study",
  },
  {
    title: "Showcase of project ideas",
    body: "Community concepts worth building, starting with a Filipino Archive direction, collected openly so builders can adopt, adapt or answer them.",
    state: "later",
    href: "/showcase",
    hrefLabel: "Browse project ideas",
  },
] as const;

const ESSENTIALS = [
  { name: "Site Header pattern", note: "Default, floating and floating-divided stages. Demo exists in Patterns. Registry component pending.", href: "/patterns/navigation" },
  { name: "Gov.ph directory grid", note: "Searchable grid of government websites; blocked on a verified list with clear logo usage.", href: "/patterns/navigation" },
  { name: "Nested sheet navigation", note: "Multi-layer drill-in sheet for responsive menus; composition pattern over Sheet + Accordion.", href: "/patterns/navigation" },
  { name: "MCP server", note: "Marked Soon in the docs sidebar.", href: "/docs/resources/mcp" },
  { name: "CLI tooling", note: "Marked Soon in the docs sidebar.", href: "/docs/resources/cli" },
] as const;

export default function RoadmapPage() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 pb-20 pt-14 sm:px-10 sm:pt-20 lg:px-16">
      <div className="grid gap-8 border-b border-border pb-10 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="m-0 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Resources
          </p>
          <h1 className="mt-3 font-display text-[clamp(3rem,7vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.03em] text-foreground [text-wrap:balance]">
            Roadmap
          </h1>
        </div>
        <p className="m-0 max-w-[52ch] text-[15px] leading-7 text-muted-foreground">
          One lifeline for the project: released, in progress, next, later, in that order, with
          nothing below marked done until it is. Coming-soon entries never carry a fake route.
        </p>
      </div>

      <div className="grid gap-14 pt-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <RoadmapLifeline milestones={MILESTONES} />

        <aside aria-labelledby="essentials">
          <h2 id="essentials" className="m-0 text-[17px] font-semibold text-foreground">
            Essential components planned
          </h2>
          <div className="mt-4">
            <CardGroup separated border="outlined">
              {ESSENTIALS.map((item) => (
                <Card key={item.name} href={item.href} label={item.name}>
                  <CardHeader>
                    <CardTitle>{item.name}</CardTitle>
                    <CardAction>
                      <Badge color="gray">Coming soon</Badge>
                    </CardAction>
                    <CardDescription>{item.note}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </CardGroup>
          </div>
          <p className="mt-6 text-[13px] leading-5 text-muted-foreground">
            Internal working notes live in the project backlogs; this page is the public,
            presentable cut. Disagree with the order?{" "}
            <Link href="/contribute" className="font-medium text-foreground underline underline-offset-4">
              Contribute where you are
            </Link>
            .
          </p>
        </aside>
      </div>
    </div>
  );
}
