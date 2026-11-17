import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { LocationSelectorDemo } from "./demo";

export const metadata: Metadata = {
  title: "Location Selector",
};

export default function PhAddressInputPage() {
  return (
    <DocsArticle
      kicker="Patterns"
      title="Location Selector"
      lede="Every Philippine service rebuilds the same region → province → city/municipality → barangay cascade. This pattern ships it once, Filipino-first, with the data it needs to stay honest."
    >
      <h2>Live example</h2>
      <p className="text-[13px] text-neutral-500 dark:text-neutral-400">
        The demo below runs on a small illustrative subset. Real data never ships bundled; inject
        your PSA export.
      </p>
      <div className="not-typeset my-5">
        <LocationSelectorDemo />
      </div>
      <div className="not-typeset my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/location-selector" />
      </div>

      <h2>The problem</h2>
      <p>
        Every Philippine digital service needs an address input, and every team rebuilds it with a
        different dataset, different failure modes and different staleness. There is no canonical
        open-source PSGC-aware address input. This pattern is that input; designed as reference
        implementations meant to be copied and adapted, not a package you extend.
      </p>

      <h2>What it handles for you</h2>
      <ul>
        <li><strong>Region order.</strong> NCR first, then regions alphabetically; not the naive alphabetical order that buries a quarter of the population under &quot;N&quot;.</li>
        <li><strong>Duplicate names.</strong> Level-suffixed labels (<code>City</code>, <code>Province</code>) disambiguate &quot;Cebu&quot;-style overlap; barangay filters by parent so 42 Poblacions stay reachable.</li>
        <li><strong>Filipino-first labels.</strong> <code>lang=&quot;fil&quot;</code> by default; &quot;Rehiyon, Lalawigan, Lungsod/Bayan, Barangay&quot;; pass <code>lang=&quot;en&quot;</code> or your own <code>labels</code>.</li>
        <li><strong>Mobile.</strong> Combobox with search-within-list, not a raw <code>&lt;select&gt;</code> of 42,000 items.</li>
        <li><strong>Screen reader path.</strong> Every cascade step is a labeled combobox; an <code>aria-live=&quot;polite&quot;</code> region announces the current stage; parent-selected children filter before they render.</li>
        <li><strong>Data currency.</strong> A <code>dataCurrency</code> string surfaces under the cascade; treat stale PSGC data as a bug, not a tradeoff.</li>
      </ul>

      <h2>Inject your own data</h2>
      <p>Regions are bundled (they are stable). Everything below region level is an injected <code>data</code> prop:</p>
      <pre className="scroll-fade-x overflow-x-auto rounded-lg border border-black/[0.06] bg-neutral-50 p-4 text-[12px] leading-5 dark:border-white/[0.06] dark:bg-neutral-900"><code>{`import { LocationSelector, type PsgcEntry } from "@/components/ui/location-selector";
import psaExport from "./psa-psgc-2026-Q1.json"; // your verified PSA dump

// Shape: { code, name, level: "province" | "city" | "barangay", parentCode }
const data: PsgcEntry[] = psaExport;

<LocationSelector data={data} dataCurrency="2026-Q1" onChange={console.log} />`}</code></pre>
      <p>
        The authoritative source is the PSA PSGC master list (updated quarterly; psa.gov.ph).
        Community mirrors exist but must be reconciled against the PSA release before shipping —
        a stale barangay list is worse than none. The component never invents below-region rows.
      </p>

      <h2>Validation and output</h2>
      <p>
        Emit the full PSGC codes via <code>onChange</code> (structured, sortable, filterable).
        Street-level detail stays an unstructured text field after the barangay step; validating
        arbitrary addresses beyond the cascade is deliberately out of scope.
      </p>

      <h2>References</h2>
      <p>
        Built from the project&apos;s research note 04; <em>Philippine Address Structure: PSGC,
        Common Failure Modes, and Input UX</em> (2026-06-16); and the pattern proposal in the
        archived phase docs. Codes are 9-digit numeric; the hierarchy is Region (Rehiyon) →
        Province (Lalawigan) → City/Municipality (Lungsod/Bayan) → Barangay.
      </p>
      <p>
        Other patterns: <Link href="/docs/patterns">Patterns index</Link>. If a pattern you need is
        missing, that is a gap in this project; open an issue.
      </p>
    </DocsArticle>
  );
}
