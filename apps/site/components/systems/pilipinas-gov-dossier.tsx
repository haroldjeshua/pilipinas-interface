import Link from "next/link";
import { PILIPINAS_GOV } from "@/lib/systems/pilipinas-gov";
import { SYSTEM_ORDER } from "@/lib/systems";
import { SystemsSidebar } from "@/components/systems/systems-sidebar";
import { OnThisPage } from "@/components/on-this-page";

const TOC_ITEMS = [
  { id: "introduction", text: "Introduction", level: 2 as const },
  { id: "what-this-will-be", text: "What this will be", level: 2 as const },
  { id: "status", text: "Status", level: 2 as const },
  { id: "until-then", text: "Until then", level: 2 as const },
];

/**
 * pilipinas.gov — the flagship placeholder. Honest by construction:
 * nothing here is ratified; the dossier exists so the gallery tells the
 * whole story — one implementation in design, six sector directions proposed.
 */
export function PilipinasGovDossier() {
  const next = SYSTEM_ORDER[0];

  return (
    <div
      data-toc-scope
      className="mx-auto flex w-full max-w-[1440px] items-start gap-10 px-6 py-8 md:px-10"
    >
      <SystemsSidebar />
      <article className="typeset min-w-0 w-full max-w-[880px]">
        <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-neutral-500">
          System · pilipinas.gov — First implementation
        </p>
        <h1 className="font-display">pilipinas.gov</h1>
        <p className="!mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-neutral-400 dark:text-neutral-500">
          {PILIPINAS_GOV.agency}
        </p>

        {/* Under-construction callout */}
        <div className="not-typeset my-6 flex items-start gap-3 rounded-2xl border border-dashed border-amber-400/60 bg-amber-50 p-4 dark:border-amber-400/30 dark:bg-amber-400/5">
          <span
            aria-hidden
            className="mt-0.5 inline-flex shrink-0 items-center rounded-full border border-amber-500/50 bg-amber-100 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-300"
          >
            Under construction
          </span>
          <p className="text-[13px] leading-6 text-amber-950 dark:text-amber-100/90">
            The pilipinas.gov experience is in design in Figma. Scope, tone, and tokens are not
            ratified, and nothing on this page should be read as an official specification. This
            dossier is the placeholder it grows into.
          </p>
        </div>

        <h2 id="introduction" className="scroll-mt-16">Introduction</h2>
        <p>
          Pilipinas Interface is the foundation. The registry, the tokens, the base components, the
          icons — they exist so that any Filipino builder, individual, NGO, startup, or agency, can
          ship something honest without re-deriving accessibility and Filipino-first idioms from
          scratch.
        </p>
        <p>
          pilipinas.gov is the first planned implementation of that foundation: a public national
          portal built entirely from the same blocks every consumer of this registry installs. It is
          the proof that a large, high-stakes, citizen-facing use case can run on the open registry
          — and the forcing function that will expose anywhere the base components strain at
          national scale. When that happens, the fix lands back here, in the public registry, not in
          a private fork.
        </p>

        <h2 id="what-this-will-be" className="scroll-mt-16">What this will be</h2>
        <p>
          The shape below is a design proposal, not a specification. Final scope comes from the
          in-progress Figma; treat everything here as intent:
        </p>
        <ul>
          <li>
            <strong>One doorway.</strong> A single, legible front door to national services —
            search-first, low-ceremony, no account wall for public information.
          </li>
          <li>
            <strong>Built from the open registry.</strong> Components from{" "}
            <code className="font-mono text-[12px]">@pilipinas/*</code>, wrapped in the{" "}
            <Link href="/docs/foundations/expressions">Expressions</Link> layer — specifically the{" "}
            <code className="font-mono text-[12px]">@pilipinas/ph-gov-theme</code> expression as the
            starting palette.
          </li>
          <li>
            <strong>Honest about being public.</strong> Plain Filipino-first and English copy, real
            service walkthroughs, receipts and references that survive screenshots, and accessibility
            held to the same bar as <code className="font-mono text-[12px]">/docs</code> demands
            everywhere else.
          </li>
          <li>
            <strong>Reciprocal.</strong> Every component gap the portal finds in this registry gets
            fixed upstream, in the open — that is the whole operating principle.
          </li>
        </ul>

        {/* Illustrative panels — explicitly not the brand */}
        <div className="not-typeset my-6">
          <p className="mb-2 text-[9px] font-medium uppercase tracking-[0.14em] text-neutral-400 dark:text-neutral-500">
            Illustrative only — not the portal&apos;s final tokens
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="overflow-hidden rounded-xl border border-neutral-800 bg-[#101114]">
              <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
                <span className="size-2 rounded-full bg-[#C6A13B]" />
                <span className="font-mono text-[10px] text-neutral-400">pilipinas.gov</span>
              </div>
              <div className="p-4">
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#C6A13B]">
                  Advisory · illustrative
                </p>
                <p className="mt-2 font-display text-[16px] leading-snug text-[#F4F1EA]">
                  Your transaction is ready.
                </p>
                <p className="mt-1 text-[11px] leading-5 text-neutral-400">
                  Bring one valid ID. A reference number is enough — screenshots work.
                </p>
              </div>
            </div>
            <div className="overflow-hidden rounded-xl border border-neutral-800 bg-[#101114]">
              <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
                <span className="size-2 rounded-full bg-[#C6A13B]" />
                <span className="font-mono text-[10px] text-neutral-400">pilipinas.gov</span>
              </div>
              <div className="p-4">
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#C6A13B]">
                  Reference · illustrative
                </p>
                <p className="mt-2 font-mono text-[13px] tabular-nums tracking-[0.08em] text-[#F4F1EA]">
                  2026-0412-8890-17
                </p>
                <p className="mt-1 text-[10px] leading-4 text-neutral-400">
                  A reference you can read aloud at a counter. That is the whole trick.
                </p>
              </div>
            </div>
          </div>
        </div>

        <h2 id="status" className="scroll-mt-16">Status</h2>
        <div className="not-typeset my-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-700 dark:text-emerald-400">
              Exists today
            </p>
            <ul className="mt-2 list-disc pl-4 text-[12px] leading-6 text-neutral-700 dark:text-neutral-300">
              <li>The open registry — 24 installable items</li>
              <li>Base components, tokens, icons, docs</li>
              <li>Expressions layer (PH-GOV expression included)</li>
              <li>This documentation site, dogfooding both</li>
            </ul>
          </div>
          <div className="rounded-xl border border-dashed border-neutral-300 p-4 dark:border-neutral-700">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-neutral-400 dark:text-neutral-500">
              Not yet
            </p>
            <ul className="mt-2 list-disc pl-4 text-[12px] leading-6 text-neutral-500 dark:text-neutral-400">
              <li>Ratified pilipinas.gov tokens and brand</li>
              <li>Public launch, hosting, or availability</li>
              <li>Ratified service scope and IA</li>
              <li>Registry-parity guarantees for the portal build</li>
            </ul>
          </div>
        </div>

        <h2 id="until-then" className="scroll-mt-16">Until then</h2>
        <p>Everything the portal will be built from exists today, openly:</p>
        <ul>
          <li>
            <Link href="/docs/get-started">Get started</Link> — install the CLI and your first
            component in five minutes.
          </li>
          <li>
            <Link href="/docs/foundations/expressions">Expressions</Link> — the opt-in PH-GOV theme
            layer that becomes the portal&apos;s starting palette.
          </li>
          <li>
            <Link href="/systems">Systems</Link> — six sector directions proposed for the agencies
            the portal will link to.
          </li>
          <li>
            <Link href="/docs/registry">The registry</Link> — every item, every constraint, in the
            open.
          </li>
        </ul>

        <p className="!mt-8 border-t border-neutral-200 pt-4 text-[11px] leading-5 text-neutral-400 dark:border-neutral-800 dark:text-neutral-500">
          {PILIPINAS_GOV.disclaimer}
        </p>

        <nav
          aria-label="Systems"
          className="not-typeset mt-6 flex items-stretch gap-3 border-t border-neutral-200 pt-6 dark:border-neutral-800"
        >
          <Link
            href="/systems"
            className="group flex-1 rounded-xl border border-neutral-200 p-4 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:hover:border-neutral-700"
          >
            <span className="block text-[10px] uppercase tracking-[0.12em] text-neutral-400 transition-transform duration-200 ease-out group-hover:-translate-x-1 dark:text-neutral-500">
              ← Back to gallery
            </span>
            <span className="mt-1 block text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">
              All systems
            </span>
          </Link>
          <Link
            href={`/systems/${next.slug}`}
            className="group flex-1 rounded-xl border border-neutral-200 p-4 text-right transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:hover:border-neutral-700"
          >
            <span className="block text-[10px] uppercase tracking-[0.12em] text-neutral-400 transition-transform duration-200 ease-out group-hover:translate-x-1 dark:text-neutral-500">
              First sector direction →
            </span>
            <span className="mt-1 block text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">
              {next.name}
            </span>
          </Link>
        </nav>
      </article>
      <OnThisPage items={TOC_ITEMS} />
    </div>
  );
}
