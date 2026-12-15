import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";
import { ExpressionGallery } from "./gallery";
import { CategoryMap } from "./category-map";
import { ContrastLab } from "./contrast-lab";
import { AdmissionChecks } from "./admission-checks";

export const metadata: Metadata = { title: "Expressions" };

const LAYERS = [
  { name: "Primitives", detail: "Raw ramps, spacing, type, radii, motion.", now: "Colors · Typography · Layout & Spacing", tone: "var(--ph-cobalt-600)" },
  { name: "Semantic", detail: "Roles mapped from primitives.", now: "The tokens components read today", tone: "var(--ph-crimson-600)" },
  { name: "Mode override", detail: "Dark remaps roles, not primitives.", now: "The .dark block and appearance preference", tone: "var(--ph-sun-500)" },
] as const;

const PIPELINE = [
  { label: "Theme studies", role: "Colour and token research", state: "Retired · the three-layer rule remains" },
  { label: "Cultural", role: "Nature and heritage palettes", state: "Reference · no shipped tokens" },
  { label: "Sector", role: "Domain brand and status re-filing", state: "Reference · no registry items" },
  { label: "Systems", role: "Tokens, tone, rules and scenes", state: "Six proposed directions" },
] as const;

export default function ExpressionsPage() {
  return (
    <DocsArticle
      kicker="Foundation"
      title="Expressions"
      lede="Theme studies, accessible palettes, and the path from a colour idea to a System. An exploration surface, not a theme engine."
    >
      <h2 id="what-is-an-expression">What an expression is</h2>
      <p>
        Pilipinas Interface keeps one neutral base. An expression adds CSS variables in a subtree.
        It is not a new component library, a flag recolouring, or an agency brand guide. Header
        preferences change one person&apos;s view; a <Link href="/systems">system</Link> dresses
        components for one doorway; an expression is a reusable colour language.
      </p>
      <CategoryMap />

      <h2 id="explore">Explore the studies</h2>
      <p>
        Twelve studies read their own ground, ink and accent; nine sector overlays re-file brand
        and status while leaving surfaces, type and motion alone. Filter the studies, copy a swatch,
        or switch one specimen variant across every sector card at once. Every preview scopes
        variables to its own subtree, the same contract a System would use.
      </p>
      <ExpressionGallery />
      <p className="text-[12px] text-neutral-500">
        Contrast is measured against each study&apos;s own ground. Text clears 4.5:1 and accent
        fills clear the 3:1 UI floor. Narra&apos;s gold accent measures 4.77:1; the dark brown
        used for text measures 7.24:1.
      </p>

      <h2 id="themes">The three-layer idea</h2>
      <p>
        Every direction keeps the same shape: raw values at the bottom, roles in the middle, and a
        dark mode that remaps roles rather than primitives. Values live in one place and are named
        by role.
      </p>
      <div className="not-typeset my-5 overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
        <div className="border-b border-neutral-200 bg-neutral-50 px-5 py-2 dark:border-neutral-800 dark:bg-neutral-900/40">
          <p className="m-0 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400">
            one base · three layers
          </p>
        </div>
        {LAYERS.map((layer, index) => (
          <div
            key={layer.name}
            className="grid gap-2 border-b border-neutral-200 p-5 last:border-b-0 dark:border-neutral-800 md:grid-cols-[180px_1fr_1fr] md:items-center md:gap-6"
          >
            <div className="flex items-center gap-3">
              <span aria-hidden className="h-8 w-1.5 rounded-full" style={{ background: layer.tone }} />
              <p className="m-0 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">{layer.name}</p>
            </div>
            <p className="m-0 text-[12px] leading-5 text-neutral-600 dark:text-neutral-400">{layer.detail}</p>
            <p className="m-0 font-mono text-[11px] leading-5 text-neutral-500 dark:text-neutral-400">
              {layer.now}
              <span className="ml-2 text-neutral-300 dark:text-neutral-600">0{index + 1}</span>
            </p>
          </div>
        ))}
      </div>

      <h2 id="cultural-themes">Cultural studies</h2>
      <p>
        The early studies were Amihan, Habagat, Dagat, Sampaguita, Narra, Palay, Mayon, Kawayan,
        Sierra and Taal — monsoon, sea, flower, tree and land directions recovered from the first
        documentation. Abaca is a new study built from the master context, which named it but never
        developed it. None shipped as tokens. A Baybayin direction was sketched, not built; it stays
        in research until the admission checks have evidence.
      </p>

      <h2 id="sector-themes">Sector studies</h2>
      <p>
        Healthcare, agriculture and education were the first overlays. The master context also named
        disaster response, tourism, transportation, culture and social protection; the gallery now
        shows those alongside tourism, an LTO renewal direction and a DOST research direction. Each
        re-files brand, status and focus tokens and leaves surfaces, type and motion alone. Switch
        the specimen variant to see one empty condition across every domain; all are reference only.
      </p>

      <h2 id="custom-themes">Building one</h2>
      <p>
        There is no theme engine on main. A future one must keep the three layers and scope its
        output to a subtree. Test a pair against its own ground, then answer the five admission
        checks. A palette that fails them is a mood board. The contrast floors come from{" "}
        <Link href="/research/02-contrast">Research 02</Link>.
      </p>
      <ContrastLab />
      <AdmissionChecks />

      <h2 id="systems">From expression to System</h2>
      <div className="not-typeset my-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {PIPELINE.map((stage, index) => (
          <div
            key={stage.label}
            className="relative flex flex-col gap-2 rounded-xl border border-neutral-200 p-4 dark:border-neutral-800"
          >
            <span className="font-mono text-[10px] text-neutral-400">0{index + 1}</span>
            <p className="m-0 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">{stage.label}</p>
            <p className="m-0 text-[11px] leading-4 text-neutral-500">{stage.role}</p>
            <p className="m-0 mt-auto border-t border-neutral-200 pt-2 font-mono text-[10px] leading-4 text-neutral-400 dark:border-neutral-800">
              {stage.state}
            </p>
          </div>
        ))}
      </div>
      <p>
        OP PH shows the handoff. It declares its own token deltas, then composes registry components
        inside them. See its <Link href="/systems/op-ph/foundations/color">color delta</Link> and{" "}
        <Link href="/systems/op-ph/foundations/motion">motion delta</Link>.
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
