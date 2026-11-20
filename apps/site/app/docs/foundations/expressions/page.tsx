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
      kicker="Foundation"
      title="Expressions"
      lede="An expression is an opt-in semantic layer for a public-service domain. It adds meaning to the same components and tokens; it is not a second design system and never the default skin."
    >
      <h2 id="what-it-is">What an expression is</h2>
      <p>
        The neutral PH-INT baseline stays the same for every install: the surface ladder, type
        scale, motion and components you read about in the other foundations. An expression adds a
        narrow vocabulary of domain semantics on top, as CSS custom properties that cascade into
        the subtree you choose.
      </p>
      <p>
        It is different from the header preferences, which change presentation for one person
        (appearance, accent, density, text size). It is also different from a{" "}
        <Link href="/systems">system</Link>, which applies a sector&apos;s visual delta to the
        system scenes and remains an expression of the same base components. An expression is about
        shared meaning across projects, not one person&apos;s settings or one agency&apos;s look.
      </p>

      <h2 id="ph-gov">The shipped expression: PH-GOV</h2>
      <div className="not-typeset my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/ph-gov-theme" />
      </div>
      <p>
        The registry item writes light and dark token mappings into <code>globals.css</code> and
        registers color aliases under <code>@theme inline</code>, so a token such as{" "}
        <code>--ph-status-info</code> is available as <code>bg-ph-status-info</code>. Nothing else
        changes: surfaces, typography, motion, elevation, borders and focus rings are untouched.
      </p>

      <h2 id="families">Token families</h2>
      <div className="not-typeset my-4 scroll-fade-x overflow-x-auto rounded-lg border border-neutral-200 dark:border-neutral-800">
        <table className="w-full text-left text-[12px]">
          <thead>
            <tr className="text-neutral-500">
              <th className="px-3 py-2 font-medium">Family</th>
              <th className="px-3 py-2 font-medium">Values</th>
              <th className="px-3 py-2 font-medium">Used for</th>
            </tr>
          </thead>
          <tbody className="align-top">
            <tr className="border-t border-neutral-200 dark:border-neutral-800">
              <td className="px-3 py-2 font-mono">--ph-status-*</td>
              <td className="px-3 py-2 font-mono">info success warning error, each with a *-bg fill</td>
              <td className="px-3 py-2">Validation rows, transaction state, system feedback</td>
            </tr>
            <tr className="border-t border-neutral-200 dark:border-neutral-800">
              <td className="px-3 py-2 font-mono">--ph-trust-*</td>
              <td className="px-3 py-2 font-mono">verified pending unverified official, each with a *-bg fill</td>
              <td className="px-3 py-2">Identity stamps and document verification</td>
            </tr>
            <tr className="border-t border-neutral-200 dark:border-neutral-800">
              <td className="px-3 py-2 font-mono">--ph-urgent-*</td>
              <td className="px-3 py-2 font-mono">critical high medium low, each with a *-bg fill</td>
              <td className="px-3 py-2">Typhoon, flood, landslide and public-health advisories</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Read the <code>*-bg</code> values as chip and pill surfaces, not as text grounds. Their
        contrast floors were calibrated for outdoor readability in{" "}
        <Link href="/research/02-contrast">Color and Contrast for Outdoor Readability</Link>. Body
        copy stays in the default foreground on the default surfaces.
      </p>

      <h2 id="scope">How to apply it</h2>
      <ul>
        <li>Install the item once, then scope the tokens to <code>:root</code> or to a subtree wrapper that owns the civic surface.</li>
        <li>Use the family that matches the meaning: status for transactions, trust for identity, urgency for advisories.</li>
        <li>Keep the text label. Color reinforces the condition; it never carries it alone.</li>
        <li>The docs site you are reading does not install this expression.</li>
      </ul>
      <p>
        The underlying vocabulary is defined in{" "}
        <Link href="/docs/foundations/states">States &amp; Feedback</Link>;{" "}
        <Link href="/docs/components/banner">Banner</Link> is the natural home for urgency classes.
        The base status hues, which the expression does not replace, are in{" "}
        <Link href="/docs/foundations/colors">Colors</Link>.
      </p>

      <h2 id="proposing">Proposing another expression</h2>
      <p>
        Admission checks, before any token values appear: (1) What real-world tier or domain does it
        serve? (2) What research or data informed the values? (3) Can more than one project adopt it
        without modification? (4) Does every text/background pair meet the contrast floors in
        research note 02? (5) Does living with it teach something useful about the domain? Open an
        issue with the answers in that order or it waits.
      </p>
      <p>
        A flag recoloring is not an expression. Neither is a single agency&apos;s brand guide. The
        value is in a semantic vocabulary that several public-service products can share.
      </p>
    </DocsArticle>
  );
}
