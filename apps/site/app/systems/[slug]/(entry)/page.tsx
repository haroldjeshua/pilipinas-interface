import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSystem, isActiveSystem } from "@/lib/systems";
import { OpPhEntry } from "@/components/systems/op-ph-entry";

export function generateStaticParams() {
  return [{ slug: "op-ph" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const profile = getSystem(slug);
  if (!profile || !isActiveSystem(slug)) return {};
  return { title: `Introduction · ${profile.name}`, description: profile.tagline };
}

export default async function SystemDossierPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!isActiveSystem(slug)) notFound();
  if (slug === "op-ph") return <OpPhEntry />;
  notFound();
}
