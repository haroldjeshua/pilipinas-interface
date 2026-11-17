import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";

export const metadata: Metadata = {
  title: "Patterns",
};

export default function PatternsIndexPage() {
  return (
    <DocsArticle
      kicker="Patterns"
      title="Patterns"
      lede="Solutions to problems Filipino products keep re-solving: address inputs, bilingual labels, multi-step service flows; composed from the components registry, not built from scratch each time."
    >
      <ul>
        <li>
          <Link href="/docs/patterns/ph-address-input">Location Selector</Link>: PSGC-aware
          cascading address input, Filipino-first, consumer-injected PSA data. Delivers{" "}
          <code>@pilipinas/location-selector</code>.
        </li>
        <li>
          <Link href="/docs/patterns/government-id-input">Government ID Input</Link>: nine IDs with
          per-type inline validation and Filipino-first hints. Delivers{" "}
          <code>@pilipinas/government-id-input</code>.
        </li>
      </ul>
      <p>In the queue, influenced by real Philippine-service surface areas:</p>
      <ul>
        <li>Government ID input; format validation for SSS, PhilHealth, UMID and friends.</li>
        <li>Bilingual field labels; Tagalog/English parallels without cognitive doubling.</li>
        <li>Multi-step service flow; application wizard for e-services with resume and draft.</li>
      </ul>
      <p>
        Each pattern is drafted from a research note before it is built. When a pattern lands, it
        lands as a documented registry block you can install.
      </p>
    </DocsArticle>
  );
}
