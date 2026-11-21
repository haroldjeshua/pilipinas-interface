import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";
import { ExpressionGallery } from "./gallery";

export const metadata: Metadata = {
  title: "Expressions",
};

export default function ExpressionsPage() {
  return (
    <DocsArticle
      kicker="Foundation"
      title="Expressions"
      lede="Themes, cultural studies, sector overlays and the rules that turn a palette into a coherent expression. Explore the studies below, then see where the idea goes next: Systems."
    >
      <h2 id="what-is-an-expression">What is an expression</h2>
      <p>
        The neutral PH-INT baseline stays the same for every install: surface ladder, type scale,
        motion and components. An expression adds a deliberate layer of meaning or atmosphere on
        top, using CSS custom properties scoped to a subtree. It is not a second design system, a
        literal flag recoloring, or one agency&apos;s brand guide.
      </p>
      <p>
        It is different from the header preferences, which change presentation for one person, and
        from a <Link href="/systems">system</Link>, which dresses the same components for one
        doorway with tokens, tone, rules and scenes. An expression is a reusable language. A system
        is a coherent whole in one context.
      </p>

      <h2 id="explore">Explore the studies</h2>
      <p>
        Switch between cultural palettes, sector overlays and the structure of a custom expression.
        Cultural and sector studies are historical references: they were never shipped as tokens.
        Click any swatch to copy its value.
      </p>
      <ExpressionGallery />

      <h2 id="themes">Themes: the three-layer idea</h2>
      <p>
        The early theme work established a discipline that the Foundations still follow. Values are
        declared once as primitives, mapped to roles, then remapped by mode. A dark appearance never
        rewrites a primitive.
      </p>
      <div className="not-typeset my-4 overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800">
        {[
          {
            layer: "Primitives",
            detail: "Raw values: color ramps, spacing, type, radii, motion.",
            now: "Now the token blocks in Colors, Typography and Layout & Spacing.",
          },
          {
            layer: "Semantic",
            detail: "Role mappings: surface, text, border, accent, status.",
            now: "Now the semantic tokens every component reads.",
          },
          {
            layer: "Mode override",
            detail: "Dark remaps semantic roles; primitives stay unchanged.",
            now: "Now the .dark block and the appearance preference.",
          },
        ].map((row, index) => (
          <div
            key={row.layer}
            className={`grid gap-2 p-4 ${index > 0 ? "border-t border-neutral-200 dark:border-neutral-800" : ""} md:grid-cols-[130px_1fr_1fr] md:gap-6`}
          >
            <p className="m-0 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">{row.layer}</p>
            <p className="m-0 text-[12px] leading-5 text-neutral-600 dark:text-neutral-400">{row.detail}</p>
            <p className="m-0 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">{row.now}</p>
          </div>
        ))}
      </div>
      <p>
        The guiding rule was <strong>tokens, not components</strong>: CSS custom properties compose
        across frameworks, teach meaning through naming, and stay forkable. Cultural grounding was
        meant to read as traceable decisions rather than decoration, and every text-on-background
        pair was checked against the outdoor contrast floors in{" "}
        <Link href="/research/02-contrast">Research 02</Link>.
      </p>

      <h2 id="cultural-themes">Cultural themes</h2>
      <p>
        Early cultural themes were nature-and-heritage studies. Amihan, Dagat and Narra are shown in
        the gallery: monsoon, sea and national tree. Their palettes were explicitly illustrative,
        showing a direction rather than final token values. Habagat, Sampaguita, Palay, Mayon,
        Kawayan, Sierra and Taal were also studied. None shipped.
      </p>
      <p>
        A Baybayin-direction page existed as a concept, but no values were implemented. It belongs
        to research, not to the theme catalog, until someone can answer the admission checks with
        evidence.
      </p>

      <h2 id="sector-themes">Sector themes</h2>
      <p>
        Sector overlays were planned as researched foundations for specific domains, not branding
        kits. The early CSS re-filed only brand, status and focus tokens; it never touched surfaces,
        typography or motion. Healthcare, agriculture and education were the three concrete studies.
        They remain references in the gallery, not installable themes.
      </p>

      <h2 id="custom-themes">Building a custom expression</h2>
      <p>
        There is no custom-theme engine on main. When one is justified, it must keep the same
        boundaries: primitives are declared once, semantic roles are mapped from them, and a mode
        override remaps roles only. Scope the result to a subtree so the rest of the application
        keeps the neutral baseline.
      </p>
      <p>
        The gallery lists the five admission checks. A palette that cannot answer them is a mood
        board, not an expression. In particular, a flag recoloring is not cultural grounding, and a
        single organization&apos;s brand guide is not a reusable language.
      </p>

      <h2 id="systems">How this becomes a System</h2>
      <p>
        An expression gives a domain shared vocabulary. A <Link href="/systems">system</Link> takes
        the next step: it expresses a whole doorway with scoped deltas, tone and composed scenes.
        The six proposed systems are expressions of the base components, not forks of them.
      </p>
      <div className="not-typeset my-4 overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800">
        {[
          {
            label: "Early theme package",
            role: "Token architecture and contrast research",
            state: "Retired; the three-layer discipline lives in the Foundations.",
          },
          {
            label: "Cultural studies",
            role: "Nature-and-heritage palette directions",
            state: "Illustrative references. No shipped tokens.",
          },
          {
            label: "Sector studies",
            role: "Domain-specific brand and status re-filing",
            state: "Illustrative overlays. No registry items.",
          },
          {
            label: "Systems",
            role: "Cohesive context: tokens, tone, rules and scenes",
            state: "Six proposed directions, each a delta on the same registry components.",
          },
        ].map((row, index) => (
          <div
            key={row.label}
            className={`grid gap-2 p-4 ${index > 0 ? "border-t border-neutral-200 dark:border-neutral-800" : ""} md:grid-cols-[150px_1fr_1fr] md:gap-6`}
          >
            <p className="m-0 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">{row.label}</p>
            <p className="m-0 text-[12px] leading-5 text-neutral-600 dark:text-neutral-400">{row.role}</p>
            <p className="m-0 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">{row.state}</p>
          </div>
        ))}
      </div>
      <p>
        A system dossier shows this concretely: PhilSys declares its own accent and surface deltas,
        then composes registry components inside those tokens. See its{" "}
        <Link href="/systems/philsys/foundations/color">color delta</Link> and{" "}
        <Link href="/systems/philsys/foundations/motion">motion delta</Link> for how a context
        stays recognisable without rebuilding the components.
      </p>

      <h2 id="related">Related</h2>
      <p>
        The underlying state vocabulary is in{" "}
        <Link href="/docs/foundations/states">States &amp; Feedback</Link>; base status hues and
        accent tokens are in <Link href="/docs/foundations/colors">Colors</Link>. When a coherent
        direction needs scenes and rules, continue to <Link href="/systems">Systems</Link>.
      </p>
    </DocsArticle>
  );
}
