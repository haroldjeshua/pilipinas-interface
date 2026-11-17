import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";

export const metadata: Metadata = {
  title: "Research",
};

export default function ResearchIndexPage() {
  return (
    <DocsArticle
      kicker="Research"
      title="Research"
      lede="The assumptions behind the design system, written down before they became components. Every note on this page was authored by the project; none of them got promoted through a community gate, they just happened to be true for the audience."
    >
      <ul>
        <li><Link href="/docs/research/01-context">01; Filipino Digital Context</Link>: budget Android, 5.5"–6.4" screens, variable LTE, high data cost. The baseline every token is measured against.</li>
        <li><Link href="/docs/research/02-contrast">02; Color &amp; Contrast</Link>: outdoor readability on 400–500 nit displays; the floors WCAG never wrote for jeepney terminals.</li>
        <li><Link href="/docs/research/03-typography">03; Multilingual Typography</Link>: Filipino runs 6–8 characters per word on average; line-height, measure and caps were re-derived, not inherited.</li>
        <li><Link href="/docs/research/04-psgc">04; Philippine Address Structure</Link>: PSGC mechanics and the five failure modes of public-geography dropdowns.</li>
        <li><Link href="/docs/research/05-service-flows">05; Service Flow UX</Link>: five stages, save-and-resume as survival, no trapping wizards, ever.</li>
      </ul>
      <p>
        Notes cite each other; components cite notes; you can walk from a registry install back to
        the raw measurement. If a note contradicts behavior you see on this site, the note is
        almost certainly behind; open an issue.
      </p>
      <p className="text-[12px] text-neutral-500">Ported from initial-vision (content/research/) on 2026-11-17. Statuses flipped to read-only; edit via pull request, not in-place.</p>
    </DocsArticle>
  );
}
