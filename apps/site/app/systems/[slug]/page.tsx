import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SYSTEM_ORDER, getSystem } from "@/lib/systems";
import { SystemDossier } from "@/components/systems/system-dossier";

export const dynamicParams = false;

export function generateStaticParams() {
  return SYSTEM_ORDER.map((system) => ({ slug: system.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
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
  const profile = getSystem(slug);
  if (!profile) notFound();
  return <SystemDossier profile={profile} />;
}
