import type { ReactNode } from "react";
import { EntrySystemShell } from "@/components/systems/entry-system-shell";
import { OOTP_PH_STUDY_TOC } from "@/lib/systems/entry-tocs";

/** The Study is one page; its sections are the right rail. */
export default async function StudyLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <EntrySystemShell slug={slug} toc={OOTP_PH_STUDY_TOC}>
      {children}
    </EntrySystemShell>
  );
}
