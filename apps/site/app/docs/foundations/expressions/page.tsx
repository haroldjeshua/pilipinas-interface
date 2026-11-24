import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";
import { ExpressionGallery } from "./gallery";

export const metadata: Metadata = { title: "Expressions" };

export default function ExpressionsPage() {
  return (
    <DocsArticle
      kicker="Foundation"
      title="Expressions"
      lede="Theme studies, accessible palettes, and the path from a colour idea to a System."
    >
      <h2 id="what-is-an-expression">What an expression is</h2>
      <p>
        Pilipinas Interface keeps one neutral base. An expression adds CSS variables in a subtree. It is not a
        new component library, a flag recoloring, or an agency brand guide.
      </p>
      <p>
        Header preferences change one person&apos;s view. A <Link href="/systems">system</Link>{" "}
        dresses components for one doorway. An expression is a reusable colour language.
      </p>

      <h2 id="explore">Explore the studies</h2>
      <p>
        Pick a view. Cultural and sector studies are historical references, not shipped tokens.
        Click a swatch to copy its value.
      </p>
      <ExpressionGallery />
      <p className="text-[12px] text-neutral-500">
        Contrast is measured against each study&apos;s own ground. Narra&apos;s original gold ink
        measured 1.27:1, so the gallery darkens that swatch for text.
      </p>

      <h2 id="themes">The three-layer idea</h2>
      <div className="not-typeset my-4 overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800">
        {[
          { layer: "Primitives", detail: "Raw ramps, spacing, type, radii, motion.", now: "Colors, Typography, Layout & Spacing." },
          { layer: "Semantic", detail: "Roles mapped from primitives.", now: "Tokens components read today." },
          { layer: "Mode override", detail: "Dark remaps roles, not primitives.", now: "The .dark block and appearance preference." },
        ].map((row, index) => (
          <div key={row.layer} className={`grid gap-2 p-4 ${index > 0 ? "border-t border-neutral-200 dark:border-neutral-800" : ""} md:grid-cols-[120px_1fr_1fr] md:gap-6`}>
            <p className="m-0 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">{row.layer}</p>
            <p className="m-0 text-[12px] leading-5 text-neutral-600 dark:text-neutral-400">{row.detail}</p>
            <p className="m-0 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">{row.now}</p>
          </div>
        ))}
      </div>
      <p>
        Keep values in one place. Name them by role. Check every text pair against the outdoor
        floors in <Link href="/research/02-contrast">Research 02</Link>.
      </p>

      <h2 id="cultural-themes">Cultural studies</h2>
      <p>
        Amihan, Dagat and Narra came from monsoon, sea and tree studies. Their palettes were
        illustrative. Habagat, Sampaguita, Palay, Mayon, Kawayan, Sierra and Taal were also studied.
        None shipped.
      </p>
      <p>
        A Baybayin direction was sketched, not built. It stays in research until someone answers the
        checks below with evidence.
      </p>

      <h2 id="sector-themes">Sector studies</h2>
      <p>
        Healthcare, agriculture and education overlays re-filed brand, status and focus tokens.
        They left surfaces, type and motion alone. None are installable today. The gallery shows
        readable ink beside each original brand swatch.
      </p>

      <h2 id="custom-themes">Building one</h2>
      <p>
        There is no theme engine on main. A future one must keep the three layers and scope its
        output to a subtree. The gallery lists the five admission checks. A palette that fails them
        is a mood board.
      </p>

      <h2 id="systems">From expression to System</h2>
      <div className="not-typeset my-4 overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800">
        {[
          { label: "Theme studies", role: "Colour and token research", state: "Retired. The three-layer rule remains." },
          { label: "Cultural studies", role: "Nature and heritage palettes", state: "Reference only. No shipped tokens." },
          { label: "Sector studies", role: "Domain brand and status re-filing", state: "Reference only. No registry items." },
          { label: "Systems", role: "Tokens, tone, rules and scenes", state: "Six proposed directions. See PhilSys." },
        ].map((row, index) => (
          <div key={row.label} className={`grid gap-2 p-4 ${index > 0 ? "border-t border-neutral-200 dark:border-neutral-800" : ""} md:grid-cols-[130px_1fr_1fr] md:gap-6`}>
            <p className="m-0 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">{row.label}</p>
            <p className="m-0 text-[12px] leading-5 text-neutral-600 dark:text-neutral-400">{row.role}</p>
            <p className="m-0 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">{row.state}</p>
          </div>
        ))}
      </div>
      <p>
        PhilSys shows the handoff. It declares its own token deltas, then composes registry
        components inside them. See its <Link href="/systems/philsys/foundations/color">color delta</Link>{" "}
        and <Link href="/systems/philsys/foundations/motion">motion delta</Link>.
      </p>

      <h2 id="related">Related</h2>
      <p>
        <Link href="/docs/foundations/states">States &amp; Feedback</Link> defines the vocabulary.{" "}
        <Link href="/docs/foundations/colors">Colors</Link> holds the base tokens.{" "}
        <Link href="/systems">Systems</Link> applies a direction.
      </p>
    </DocsArticle>
  );
}
