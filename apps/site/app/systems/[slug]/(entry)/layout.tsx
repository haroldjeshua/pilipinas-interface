import type { ReactNode } from "react";
import { EntrySystemShell } from "@/components/systems/entry-system-shell";
import { SystemEntryHero } from "@/components/systems/system-entry-hero";
import { ENTRY_TOC } from "@/lib/systems/entry-tocs";

/**
 * Entry-only nested layout. The flagship hero lives at the route segment, so
 * every System gets one fixed opening frame without repeating page markup.
 * Foundation and Study routes have their own layouts without the hero.
 */
export default async function EntryLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <EntrySystemShell slug={slug} toc={ENTRY_TOC[slug]} hero={<SystemEntryHero slug={slug} />}>
      {children}
    </EntrySystemShell>
  );
}
