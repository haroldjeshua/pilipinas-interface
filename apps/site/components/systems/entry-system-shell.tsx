import type { ReactNode } from "react";
import { EntrySystemNav } from "@/components/systems/entry-system-nav";
import { OnThisPage, type TocItem } from "@/components/on-this-page";

/**
 * Shell for System entry pages: an optional full-width hero, then a left
 * page-level nav, a centered reading column and a page-specific right rail.
 * The left nav names pages; `toc` names sections on the current page.
 */
export function EntrySystemShell({
  slug,
  hero,
  toc,
  children,
}: {
  slug: string;
  hero?: ReactNode;
  toc?: TocItem[];
  children: ReactNode;
}) {
  return (
    <div data-toc-scope className="mx-auto flex w-full max-w-[1232px] flex-col px-6 py-8 md:px-10">
      {hero ? <div className="mb-10">{hero}</div> : null}
      <div className="flex w-full items-start gap-10">
        <EntrySystemNav slug={slug} />
        <main className="typeset min-w-0 w-full max-w-[880px]">{children}</main>
        {toc?.length ? (
          <aside className="sticky top-8 hidden w-56 shrink-0 xl:block">
            <OnThisPage items={toc} />
          </aside>
        ) : null}
      </div>
    </div>
  );
}
