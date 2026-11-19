import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { EntrySystemShell } from "@/components/systems/entry-system-shell";
import { PHILSYS_FOUNDATIONS, PHILSYS_FOUNDATION_KEYS } from "@/lib/systems/philsys-foundations";
import { philsys } from "@/lib/systems/philsys";

interface Params {
  params: Promise<{ slug: string; name: string }>;
}

export function generateStaticParams() {
  // Build static params only for PhilSys for now; other systems land in Phase 4.
  return PHILSYS_FOUNDATION_KEYS.map((name) => ({ slug: "philsys", name }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { name } = await params;
  const page = PHILSYS_FOUNDATIONS[name as keyof typeof PHILSYS_FOUNDATIONS];
  return { title: page?.title ?? "Foundation", description: page?.lead ?? "System foundation delta" };
}

export default async function FoundationDeltaPage({ params }: Params) {
  const { slug, name } = await params;
  if (slug !== "philsys") notFound();

  const key = name as keyof typeof PHILSYS_FOUNDATIONS;
  const page = PHILSYS_FOUNDATIONS[key];
  if (!page) notFound();

  return (
    <EntrySystemShell slug="philsys" agentPrompt={philsys.agentPrompt}>
      <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-500">
        PhilSys · Foundations
      </p>
      <h1 className="font-display">{page.title}</h1>
      <p className="lede">{page.lead}</p>
      <ul className="mt-6 space-y-3">
        {page.rows.map((row) => (
          <li key={row.name} className="flex flex-col gap-0.5 border-t border-neutral-200 pt-3 dark:border-neutral-800">
            <span className="text-[13px] font-semibold text-neutral-800 dark:text-neutral-100">{row.name}</span>
            <span className="font-mono text-[12px] text-neutral-500 dark:text-neutral-400">{row.value}</span>
            <span className="text-[12px] leading-snug text-neutral-500 dark:text-neutral-400">{row.rationale}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 space-y-3">
        {page.prose.map((p, i) => (
          <p key={i} className="text-[14px] leading-6 text-neutral-700 dark:text-neutral-300">{p}</p>
        ))}
      </div>
    </EntrySystemShell>
  );
}
