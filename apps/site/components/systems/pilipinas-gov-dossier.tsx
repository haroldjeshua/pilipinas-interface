import Link from "next/link";
import { PILIPINAS_GOV } from "@/lib/systems/pilipinas-gov";
import { SYSTEM_ORDER } from "@/lib/systems";
import { SystemsSidebar } from "@/components/systems/systems-sidebar";

/**
 * Pilipinas — the flagship placeholder. Honest by construction:
 * nothing here is ratified; the dossier exists so the gallery tells the
 * whole story — one concept in design, six sector directions proposed.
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
        <h1 className="font-display">Pilipinas</h1>
        <p className="!mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-neutral-400 dark:text-neutral-500">
          {PILIPINAS_GOV.agency}
        </p>

        {/* Under-construction callout */}
        <div className="not-typeset my-6 flex items-start gap-3 rounded-2xl border border-dashed border-amber-400/60 bg-amber-50 p-4 dark:border-amber-400/30 dark:bg-amber-400/5">
          <span
            aria-hidden
            className="mt-0.5 inline-flex shrink-0 items-center rounded-full border border-amber-500/50 bg-amber-100 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-300"
          >
            Under construction
          </span>
          <p className="text-[13px] leading-6 text-amber-950 dark:text-amber-100/90">
            Pilipinas is a concept in design. Scope, tone, and tokens are unratified. It is an
            independent, digital public information experience, not an official government website,
            portal, service or agency. Nothing on this page should be read as an official
            specification.
          </p>
        </div>

        <h2 id="introduction" className="scroll-mt-16">Introduction</h2>
        <p>
          Pilipinas Interface is the foundation. The registry, the tokens, the base components, the
          icons — they exist so that any Filipino builder, individual, NGO, startup, or agency, can
          ship something honest without re-deriving accessibility and Filipino idioms from scratch.
        </p>
        <p>
          Pilipinas is the first planned implementation of that foundation: an independent,
          conceptual public information experience built from the same blocks every consumer of this
          registry installs. It is a way to test a large, high-stakes, reader-facing use case on the
          open registry — and a forcing function that exposes where the base components strain at
          scale. When that happens, the fix lands back here, in the public registry, not in a
          private fork. Its eventual domain stays outside government namespaces.
        </p>

        <h2 id="what-this-will-be" className="scroll-mt-16">What this will be</h2>
        <p>
          The shape below is a design proposal, not a specification. Final scope comes from the
          work in progress; treat everything here as intent:
        </p>
        <ul>
          <li>
            <strong>One doorway.</strong> A single, legible place to read and find public
            information — search-first, low-ceremony, no account wall.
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
            <strong>Reciprocal.</strong> Every component gap the concept finds in this registry gets
            fixed upstream, in the open — that is the whole operating principle.
          </li>
        </ul>

        {/* Illustrative panels — explicitly not the brand */}
        <div className="not-typeset my-6">
          <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-neutral-400 dark:text-neutral-500">
            Illustrative only. Not the concept&apos;s final tokens.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="overflow-hidden rounded-xl border border-neutral-800 bg-[#101114]">
              <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
                <span className="size-2 rounded-full bg-[#C6A13B]" />
                <span className="font-mono text-[10px] text-neutral-400">pilipinas.harv.computer</span>
              </div>
              <div className="p-4">
                <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#C6A13B]">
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
                <span className="font-mono text-[10px] text-neutral-400">pilipinas.harv.computer</span>
              </div>
              <div className="p-4">
                <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#C6A13B]">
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
              <li>The open registry — 29 items, core included</li>
              <li>Base components, tokens, icons, docs</li>
              <li>Expressions layer (the opt-in civic expression included)</li>
              <li>This documentation site, dogfooding both</li>
            </ul>
          </div>
          <div className="rounded-xl border border-dashed border-neutral-300 p-4 dark:border-neutral-700">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-neutral-400 dark:text-neutral-500">
              Not yet
            </p>
            <ul className="mt-2 list-disc pl-4 text-[12px] leading-6 text-neutral-500 dark:text-neutral-400">
              <li>Ratified Pilipinas tokens and brand</li>
              <li>Public launch, hosting, or availability</li>
              <li>Ratified service scope and IA</li>
              <li>Registry-parity guarantees for the concept build</li>
            </ul>
          </div>
        </div>

        <h2 id="until-then" className="scroll-mt-16">Until then</h2>
        <p>Everything the concept will be built from exists today, openly:</p>
        <ul>
          <li>
            <Link href="/docs/foundations/get-started">Get started</Link> — install the CLI and your first
            component in five minutes.
          </li>
          <li>
            <Link href="/docs/foundations/expressions">Expressions</Link> — the opt-in civic theme
            layer that becomes the concept&apos;s starting palette.
          </li>
          <li>
            <Link href="/systems">Systems</Link> — six sector directions proposed for the agencies
            the concept will link to.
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
    </div>
  );
}
