import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";

export const metadata: Metadata = {
  title: "Philippine Address Structure",
};

export default function Research04PsgcPage() {
  return (
    <DocsArticle
      kicker="Research"
      title="Philippine Address Structure"
      lede="PSGC mechanics, the failure modes of public-geography dropdowns, and what a cascade must do to survive the 42 Poblacions."
    >
      <h2>The four levels</h2>
      <p>
        Region (Rehiyon) → Province (Lalawigan) → Municipality/City (Bayan/Lungsod) → Barangay.
        ~42,000 barangays; ~1,488 municipalities and 149 cities (as of 2026 PSA data); 82 provinces;
        17 regions.
      </p>
      <p>
        PSGC codes are <strong>9-digit numeric</strong>. Region occupies 2 digits, province the next
        2 (0100–9900 style within the region), municipality the next 3, barangay the last 2. The
        hierarchy travels inside the code, which is what makes it sortable and verifiable in one
        integer.
      </p>

      <h2>Failure modes worth never re-shipping</h2>
      <ul>
        <li><strong>Stale data.</strong> PSGC changes quarterly; 2015-era lists orphan new barangays and misclassify reclassified cities. A published <code>dataCurrency</code> is mandatory.</li>
        <li><strong>Ambiguous names.</strong> 42+ &quot;Poblacion&quot; barangays. Options must always disambiguate: parent municipality alongside the barangay name.</li>
        <li><strong>Wrong order.</strong> Alphabetical buries the majority-population region under &quot;N&quot;. NCR first, then regions alphabetically, not alphabetically from the top.</li>
        <li><strong>Select soup.</strong> 82 provinces in a &lt;select&gt; on a 400-nit phone is a failure mode. Use search-within-autocomplete.</li>
        <li><strong>No Filipino labels.</strong> &quot;Rehiyon / Lalawigan / Lungsod-Bayan / Barangay&quot; are the familiar terms; English-only adds cognitive load.</li>
        <li><strong>Unverified mirrors.</strong> Community mirrors (e.g., psgc.gitlab.io) lag the PSA master list; treat PSA quarterly releases as canonical.</li>
      </ul>

      <h2>What shipped from this note</h2>
      <ul>
        <li><Link href="/patterns/ph-address-input">Address &amp; Location</Link>; the cascade, Filipino-first, regions bundled, data consumer-injected, <code>dataCurrency</code> label and live-region stage announcements.</li>
      </ul>

      <h2>Cited by</h2>
      <ul>
        <li><Link href="/patterns/ph-address-input">Address &amp; Location</Link>; the design rules here are its acceptance contract.</li>
        <li><Link href="/implementation/scholarship-application">Scholarship Application</Link>; demonstrates the cascade in a service flow.</li>
        <li><Link href="/research/05-service-flows">05; Service Flow UX</Link>; the flow-level context these inputs must live in.</li>
      </ul>
      <p className="text-[12px] text-neutral-500">Source: initial-vision, content/research/04-ph-address-structure.mdx (2026-06-16, status draft).</p>
    </DocsArticle>
  );
}
