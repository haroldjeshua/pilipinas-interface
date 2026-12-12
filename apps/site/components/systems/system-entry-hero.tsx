import type { ReactNode } from "react";
import { SystemHero } from "@/components/systems/system-hero";

/**
 * The flagship composition for the active System. Coming-soon Systems have
 * no route, so this only ever resolves for OP PH; anything else renders null
 * (and is 404'd by the [slug] layout before this matters).
 */
function heroContent(slug: string): ReactNode {
  if (slug === "op-ph") {
    return (
      <SystemHero
        slug="op-ph"
        eyebrow="Flagship System — in design"
        title="What the office does, and where the paper is."
        lede="An independent editorial study of the Office of the President and its public issuances."
      >
        <div className="w-full max-w-sm border-t-2 border-[var(--system-accent)] pt-4">
          <p className="font-mono text-[11px] tabular-nums text-muted-foreground">
            No. 141, s. 2026 · Signed 23 November 2026
          </p>
          <p className="font-display text-[22px] leading-snug text-foreground">
            Directing agencies on common-use procurement.
          </p>
          <p className="mt-3 text-[12px] text-muted-foreground">Summary, not official text</p>
        </div>
      </SystemHero>
    );
  }

  return null;
}

/**
 * Shared slot mounted by app/systems/[slug]/layout.tsx. The wrapper matches
 * EntrySystemShell's width and gutters so the hero sits on the same measure as
 * the nav, reading column and rail below it.
 */
export function SystemEntryHero({ slug }: { slug: string }) {
  const hero = heroContent(slug);
  if (!hero) return null;
  return <div className="mx-auto w-full max-w-[1232px] px-6 pb-2 pt-8 md:px-10">{hero}</div>;
}
