import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";
import { Diagram } from "../diagram";
import { HowItWorks } from "../../foundations/get-started/how-it-works";

export const metadata: Metadata = { title: "How It Works" };

export default function HowItWorksPage() {
  return (
    <DocsArticle
      kicker="Introduction"
      title="How It Works"
      lede="From shared foundations to working interfaces."
    >
      <p>
        The <Link href="/docs/introduction">Overview</Link> draws the chain. This page gives each
        layer a job description and a refusal. A layer that refuses nothing ends up doing
        everything badly.
      </p>

      <h2 id="foundations">Foundations decide once</h2>
      <p>
        Foundations are the shared decisions. <Link href="/docs/foundations/colors">Colors</Link>{" "}
        names roles, not raw values. A component reads <code>--surface-3</code>, never a hex code,
        so one edit in the token file restyles every screen that copied the component in.{" "}
        <Link href="/docs/foundations/typography">Typography</Link> does the same for type.{" "}
        <Link href="/docs/foundations/accessibility">Accessibility</Link> states its floors as
        numbers. Contrast you can measure. Focus you can see. Motion you can refuse.
      </p>
      <p>
        Foundations render nothing. That is the point. They are the part of the system a builder
        changes deliberately, knowing the blast radius.
      </p>

      <h2 id="components">Components carry the behavior</h2>
      <p>
        A component turns foundation decisions into one reusable block. Variants. States. Keyboard
        behavior. A written contract that says what the component owns and what layout stays yours.
        Copy in <Link href="/docs/components/field">Field</Link> and the label, description, and
        error wiring come with it, connected through <code>aria-describedby</code> before you type a
        line.
      </p>
      <p>
        Components ship as source through the shadcn registry, never as an npm dependency. The file
        lands in your repository. You can read it, change it, delete it. Admission stays strict for
        a reason. A new item needs one sentence first. Why would a Filipino builder's product need
        this in their next release? No sentence, no merge.
      </p>

      <h2 id="patterns">Patterns solve the situation</h2>
      <p>
        Components own behavior. Patterns own problems. A pattern composes components into an
        answer for a recurring situation, and carries what no single component can. The rationale.
        The failure modes. The contract your data has to satisfy before the pattern can work.
      </p>
      <p>
        The <Link href="/patterns/ph-address-input">address cascade</Link> is the clearest case.
        Regions ship bundled. Provinces, cities, and barangays never do. The consumer injects PSA
        data, the labels default to Filipino, and a stage announcement tells screen reader users
        which level just changed. None of that belongs inside a generic select. All of it belongs
        in the pattern.
      </p>

      <h2 id="systems">Systems speak in one voice</h2>
      <p>
        A system takes the same foundations, components, and patterns and expresses them for one
        sector or institution. Type voices change. Register changes. Token deltas get declared in
        the open, not smuggled in through overrides.
      </p>
      <p>
        OP PH is the first system and it is still in progress. It inherits the shared base, adapts
        it, and disclaims any agency affiliation. The other sector directions stay proposals until
        they earn a route. Read <Link href="/systems">Systems</Link> for what is live and what is
        not. The distinction is labeled on the page, not buried in a footnote.
      </p>

      <h2 id="specimens">The four layers, specimen by specimen</h2>
      <p>
        Each preview below is the real layer doing its one job. Switch the foundation preview
        between light and dark, press the component to see its loading state, fill the pattern
        with your own address data, and watch the system redress the same card without touching
        the component underneath.
      </p>
      <HowItWorks />

      <h2 id="the-stack">What actually runs under a screen</h2>
      <p>
        The stack is deliberately boring. React 19 and Next.js 16 on the consumer side. Tailwind
        CSS v4. Base UI primitives under the interactive components. One icon set behind slots, so
        glyphs stay consistent without a second library sneaking in.
      </p>

      <Diagram
        idPrefix="how-stack"
        label="Diagram: The shadcn CLI copies registry items into a consumer project. Components sit on Base UI primitives and Keyline icons, and read semantic tokens from the project's stylesheet."
        caption="The delivery stack. Registry JSON is generated from source in this repository, copied into the consumer project, and compiled there. Nothing is fetched at runtime."
        source={`flowchart TB
  subgraph consumer ["Consumer project"]
    cli["shadcn CLI\nadd item"] --> src["Source copy\ncomponents/ui + @pilipinas/core"]
    src --> app["Your screen"]
  end
  reg["Registry JSON\npublic/r/*.json"] --> cli
  base["Base UI primitives"] --> src
  icons["Keyline icons\nbehind slots"] --> src
  css["Semantic tokens\nglobals.css"] --> app`}
      />

      <h2 id="implementation">Implementation is the path, not an afterthought</h2>
      <p>
        Between this site and a working screen sits a short, fixed path. Register the namespace
        once. Add an item. Read the file you now own. Then verify, with{" "}
        <code>npx tsc --noEmit</code> and <code>npx next build</code>. Every item passes that loop
        in a fresh project in CI before it ships. The <Link href="/implementation">worked flows</Link>{" "}
        are built only from registry items, so the example you read is the path you take.
      </p>

      <h2 id="agent-integration">Agents get the same map, in structured form</h2>
      <p>
        Agents helping with a build read the same decisions through structured channels.{" "}
        <code>SKILL.md</code> maps every registry item to its job and is checked against the
        registry on each run, so the map cannot quietly rot. Per-component guidance travels with
        each docs page. TypeScript definitions state which props exist and which combinations are
        invalid.
      </p>
      <p>
        Two honest limits belong here. There is no MCP server today. The{" "}
        <Link href="/docs/resources/mcp">MCP page</Link> says so plainly and asks nobody to plan
        around one. And CLI tooling beyond the shadcn install flow is future scope, not a shipped
        feature. Structure first. Distribution later, if a concrete need shows up.
      </p>
    </DocsArticle>
  );
}
