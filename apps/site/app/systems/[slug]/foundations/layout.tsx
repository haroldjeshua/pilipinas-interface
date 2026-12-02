import type { ReactNode } from "react";
import { EntrySystemShell } from "@/components/systems/entry-system-shell";
import { FOUNDATION_TOC } from "@/lib/systems/entry-tocs";

/** Foundation deltas share one reading frame across every System. */
export default async function FoundationsLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <EntrySystemShell slug={slug} toc={FOUNDATION_TOC}>
      {children}
    </EntrySystemShell>
  );
}
