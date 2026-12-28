import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUTurnLeft } from "@keyline-icons/react";
import { DocsArticle } from "@/components/docs-article";
import { HeaderVariantsDemo, NestedSheetDemo, GovGridDemo } from "./demo";

export const metadata: Metadata = {
  title: "Navigation Patterns",
};

export default function NavigationPatternsPage() {
  return (
    <DocsArticle
      kicker={
        <Link
          href="/patterns"
          className="group inline-flex items-center gap-2 text-[13px] text-neutral-500 outline-none transition-colors hover:text-neutral-900 focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:text-neutral-400 dark:hover:text-neutral-100"
        >
          <ArrowUTurnLeft className="size-3.5" aria-hidden />
          <span>Back to patterns</span>
        </Link>
      }
      title="Header & Navigation"
      lede="How a site header evolves through default, floating and floating divided, how it collapses into a nested sheet on small screens, and how a government-directory grid hangs off it. Compositions of existing primitives, not new ones."
    >
      <h2>Header stages</h2>
      <p className="text-[13px] text-neutral-500 dark:text-neutral-400">
        Three sanctioned stages of the same bar. Floating stages take the system shape preference
        (sharp, rounded, pill) instead of inventing a per-header radius.
      </p>
      <div className="not-typeset my-6">
        <HeaderVariantsDemo />
      </div>

      <h2>Responsive entry: the nested side sheet</h2>
      <p className="text-[13px] text-neutral-500 dark:text-neutral-400">
        Layer 1 groups, layer 2 links, one sheet with back navigation. The desktop{" "}
        <Link href="/docs/components/navigation-menu">Navigation Menu</Link> stays the desktop
        pattern; this sheet is its small-screen counterpart, composed from{" "}
        <Link href="/docs/components/sheet">Sheet</Link>. Never a modal nested in a modal.
      </p>
      <div className="not-typeset my-6">
        <NestedSheetDemo />
      </div>

      <h2>Gov.ph grid directory</h2>
      <p className="text-[13px] text-neutral-500 dark:text-neutral-400">
        A left-side header trigger opens a searchable grid of agency cards. It composes the
        existing <Link href="/docs/components/dialog">Dialog</Link> and{" "}
        <Link href="/docs/components/avatar">Avatar</Link>. The app-wide{" "}
        <Link href="/docs/components/command-menu">Command Menu</Link> remains the one palette and
        the one shortcut. The directory below is sample data with initials in place of seals; a
        shipped version needs a verified site list (see the{" "}
        <Link href="/roadmap">roadmap</Link>).
      </p>
      <div className="not-typeset my-6">
        <GovGridDemo />
      </div>

      <h2>Decisions</h2>
      <ul>
        <li><strong>Stages, not skins.</strong> Default → floating → floating divided changes layout and grouping only; color, type and shape stay system tokens.</li>
        <li><strong>One sheet, two layers.</strong> Drill-in state lives inside a single Sheet. Nesting a second modal breaks focus return and is not sanctioned.</li>
        <li><strong>Grid over list for directories.</strong> Recognizing an agency by its mark is faster than reading rows. But marks need rights and verification, hence initials until then.</li>
        <li><strong>Never a second palette.</strong> The gov.ph grid is a header-triggered dialog. Two competing Cmd+K menus is an anti-pattern in the Command Menu guidance.</li>
      </ul>

      <h2>Research basis &amp; related</h2>
      <p>
        Built on the <Link href="/docs/components/navigation-menu">Navigation Menu</Link>,{" "}
        <Link href="/docs/components/sheet">Sheet</Link>,{" "}
        <Link href="/docs/components/dialog">Dialog</Link> and{" "}
        <Link href="/docs/components/avatar">Avatar</Link> contracts, and the shape system in{" "}
        <Link href="/docs/foundations/radius">Radius</Link>. The OP PH study is the reference
        implementation context. See <Link href="/systems/op-ph">Systems · OP PH</Link>. Other
        patterns: <Link href="/patterns">Patterns index</Link>.
      </p>
    </DocsArticle>
  );
}
