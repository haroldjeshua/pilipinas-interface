import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";

export const metadata: Metadata = {
  title: "Expressions",
};

export default function ExpressionsPage() {
  return (
    <DocsArticle
      kicker="Foundations"
      title="Expressions"
      lede="Opt-in theme layers for PH.GOV and sector-adjacent surfaces. Never the default skin. The default is Fluid Functionalism; an expression layers civic semantics on top, it does not re-skin."
    >
      <h2>The default stays neutral</h2>
      <p>
        Your default Pilipinas Interface install renders the Fluid Functionalism surface ladder
        and Inter on Geist Serif — the same look you see on this site. That is deliberate: one
        interaction grammar, no flags, no borrowed identity. Philippine public-service context
        rides on top as an <strong>opt-in</strong>, both for internal tool UIs that need civic
        semantics and for external channels where one government organization is the customer.
      </p>

      <h2>PH-GOV expression</h2>
      <div className="not-typeset my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/ph-gov-theme" />
      </div>
      <p>
        The install writes two blocks into your <code>globals.css</code>: a <code>:root</code>{" "}
        light mapping and a <code>.dark</code> dark mapping, plus Tailwind color aliases under{" "}
        <code>@theme inline</code> (e.g. <code>--color-ph-status-info</code>) so you can write{" "}
        <code>bg-ph-status-info</code> directly. Nothing else changes: surfaces, typography,
        motion, elevation, borders, focus rings — untouched.
      </p>

      <h2>What the expression covers</h2>
      <table className="not-typeset my-4 w-full text-[12px]">
        <thead>
          <tr className="text-left text-neutral-500">
            <th className="py-2 pr-4 font-medium">Family</th>
            <th className="py-2 pr-4 font-medium">Values</th>
            <th className="py-2 font-medium">Used for</th>
          </tr>
        </thead>
        <tbody className="align-top">
          <tr className="border-t border-neutral-200 dark:border-neutral-800">
            <td className="py-2 pr-4"><code>--ph-status-*</code></td>
            <td className="py-2 pr-4"><code>info success warning error</code> + a <code>*-bg</code> fill each</td>
            <td className="py-2">Form validation rows, transaction state, system feedback</td>
          </tr>
          <tr className="border-t border-neutral-200 dark:border-neutral-800">
            <td className="py-2 pr-4"><code>--ph-trust-*</code></td>
            <td className="py-2 pr-4"><code>verified pending unverified official</code> + a <code>*-bg</code> fill each</td>
            <td className="py-2">Identity stamps and document verification. Officials carry the Bughaw blue</td>
          </tr>
          <tr className="border-t border-neutral-200 dark:border-neutral-800">
            <td className="py-2 pr-4"><code>--ph-urgent-*</code></td>
            <td className="py-2 pr-4"><code>critical high medium low</code> + a <code>*-bg</code> fill each</td>
            <td className="py-2">Typhoon, flood, landslide, volcanic and public-health advisories; research note 02 calibrated these for outdoor readability</td>
          </tr>
        </tbody>
      </table>

      <p className="text-[13px] text-neutral-500 dark:text-neutral-400">
        Read the background fills as chip and pill surfaces, not as text grounds. The light and
        dark pairs meet WCAG 2.1 AA for labels at their font sizes; body-copy text needs the
        default Fluid foreground on Fluid surfaces.
      </p>

      <h2>Scope of use</h2>
      <ul>
        <li><strong>In scope:</strong> government-adjacent product surfaces that need civic semantics (verification states, transaction status, urgency classes).</li>
        <li><strong>Out of scope:</strong> re-skinning the site default, reusing this company&apos;s look for unrelated consumer products, using the expression as &quot;PH branding&quot;.</li>
        <li>
          The default docs site you are reading <em>does not</em> install this expression. If your
          product selects it, it selects it on <code>:root</code> or on the subtree wrapper only.
        </li>
      </ul>

      <h2>Sector accelerants</h2>
      <p>
        Three accelerant overlays travel alongside the expression for surfaces where a single sector
        is the audience. Each re-files secondary brand/muted/status trios for that sector; none of
        them touches your default skin. Copy the block that matches your audience into a subtree
        wrapper (e.g. <code>&lt;main data-ph-sector=&quot;healthcare&quot;&gt;</code>) or scope it
        yourself with a class selector.
      </p>
      <pre className="overflow-x-auto scroll-fade-x rounded-lg border border-black/[0.06] bg-neutral-50 p-4 text-[12px] leading-5 dark:border-white/[0.06] dark:bg-neutral-900"><code>{`/* Healthcare — clinical calm teal */
[data-ph-sector="healthcare"] {
  --ph-brand-default: oklch(0.600 0.104 185);
  --ph-brand-hover: oklch(0.511 0.086 186);
  --ph-brand-muted: oklch(0.953 0.050 181);
  --ph-brand-text: oklch(0.511 0.086 186);
}
/* Agriculture — warm earthen green (values taken from the primitives verbatim) */
[data-ph-sector="agriculture"] {
  --ph-brand-default: oklch(0.723 0.192 150);   /* ph-green-500 */
  --ph-brand-hover: oklch(0.527 0.137 150);     /* ph-green-700 */
  --ph-brand-muted: oklch(0.982 0.018 156);     /* ph-green-50 */
  --ph-brand-text: oklch(0.527 0.137 150);      /* ph-green-700 */
}
/* Education — warm amber accents */
[data-ph-sector="education"] {
  --ph-brand-default: oklch(0.666 0.157 58);
  --ph-brand-hover: oklch(0.555 0.146 49);
  --ph-brand-muted: oklch(0.987 0.021 95);
  --ph-brand-text: oklch(0.555 0.146 49);
}`}</code>
      </pre>

      <h2>Considering an expression of your own?</h2>
      <p>
        Admission checks, before any token values appear: (1) What real-world tier or sector does
        it serve? (2) What research or data informed the values? (3) Can more than one project
        adopt it without modification? (4) Does every text/background pair pass WCAG 2.1 AA? (5)
        Does living with the expression teach you something useful about the domain? Open an issue
        with the answers in that order or it waits.
      </p>
      <p>
        See <Link href="/docs/components/banner">Banner</Link> for where
        <code>--ph-urgent-*</code> classes most naturally live, and{" "}
        <Link href="/docs/patterns/ph-address-input">Location Selector</Link> for the civic data
        the expression was designed for.
      </p>
    </DocsArticle>
  );
}
