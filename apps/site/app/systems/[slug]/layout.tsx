import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { SystemEntryHero } from "@/components/systems/system-entry-hero";
import { isActiveSystem } from "@/lib/systems";

/**
 * Shared frame for every route under /systems/[slug]. Next.js nested layouts
 * persist across child routes, so mounting the hero here keeps one flagship
 * opening frame on the introduction, each foundation delta and the study.
 * The per-section layouts below still own their own nav and right rail.
 *
 * Routing gate: only active Systems (see ACTIVE_SYSTEM_SLUGS) resolve here.
 * Coming-soon entries are gallery cards only — no slug, path, or route.
 */
export default async function SystemLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!isActiveSystem(slug)) notFound();
  return (
    <>
      <SystemEntryHero slug={slug} />
      {children}
    </>
  );
}
