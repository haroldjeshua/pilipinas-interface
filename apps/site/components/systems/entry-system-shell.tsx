"use client";

import type { ReactNode } from "react";
import { OnThisPage } from "@/components/on-this-page";
import { EntrySystemNav } from "@/components/systems/entry-system-nav";
import { CopyBlock } from "@/components/copy-button";
import { useIcons } from "@/lib/icon-context";
import { useState, useEffect } from "react";
import Link from "next/link";

function useGitHubStars() {
  const [stars, setStars] = useState<number | null>(null);
  useEffect(() => {
    let cancelled = false;
    fetch("https://api.github.com/repos/haroldjeshua/pilipinas-interface")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data && typeof data.stargazers_count === "number") {
          setStars(data.stargazers_count);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);
  return stars;
}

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
  const stars = useGitHubStars();
  const icons = useIcons();
  const StarIcon = icons.star;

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
          <div className="border-t border-neutral-200 pt-4 dark:border-neutral-800">
            <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-400 dark:text-neutral-500">
              GitHub
            </p>
            <p className="mt-1 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
              Please star me pookie.
            </p>
            <Link
              href="https://github.com/haroldjeshua/pilipinas-interface"
              rel="noreferrer"
              className="mt-2 inline-flex h-7 items-center gap-1.5 rounded-md border border-neutral-200 bg-neutral-50 px-2 text-[11px] font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-300 dark:hover:bg-neutral-800"
            >
              <StarIcon size={12} strokeWidth={1.5} />
              {stars == null ? "—" : stars.toLocaleString()}
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}
