import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUTurnLeft } from "@keyline-icons/react";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { AddressCompositionDemo } from "./composition-demo";
import { LocationSelectorDemo } from "./demo";

export const metadata: Metadata = {
  title: "Address & Location",
};

export default function PhAddressInputPage() {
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
      title="Philippine Address & Location"
      lede="A Philippine address is a PSGC decision wrapped in optional local detail. This pattern defines how the cascade, the free-form lines and the stored codes fit together across services."
    >
      <h2>Live example: the staged sheet</h2>
      <p className="text-[13px] text-neutral-500 dark:text-neutral-400">
        The form carries one summary field; the cascade happens in a sheet with a step rail and
        per-level search. This is the shape local e-commerce, fintech and delivery flows already use.
        Data is the community PSGC mirror (psgc.gitlab.io, synced 2026-12-28), lazy-loaded per
        region; it lags the PSA masterlist and has no Negros Island Region entries yet. A real
        service injects a verified PSA export. Output keeps codes for storage and labels for reading.
      </p>
      {/* Breakout: wider than the article column, centered on it. Width accounts
          for the docs sidebar at lg so the demo never pushes past the viewport. */}
      <div className="not-typeset relative left-1/2 my-6 w-[min(1440px,calc(100vw-2rem))] -translate-x-1/2 lg:w-[min(1440px,calc(100vw-19rem))]">
        <div className="flex min-h-[75vh] items-stretch px-1 sm:px-0">
          <AddressCompositionDemo />
        </div>
      </div>
      <h2>Live example: the inline cascade</h2>
      <p className="text-[13px] text-neutral-500 dark:text-neutral-400">
        The same codes through the registry <code>LocationSelector</code>: every step stays visible,
        which suits desktop forms. Pick National Capital Region to see the province step skipped. NCR has no province level.
      </p>
      <div className="not-typeset my-6">
        <LocationSelectorDemo />
      </div>
      <div className="not-typeset my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/location-selector" />
      </div>

      <h2>Where this appears</h2>
      <p>
        Enrollment, permits, benefits, delivery and relief registration all ask for a location, but
        they do not all need the same depth. A national ID capture site needs the barangay. A
        delivery note may only need the city and a landmark. Deciding the required depth is part of
        the pattern, not an implementation detail left to each form.
      </p>

      <h2>Anatomy</h2>
      <ul>
        <li><strong>PSGC cascade.</strong> Region → province → city/municipality → barangay. Two sanctioned layouts: the staged sheet (one summary field, step rail, searchable lists, for touch and small screens) and the inline cascade, every step visible, for desktop forms. Later steps unlock only when their parent is chosen; NCR skips province.</li>
        <li><strong>Local detail.</strong> Address lines 1–2 and ZIP are free-form fields beside the cascade. They follow it, never replace it.</li>
        <li><strong>Data currency.</strong> The export date is visible beside the cascade. Stale geography is a defect, not a tradeoff.</li>
        <li><strong>Output.</strong> Codes for storage and filtering; labels for confirmation and printing.</li>
      </ul>

      <h2>Decisions grounded in research</h2>
      <ul>
        <li>NCR is first, then regions alphabetically. Plain alphabetical order buries the largest population region under &ldquo;N&rdquo;.</li>
        <li>Duplicate names are disambiguated with a level suffix; barangays are filtered by parent so the many Poblacions stay reachable.</li>
        <li>Search-within-list replaces a raw <code>&lt;select&gt;</code> of tens of thousands of entries.</li>
        <li>Filipino labels are the default. English is an opt-in <code>lang</code>, not a rewrite.</li>
        <li>The component never invents rows below region; data comes from a verified quarterly PSA release. Demos on this site use the community mirror dataset and say so. A demo that only shows fake "(illustrative)" rows teaches nothing.</li>
        <li>Province-less regions (NCR) collapse the cascade instead of showing an empty step.</li>
      </ul>

      <h2>Failure and recovery</h2>
      <p>
        A missing match is not an error to be silently swallowed. Keep the last valid parent intact,
        show the empty state with the plain-language label (&ldquo;Walang barangay / No barangays
        found&rdquo;), and let the person choose a different parent or continue with a marked
        incomplete address when the service allows it. On low-bandwidth or shared devices, save the
        resolved cascade after each step rather than at final submit; this follows the connectivity
        guidance in <a href="/research/01-context">Filipino Digital Context</a> and the recovery
        rules in <a href="/docs/foundations/states">States &amp; Feedback</a>.
      </p>

      <h2>Output contract</h2>
      <p>
        Emit the resolved PSGC codes as structured strings, the display labels separately, the
        optional free-form lines as entered, and the <code>dataCurrency</code> of the source export.
        Do not validate arbitrary street text beyond the cascade, and do not concatenate codes into
        a display address. Street-level verification belongs to the service that owns the address.
      </p>

      <h2>When to use and when not to</h2>
      <ul>
        <li>Use for any Philippine location where region through barangay is meaningful.</li>
        <li>Do not force a barangay when the service genuinely operates at city level; stop the cascade where the decision ends.</li>
        <li>Do not use this pattern for international addresses. Different hierarchies need a different pattern.</li>
        <li>Forming the cascade as a staged sheet on touch devices is the sanctioned mobile layout above. Do not stretch it into a multi-page wizard with unrelated fields mixed in.</li>
      </ul>

      <h2>Composition</h2>
      <p>
        Built from <a href="/docs/components/combobox">Combobox</a> for each cascade step,{" "}
        <a href="/docs/components/field">Field</a> for labels and descriptions, and the shared sizes
        from <a href="/docs/foundations/layout">Layout &amp; Spacing</a>. Empty results use the
        vocabulary in <a href="/docs/foundations/states">States &amp; Feedback</a>. The component
        itself is documented in the <Link href="/docs/components/combobox">Combobox</Link> related
        section and installed from the registry as <code>@pilipinas/location-selector</code>.
      </p>

      <h2>Research basis</h2>
      <p>
        Built from <Link href="/research/04-psgc">04; Philippine Address Structure</Link>, which
        records the four levels, 10-digit PSGC codes, stale-data and duplicate-name failure modes,
        and the NCR ordering rule. The flow-level context is in{" "}
        <Link href="/research/05-service-flows">05; Service Flow UX</Link>, and the cascade appears
        in a real flow at{" "}
        <Link href="/implementation/scholarship-application">Scholarship Application</Link>.
      </p>
      <p>
        Other patterns: <Link href="/patterns">Patterns index</Link>. If a pattern you need is
        missing, that is a gap in this project; open an issue.
      </p>
    </DocsArticle>
  );
}
