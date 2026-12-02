import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { FoundationLab } from "@/components/systems/foundation-lab";
import { FoundationShowcase } from "@/components/systems/foundation-showcase";
import { SystemTheme } from "@/components/systems/system-theme";
import {
  PHILSYS_FOUNDATIONS,
  PHILSYS_FOUNDATION_KEYS,
  type FoundationKey,
  type FoundationPage,
} from "@/lib/systems/philsys-foundations";
import { OOTP_PH_FOUNDATIONS } from "@/lib/systems/ootp-ph-foundations";
import { getSystem } from "@/lib/systems";
import { redaction, paperMono } from "@/app/docs/foundations/typography/fonts";

interface Params {
  params: Promise<{ slug: string; name: string }>;
}

const FOUNDATIONS: Record<string, Record<FoundationKey, FoundationPage>> = {
  philsys: PHILSYS_FOUNDATIONS,
  "ootp-ph": OOTP_PH_FOUNDATIONS,
};

function foundation(slug: string, name: string): FoundationPage | undefined {
  const group = FOUNDATIONS[slug];
  if (!group) return undefined;
  return group[name as FoundationKey];
}

export function generateStaticParams() {
  return Object.entries(FOUNDATIONS).flatMap(([slug]) =>
    PHILSYS_FOUNDATION_KEYS.map((name) => ({ slug, name }))
  );
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug, name } = await params;
  const page = foundation(slug, name);
  const system = getSystem(slug)?.name ?? "Systems";
  return {
    title: `${page?.title ?? "Foundation"} · ${system}`,
    description: page?.lead ?? "System foundation delta",
  };
}

function OotpSpecimen({ name }: { name: FoundationKey }) {
  return (
    <div className={`ootp-ph-type ${redaction.variable} ${paperMono.variable}`}>
      <SystemTheme slug="ootp-ph">
        <div data-scene-stage className="not-typeset rounded-xl border border-border p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            Specimen · {name}
          </p>
          <p className="font-display text-[30px] leading-tight text-foreground">
            What the office does, <em>and where the paper is.</em>
          </p>
          <p className="mt-3 max-w-[68ch] text-[14px] leading-6 text-muted-foreground">
            A short specimen of the declared type and surface. The source stays on the study page.
          </p>
        </div>
      </SystemTheme>
    </div>
  );
}

export default async function FoundationDeltaPage({ params }: Params) {
  const { slug, name } = await params;
  const page = foundation(slug, name);
  if (!page) notFound();
  const key = name as FoundationKey;

  return (
    <>
      <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-500">
        {getSystem(slug)?.name ?? "System"} · Foundations
      </p>
      <h1 className="font-display">{page.title}</h1>
      <p className="mt-1 text-[15px] leading-6 text-neutral-600 dark:text-neutral-400">{page.lead}</p>

      <h2 id="specimen" className="scroll-mt-16 mt-8 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
        Specimen
      </h2>
      <div className="not-typeset mt-4">
        {slug === "philsys" ? (
          <SystemTheme slug="philsys">
            <FoundationLab foundation={key} />
          </SystemTheme>
        ) : (
          <OotpSpecimen name={key} />
        )}
      </div>

      <div className="mt-10">
        <FoundationShowcase foundation={key} rows={page.rows} />
      </div>

      <h2 id="tokens" className="scroll-mt-16 mt-10 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
        Tokens
      </h2>
      <ul className="not-typeset mt-4 space-y-3">
        {page.rows.map((row) => (
          <li key={row.name} className="flex flex-col gap-0.5 border-t border-neutral-200 pt-3 dark:border-neutral-800">
            <span className="text-[13px] font-semibold text-neutral-800 dark:text-neutral-100">{row.name}</span>
            <span className="font-mono text-[12px] text-neutral-500 dark:text-neutral-400">{row.value}</span>
            <span className="text-[12px] leading-snug text-neutral-500 dark:text-neutral-400">{row.rationale}</span>
          </li>
        ))}
      </ul>

      <h2 id="notes" className="scroll-mt-16 mt-10 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
        Notes
      </h2>
      <div className="mt-4 space-y-3">
        {page.prose.map((text) => (
          <p key={text} className="text-[14px] leading-6 text-neutral-700 dark:text-neutral-300">{text}</p>
        ))}
      </div>
    </>
  );
}
