import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";

export const metadata: Metadata = {
  title: "Get Started",
};

export default function GetStartedPage() {
  return (
    <DocsArticle
      kicker="Foundation"
      title="Get Started"
      lede="What this is, what it asks of your project, and where the setup steps live."
    >
      <h2 id="what-it-is">What this is</h2>
      <p>
        Pilipinas Interface ships source, not a package. The shadcn CLI copies each component and
        its shared runtime into your project under <code>@/</code>, where you can read and change
        them. Components build on Base UI primitives and one slot-based icon set. Nothing is
        fetched at runtime, and there is no Pilipinas Interface dependency in your{" "}
        <code>package.json</code> after the install.
      </p>

      <h2 id="components-patterns">Components and patterns</h2>
      <p>
        Components own behaviour: one reusable block, its variants, states and accessibility
        contract. Patterns own problems: they compose components (and foundations) into a solution
        for a recurring interface situation, and they carry the parts a component cannot. The
        decision rationale, the failure modes, and the output contract your data must satisfy.
      </p>
      <p>
        If you are reaching for a component to solve a situation ("a PSGC address", "a resumable
        application"), start from the pattern. If you already know the block you need, install the
        component. A pattern never reinvents a component, and a system never reinvents either.
        Systems express the same blocks and patterns in one institution's voice. The{" "}
        <Link href="/docs/introduction/how-it-works">layer walkthrough</Link> in the Introduction
        shows each layer with a live specimen.
      </p>

      <h2 id="installation">Installation</h2>
      <p>
        Setup depends on what you already have: an initialized project, a blank folder, or a
        preference for copying files by hand. The <Link href="/docs/foundations/installation">Installation</Link>{" "}
        page walks all three starting points end to end, then verifies the result with a clean
        type-check and build. Requirements in brief: React 19, Next.js 16, Tailwind CSS v4, and the{" "}
        <code>@/</code> path alias.
      </p>

      <h2 id="next">Next</h2>
      <p>
        Read the foundations the copied files depend on.{" "}
        <Link href="/docs/foundations/colors">Colors</Link> and{" "}
        <Link href="/docs/foundations/typography">Typography</Link> first. The{" "}
        <a href="/docs/registry">registry</a> lists every item and its constraints. When the work
        gets specific to a Philippine context, start from <Link href="/patterns">Patterns</Link>.
        When it needs a sector voice, look at <Link href="/systems">Systems</Link>.
      </p>
    </DocsArticle>
  );
}
