import type { ReactNode } from "react";
import { EntrySystemShell } from "@/components/systems/entry-system-shell";
import { ENTRY_TOC } from "@/lib/systems/entry-tocs";

/**
 * Introduction-only nested layout. The flagship hero is mounted by the shared
 * [slug] layout above this segment, so it also appears on Foundation and
 * Study routes. This layout only supplies the introduction's page-level rail.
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
    <EntrySystemShell slug={slug} toc={ENTRY_TOC[slug]}>
      {children}
    </EntrySystemShell>
  );
}
