import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SYSTEM_ORDER, getSystem } from "@/lib/systems";
import { SystemDossier } from "@/components/systems/system-dossier";
import { EntrySystemShell } from "@/components/systems/entry-system-shell";
import { Scene } from "@/components/systems/scene";
import { SystemTheme } from "@/components/systems/system-theme";
import { philsys } from "@/lib/systems/philsys";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field";
import { Badge } from "@/components/ui/badge";

export function generateStaticParams() {
  return [
    { slug: "philsys" },
    ...SYSTEM_ORDER.filter((system) => system.slug !== "philsys").map((system) => ({ slug: system.slug })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const profile = getSystem(slug);
  if (!profile) return {};
  if (slug === "philsys") {
    return { title: "PhilSys", description: philsys.tagline };
  }
  return { title: profile.name, description: profile.tagline };
}

async function PhilSysEntry() {
  return (
    <EntrySystemShell slug="philsys">
      <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-neutral-500">
        PSA · RA 11055 · Proposed
      </p>
      <h1 className="font-display">PhilSys</h1>
      <p className="mt-1 text-[15px] leading-6 text-neutral-600 dark:text-neutral-400">Ceremonial and certain, for identity.</p>
      <p className="mt-3 max-w-[52ch] text-[15px] leading-6 text-neutral-600 dark:text-neutral-400">
        The national ID, treated as an artifact — never a database row.
      </p>

      <Scene
        id="pickup"
        label="Pickup"
        caption="What a cardholder sees the day the ePhilID is ready."
        footer={{
          meta: "Reference 2026-0271-8891",
          actions: [{ label: "Get directions", emphasis: "signature" }],
        }}
        rule="One primary action per screen. One gold accent, only when the card is worth celebrating."
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <p className="font-semibold text-neutral-900 dark:text-neutral-100">Your ePhilID is ready</p>
            <p className="mt-0.5 text-[13px] text-neutral-600 dark:text-neutral-400">Robinsons Place Manila · 3F capture site</p>
            <p className="text-[13px] text-neutral-600 dark:text-neutral-400">Bring one valid ID and this reference.</p>
          </div>
          <span className="self-start font-mono text-[11px] tabular-nums text-[#1b3a5f] dark:text-[#c9a227]">2026-0271-8891</span>
        </div>
      </Scene>

      <Scene
        id="status"
        label="Status in a sentence"
        caption="We never say ENROLLED_PENDING_OCR out loud."
        footer={{ meta: "Updated 2 hours ago" }}
        rule="No raw enum statuses. A sentence you can act on instead."
      >
        <div className="space-y-3 text-[13px] leading-relaxed text-neutral-800 dark:text-neutral-200">
          <p>We&rsquo;re reading your documents. This usually takes a few days.</p>
          <p>Your card is being printed. We will notify you when it is ready.</p>
        </div>
      </Scene>

      <Scene
        id="psn"
        label="Your number"
        footer={{
          meta: "Checked just now",
          actions: [{ label: "Copy number", emphasis: "default" }],
        }}
        rule="PSN in tabular mono, grouped in fours, never truncated."
      >
        <div className="flex flex-col gap-1">
          <span className="text-[10px] uppercase tracking-[0.12em] text-neutral-500">PSN</span>
          <div className="flex items-center justify-between rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 dark:border-neutral-800 dark:bg-neutral-900">
            <span className="font-mono text-[15px] tabular-nums tracking-[0.05em] text-neutral-900 dark:text-neutral-100">4821 0093 7716 2210</span>
            <Badge size="compact" color="emerald" variant="solid">Verified</Badge>
          </div>
        </div>
      </Scene>

      <Scene
        id="give-name"
        label="Given name"
        rule="Labels may use caps. Sentences never do."
      >
        <Field>
          <FieldLabel htmlFor="f-name">Given name</FieldLabel>
          <Input id="f-name" placeholder="JUAN MIGUEL" />
          <FieldDescription>Exactly as printed on your PSA birth certificate — accents and all.</FieldDescription>
        </Field>
      </Scene>

      <Scene
        id="why-asked"
        label="Why are we asking?"
        caption="One question per screen. No mystery re-prompts."
        footer={{ meta: "Step 2 of 5", actions: [{ label: "Continue", emphasis: "signature" }] }}
      >
        <p className="text-[14px] leading-6 text-neutral-800 dark:text-neutral-200">
          We already know your maternal surname. We are confirming it on behalf of the issuing
          office because your PhilSys card establishes PSA-verified identity.
        </p>
      </Scene>

      <Scene
        id="receipt"
        label="Receipt at the terminal"
        rule="Receipts survive tricycle-terminal photography; nothing shrinks below legibility."
      >
        <div className="space-y-1 font-mono text-[12px] text-neutral-800 dark:text-neutral-200">
          <p>PHILIPPINE IDENTIFICATION SYSTEM</p>
          <p className="tabular-nums">2026-0271-8891</p>
          <p>Status: SA REVIEW</p>
          <p>Date: 19 Nov 2026</p>
        </div>
      </Scene>

      <section className="mt-10 border-t border-neutral-200 pt-8 dark:border-neutral-800">
        <h2 id="direction" className="scroll-mt-16 text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-500">
          Direction
        </h2>
        <p className="mt-2 max-w-[62ch] text-[15px] leading-7 text-neutral-700 dark:text-neutral-300">
          PhilSys is for every Filipino who will carry the card. The system refuses spectacle, drops nothing for tradition, and never treats identity as urgency. What is intentionally absent matters: no gamification, no countdowns, no ceremony that belongs to a wedding, not an ID.
        </p>
        <h2 id="read-research" className="scroll-mt-16 mt-6 text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-500">
          Read the research
        </h2>
        <p className="mt-1 text-[14px] leading-6 text-neutral-600 dark:text-neutral-400">
          The evidence behind the design lives in research.
        </p>
        <a href="/research" className="mt-2 inline-block text-[13px] underline underline-offset-2">
          Go to research
        </a>
      </section>
    </EntrySystemShell>
  );
}

async function PhilHealthEntry() {
  return (
    <EntrySystemShell slug="philhealth">
      <SystemTheme slug="philhealth">
        <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-neutral-500">
          PhilHealth · RA 11223 · Proposed
        </p>
        <h1 className="font-display">PhilHealth</h1>
        <p className="mt-1 text-[15px] leading-6 text-neutral-600 dark:text-neutral-400">Clinical calm for the contribution-and-claim ledger.</p>
        <p className="mt-3 max-w-[52ch] text-[15px] leading-6 text-neutral-600 dark:text-neutral-400">
          Money in, benefits out, legible at every step.
        </p>
        <div className="not-typeset my-5 flex flex-wrap items-center gap-2 rounded-xl border border-dashed border-amber-400/50 bg-amber-50 px-4 py-3 dark:border-amber-400/20 dark:bg-amber-400/5">
          <Badge size="compact" color="amber" variant="solid">In progress</Badge>
          <p className="m-0 text-[12px] leading-5 text-amber-950 dark:text-amber-100/80">
            The scenes are drafted. Foundation deltas are still being worked out, so this is not a
            finished direction yet.
          </p>
        </div>

        <Scene
          id="coverage"
          label="Coverage"
          caption="The one-line answer before any table."
          footer={{ meta: "Checked just now", actions: [{ label: "View details", emphasis: "default" }] }}
          rule="Answer the question in one sentence before showing a table."
        >
          <div className="space-y-3">
            <p className="text-[16px] font-semibold text-neutral-900 dark:text-neutral-100">
              You are covered until Dec 2026.
            </p>
            <Badge size="compact" color="emerald" variant="solid">Active</Badge>
          </div>
        </Scene>

        <Scene
          id="premiums"
          label="Money in"
          caption="A contribution row that reads as a ledger."
          footer={{ meta: "Last 6 months" }}
          rule="Every peso figure says what kind it is: premium, balance or benefit ceiling."
        >
          <div className="flex items-center justify-between gap-3 py-1 text-[13px]">
            <span className="text-neutral-700 dark:text-neutral-300">Regular contribution · Nov 2026</span>
            <span className="font-mono tabular-nums text-neutral-900 dark:text-neutral-100">₱ 400.00 / month</span>
          </div>
          <p className="mt-2 text-[11px] text-neutral-500">Premium, not a balance</p>
        </Scene>

        <Scene
          id="claim"
          label="Claim status"
          caption="No accounting codes out loud."
          footer={{ meta: "Updated today" }}
          rule="A status is an icon and a human sentence, never a raw code."
        >
          <div className="space-y-3">
            <p className="text-[13px] leading-6 text-neutral-800 dark:text-neutral-200">
              We are checking your documents. This usually takes a few days.
            </p>
            <Badge size="compact" color="amber" variant="dot">In review</Badge>
          </div>
        </Scene>

        <Scene
          id="verify"
          label="Verify dependents"
          caption="A fixable state, not a warning."
          footer={{
            meta: "2 dependents pending",
            actions: [{ label: "Upload documents", emphasis: "signature" }],
          }}
          rule="Pending is amber and fixable, never scarlet. Keep the hint inline."
        >
          <Field>
            <FieldLabel htmlFor="ph-pin">PhilHealth ID number (PIN)</FieldLabel>
            <Input id="ph-pin" placeholder="12 3456 7890 01" />
            <FieldDescription>The number on your membership card, not your TIN.</FieldDescription>
          </Field>
        </Scene>

        <Scene
          id="at-desk"
          label="At the desk"
          caption="Legible from a hospital hallway."
          footer={{ meta: "Admissions · 3F" }}
          rule="One reassuring line per page, never applied to legal or official text."
        >
          <p className="font-serif text-[20px] italic leading-8 text-neutral-900 dark:text-neutral-100">
            You are covered.
          </p>
        </Scene>
      </SystemTheme>
    </EntrySystemShell>
  );
}

export default async function SystemDossierPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === "philsys") return <PhilSysEntry />;
  if (slug === "philhealth") return <PhilHealthEntry />;
  const profile = getSystem(slug);
  if (!profile) notFound();
  return <SystemDossier profile={profile} />;
}
