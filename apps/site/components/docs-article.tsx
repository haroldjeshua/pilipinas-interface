import type { ReactNode } from "react";
import { DocPager } from "@/components/doc-pager";
import { OnThisPage } from "@/components/on-this-page";
import { PageContextFab } from "@/components/page-context-copy";


export function DocsArticle({
  kicker,
  title,
  lede,
  titleClassName,
  aside,
  children,
}: {
  /** Optional eyebrow. Omit on indices where it restates the title. */
  kicker?: ReactNode;
  title: string;
  lede?: string;
  /** Opt-in typography override for the h1, e.g. "font-display" for the /docs index. */
  titleClassName?: string;
  /** Extra content under On this page, used by component pages for install and copy. */
  aside?: ReactNode;
  children: ReactNode;
}) {
  // pb-24 (not py-8) clears the fixed bottom-right context pill at max
  // scroll, mirroring the top clearance under the fixed breadcrumb/Menu row.
  return (
    <div
      data-toc-scope
      className="mx-auto flex w-full max-w-[1232px] items-start justify-center gap-10 px-6 pb-24 pt-8 md:px-10 lg:px-14"
    >
      <article className="typeset min-w-0 w-full max-w-[880px]">
        {kicker ? (
          typeof kicker === "string" ? (
            <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-neutral-500">{kicker}</p>
          ) : (
            <div className="not-typeset mb-3">{kicker}</div>
          )
        ) : null}
        <h1 className={`font-display ${titleClassName ?? ""}`.trim()}>{title}</h1>
        {lede ? <p>{lede}</p> : null}
        {/* Rail actions have no rail to live in below xl, so the same aside
            stack renders inline under the lede instead of vanishing. */}
        {aside ? (
          <div className="mt-6 flex flex-col gap-6 xl:hidden">{aside}</div>
        ) : null}
        {children}
        <DocPager />
      </article>
      {aside ? (
        // The aside itself sticks: sticky on the inner wrapper had no travel
        // range because the aside was only as tall as its content. A tall rail
        // scrolls inside its own box instead of clipping past the viewport.
        <aside className="scroll-fade sticky top-8 hidden max-h-[calc(100svh-4rem)] w-56 shrink-0 self-start overflow-y-auto xl:block">
          <div className="flex flex-col gap-6">
            <OnThisPage />
            {aside}
          </div>
        </aside>
      ) : null}
      <PageContextFab />
    </div>
  );
}
