import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { SystemHero } from "@/components/systems/system-hero";

/**
 * The flagship composition for a System with a declared studio entry. Systems
 * that only have the shared dossier return null — there is no hero to show.
 */
function heroContent(slug: string): ReactNode {
  if (slug === "philsys") {
    return (
      <SystemHero
        slug="philsys"
        eyebrow="Reference entry"
        title="Ceremonial and certain, for identity."
        lede="The national ID, treated as an artifact, never a database row. One pickup, one number, one sentence of status."
      >
        <div className="w-full max-w-sm rounded-xl border border-border bg-card p-4">
          <Badge size="compact" color="emerald" variant="solid">Ready for pickup</Badge>
          <p className="mt-3 text-[14px] font-semibold text-foreground">Your ePhilID is ready</p>
          <p className="mt-1 text-[12px] text-muted-foreground">Robinsons Place Manila · 3F capture site</p>
          <p className="mt-3 font-mono text-[11px] tabular-nums text-muted-foreground">2026-0271-8891</p>
        </div>
      </SystemHero>
    );
  }

  if (slug === "philhealth") {
    return (
      <SystemHero
        slug="philhealth"
        eyebrow="In progress"
        title="Clinical calm for the contribution-and-claim ledger."
        lede="Money in, benefits out, legible at every step. A member at an admissions desk needs the answer before the table."
      >
        <div className="w-full max-w-sm rounded-xl border border-border bg-card p-4">
          <Badge size="compact" color="emerald" variant="dot">Covered</Badge>
          <p className="mt-3 font-display text-[26px] leading-tight text-foreground">You are covered until Dec 2026.</p>
          <p className="mt-2 text-[12px] text-muted-foreground">Three claims this year · one pending verification</p>
        </div>
      </SystemHero>
    );
  }

  if (slug === "ootp-ph") {
    return (
      <SystemHero
        slug="ootp-ph"
        eyebrow="Active studio exploration"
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

  if (slug === "lto") {
    return (
      <SystemHero
        slug="lto"
        eyebrow="In-progress studio exploration"
        title="Know what to prepare before renewal day."
        lede="A preparation guide for private vehicle owners with a previous LTMS renewal. The transaction stays with LTO."
      >
        <div className="w-full max-w-sm border-t-2 border-[var(--system-accent)] pt-4">
          <p className="font-mono text-caption text-muted-foreground">PREPARATION · PRIVATE VEHICLE</p>
          <p className="mt-3 font-display text-title text-foreground">Check what applies</p>
          <p className="mt-2 text-body text-muted-foreground">General requirements, conditional records, official next step.</p>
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
