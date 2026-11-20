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
        In the stable 3Q 2026 release (data as of 30 September 2026): 18 regions, 82 provinces,
        149 cities (33 highly urbanized and 116 other), 1,493 municipalities and 42,010 barangays.
      </p>
      <p>
        Current PSGC codes are <strong>10-digit numeric</strong>: a 2-digit region, 3-digit
        province, 3-digit city/municipality and 2-digit barangay. Older 9-digit correspondence
        codes still appear in legacy exports, which is why a cascade should store codes as strings
        and compare them exactly rather than trimming digits. The hierarchy travels inside the code,
        which makes it sortable and verifiable in one value.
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
      <p className="text-[12px] text-neutral-500">
        Sources: initial-vision, content/research/04-ph-address-structure.mdx (2026-06-16, status
        draft); PSA PSGC 3Q 2026 release, published 12 October 2026.
      </p>
    </DocsArticle>
  );
}
