import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SYSTEM_ORDER, getSystem, PILIPINAS_GOV } from "@/lib/systems";
import { SystemDossier } from "@/components/systems/system-dossier";
import { PilipinasGovDossier } from "@/components/systems/pilipinas-gov-dossier";

// Note: no `dynamicParams = false` — unknown slugs already 404 via the
// getSystem() fallback, and dev mode caches static params before new ones exist.
export function generateStaticParams() {
  return [
    { slug: PILIPINAS_GOV.slug },
    ...SYSTEM_ORDER.map((system) => ({ slug: system.slug })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (slug === PILIPINAS_GOV.slug) {
    return {
      title: "pilipinas.gov · First implementation",
      description: PILIPINAS_GOV.tagline,
    };
  }
  const profile = getSystem(slug);
  if (!profile) return {};
  return {
    title: `${profile.name} · Pilipinas Systems`,
    description: profile.tagline,
  };
}

export default async function SystemDossierPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === PILIPINAS_GOV.slug) return <PilipinasGovDossier />;
  const profile = getSystem(slug);
  if (!profile) notFound();
  return <SystemDossier profile={profile} />;
}
