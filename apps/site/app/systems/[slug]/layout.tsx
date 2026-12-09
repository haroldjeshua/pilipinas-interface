import type { ReactNode } from "react";
import { SystemEntryHero } from "@/components/systems/system-entry-hero";

/**
 * Shared frame for every route under /systems/[slug]. Next.js nested layouts
 * persist across child routes, so mounting the hero here keeps one flagship
 * opening frame on the introduction, each foundation delta and the study.
 * The per-section layouts below still own their own nav and right rail.
 */
export default async function SystemLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <>
      <SystemEntryHero slug={slug} />
      {children}
    </>
  );
}
