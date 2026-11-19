import type { ReactNode } from "react";
import { OnThisPage } from "@/components/on-this-page";
import { EntrySystemNav } from "@/components/systems/entry-system-nav";
import { CopyBlock } from "@/components/copy-button";

export function EntrySystemShell({
  slug,
  agentPrompt,
  tocItems,
  children,
}: {
  slug: string;
  agentPrompt: string;
  tocItems?: { id: string; text: string; level: 2 | 3 }[];
  children: ReactNode;
}) {
  return (
    <div data-toc-scope className="mx-auto flex w-full max-w-[1440px] items-start gap-10 px-6 py-8 md:px-10">
      <EntrySystemNav slug={slug} />
      <main className="typeset min-w-0 w-full max-w-[880px]">{children}</main>
      <aside className="hidden w-56 self-start xl:block">
        <div className="sticky top-8 flex flex-col gap-6">
          <OnThisPage items={tocItems} />
          <div className="border-t border-neutral-200 pt-4 dark:border-neutral-800">
            <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-400 dark:text-neutral-500">
              Install
            </p>
            <p className="mt-1 text-[12px] leading-5 text-neutral-600 dark:text-neutral-400">
              For your coding agent
            </p>
            <div className="mt-2">
              <CopyBlock text={agentPrompt} label="Copy prompt" />
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
