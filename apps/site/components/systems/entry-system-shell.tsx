import type { ReactNode } from "react";
import { OnThisPage } from "@/components/on-this-page";
import { EntrySystemNav } from "@/components/systems/entry-system-nav";
import { CopyBlock } from "@/components/copy-button";

/**
 * Shared shell for individual system entry pages: left nav, main reading column,
 * right rail with on-this-page and copy-prompt for the sector brief.
 */
export function EntrySystemShell({
  slug,
  agentPrompt,
  children,
}: {
  slug: string;
  agentPrompt: string;
  children: ReactNode;
}) {
  return (
    <div data-toc-scope className="mx-auto grid w-full max-w-[1232px] items-start justify-center gap-10 px-6 py-8 md:px-10 lg:px-14 lg:grid-cols-[auto_1fr]">
      <EntrySystemNav slug={slug} />
      <main className="typeset min-w-0 w-full max-w-[880px]">{children}</main>
      <aside className="hidden w-56 self-start xl:block">
        <div className="sticky top-8 flex flex-col gap-6">
          <OnThisPage />
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-400 dark:text-neutral-500">
              Agent brief
            </p>
            <p className="mt-1 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
              Ready-to-paste context for a coding agent.
            </p>
            <div className="mt-2">
              <CopyBlock text={agentPrompt} label="Copy brief" />
            </div>
          </div>
          <a
            href="https://github.com/haroldjeshua/pilipinas-interface"
            rel="noreferrer"
            className="text-[12px] text-neutral-500 underline underline-offset-2 hover:text-neutral-900 dark:text-neutral-500 dark:hover:text-neutral-200"
          >
            View on GitHub
          </a>
        </div>
      </aside>
    </div>
  );
}
