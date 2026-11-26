import Link from "next/link";
import type { SystemProfile } from "@/lib/systems/types";
import { SYSTEM_ORDER, SYSTEM_STATUS } from "@/lib/systems";
import { SystemPreviews } from "@/components/systems/system-previews";
import { SystemsSidebar } from "@/components/systems/systems-sidebar";
import { CopyBlock } from "@/components/copy-button";
import { Badge } from "@/components/ui/badge";

/**
 * One sector dossier, design.how/systems shape: kicker → title → lede →
 * Introduction → Foundations → Components in this dress → Anti-slop →
 * Install for your agent. Long-form, real civic content, no filler.
 */
export function SystemDossier({ profile }: { profile: SystemProfile }) {
  const index = SYSTEM_ORDER.findIndex((p) => p.slug === profile.slug);
  const prev = index > 0 ? SYSTEM_ORDER[index - 1] : null;
  const next = index < SYSTEM_ORDER.length - 1 ? SYSTEM_ORDER[index + 1] : null;

  return (
    <div
      data-toc-scope
      className="mx-auto flex w-full max-w-[1440px] items-start gap-10 px-6 py-8 md:px-10"
    >
      <SystemsSidebar />
      <article className="typeset min-w-0 w-full max-w-[880px]">
        <h1 className="font-display">{profile.name}</h1>
        <p className="!mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-neutral-400 dark:text-neutral-500">
          {profile.agency}
        </p>
        {SYSTEM_STATUS[profile.slug] === "planned" ? (
          <div className="not-typeset my-5 flex flex-wrap items-center gap-2 rounded-xl border border-dashed border-neutral-300 bg-neutral-50 px-4 py-3 dark:border-neutral-700 dark:bg-neutral-900/30">
            <Badge size="compact" color="blue" variant="solid">Soon</Badge>
            <p className="m-0 text-[12px] leading-5 text-neutral-600 dark:text-neutral-300">
              Work in progress. This is a proposal dossier; its tokens and scenes are still being
              defined. There is no finished direction to adopt yet.
            </p>
          </div>
        ) : null}
        <p>{profile.lede}</p>

        <h2 id="introduction" className="scroll-mt-16">Introduction</h2>
        {profile.intro.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <p>
          <strong>Priming the user.</strong> {profile.intro.primeUser}
        </p>
        <p>
          <strong>What is broken today.</strong>
        </p>
        <ul>
          {profile.intro.friction.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
        <p>
          <strong>The brief.</strong> {profile.intro.brief}
        </p>

        <h2 id="foundations" className="scroll-mt-16">Foundations</h2>
        <p>
          Every value here is a proposal, not a ratified standard — argued from
          the sector&apos;s constraints, not from taste alone. The base{" "}
          <Link href="/docs">Pilipinas Interface components</Link> ship unstyled
          and are the intended starting point; a system is the surface, never
          the structure.
        </p>

        <h3>Color</h3>
        <div className="not-typeset my-4 grid gap-2 sm:grid-cols-2">
          {profile.palette.map((entry) => (
            <div
              key={entry.name}
              className="flex items-center gap-3 rounded-xl border border-neutral-200 p-2.5 dark:border-neutral-800"
            >
              <span
                aria-hidden
                className="size-12 shrink-0 rounded-lg border border-black/10 dark:border-white/10"
                style={{ backgroundColor: entry.hex }}
              />
              <span className="min-w-0">
                <span className="block text-[12px] font-semibold text-neutral-900 dark:text-neutral-100">
                  {entry.name}
                  <span className="ml-2 font-mono text-[10px] font-normal text-neutral-400">
                    {entry.hex}
                  </span>
                </span>
                <span className="mt-0.5 block text-[11px] leading-4 text-neutral-500 dark:text-neutral-400">
                  {entry.role}
                </span>
              </span>
            </div>
          ))}
        </div>

        <h3>Typography</h3>
        <p>{profile.typography}</p>

        <h3>Radius, space, elevation, motion, iconography</h3>
        <dl className="not-typeset my-3 divide-y divide-neutral-200 border-y border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
          {(
            [
              ["Radius", profile.scale.radius],
              ["Space", profile.scale.space],
              ["Elevation", profile.scale.elevation],
              ["Motion", profile.scale.motion],
              ["Iconography", profile.scale.iconography],
            ] as const
          ).map(([term, value]) => (
            <div key={term} className="grid grid-cols-[110px_1fr] gap-4 py-3">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-neutral-400 dark:text-neutral-500">
                {term}
              </dt>
              <dd className="text-[13px] leading-6 text-neutral-700 dark:text-neutral-300">
                {value}
              </dd>
            </div>
          ))}
        </dl>

        <h2 id="components" className="scroll-mt-16">Components in this dress</h2>
        <p>
          The same three archetypes every Pilipinas Interface page shares — an
          advisory banner, a ledger record with a status pill, and a labelled
          field — re-skinned in {profile.name} surfaces. Nothing here is a new
          component; that is the point.
        </p>
        <SystemPreviews preview={profile.preview} skin={profile.skin} />

        <h2 id="anti-slop" className="scroll-mt-16">Anti-slop</h2>
        <p>What this system refuses to do, no matter how persuasive the mockup:</p>
        <ul>
          {profile.antiSlop.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>

        <h2 id="install-for-your-agent" className="scroll-mt-16">Install for your coding agent</h2>
        <p>
          Paste this brief into your coding agent before it touches anything
          sector-facing. It carries the constraints that keep output faithful
          to this direction.
        </p>
        <div className="not-typeset my-4 overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800">
          <div className="flex items-center justify-between border-b border-neutral-200 bg-neutral-50 px-4 py-2 dark:border-neutral-800 dark:bg-neutral-900/50">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400 dark:text-neutral-500">
              agent brief — {profile.slug}
            </span>
            <CopyBlock text={profile.agentPrompt} label="Copy brief" />
          </div>
          <pre className="overflow-x-auto whitespace-pre-wrap px-4 py-3 text-[11px] leading-5 text-neutral-700 dark:text-neutral-300">
            {profile.agentPrompt}
          </pre>
        </div>

        <p className="!mt-8 border-t border-neutral-200 pt-4 text-[11px] leading-5 text-neutral-400 dark:border-neutral-800 dark:text-neutral-500">
          {profile.disclaimer}
        </p>

        <nav
          aria-label="Systems"
          className="not-typeset mt-6 flex items-stretch gap-3 border-t border-neutral-200 pt-6 dark:border-neutral-800"
        >
          {prev ? (
            <Link
              href={`/systems/${prev.slug}`}
              className="group flex-1 rounded-xl border border-neutral-200 p-4 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:hover:border-neutral-700"
            >
              <span className="block text-[10px] uppercase tracking-[0.12em] text-neutral-400 transition-transform duration-200 ease-out group-hover:-translate-x-1 dark:text-neutral-500">
                ← Previous system
              </span>
              <span className="mt-1 block text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">
                {prev.name}
              </span>
            </Link>
          ) : null}
          {next ? (
            <Link
              href={`/systems/${next.slug}`}
              className="group flex-1 rounded-xl border border-neutral-200 p-4 text-right transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:hover:border-neutral-700"
            >
              <span className="block text-[10px] uppercase tracking-[0.12em] text-neutral-400 transition-transform duration-200 ease-out group-hover:translate-x-1 dark:text-neutral-500">
                Next system →
              </span>
              <span className="mt-1 block text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">
                {next.name}
              </span>
            </Link>
          ) : null}
        </nav>
      </article>
    </div>
  );
}
