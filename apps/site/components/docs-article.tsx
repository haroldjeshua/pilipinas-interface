import type { ReactNode } from "react";
import { DocPager } from "@/components/doc-pager";
import { OnThisPage } from "@/components/on-this-page";


export function DocsArticle({
  kicker,
  title,
  lede,
  titleClassName,
  aside,
  children,
}: {
  /** Optional eyebrow. Omit on indices where it restates the title. */
  kicker?: string;
  title: string;
  lede?: string;
  /** Opt-in typography override for the h1, e.g. "font-display" for the /docs index. */
  titleClassName?: string;
  /** Extra content under On this page, used by component pages for install and copy. */
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div
      data-toc-scope
      className="mx-auto flex w-full max-w-[1232px] items-start justify-center gap-10 px-6 py-8 md:px-10 lg:px-14"
    >
      <article className="typeset min-w-0 w-full max-w-[880px]">
        {kicker ? (
          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-neutral-500">{kicker}</p>
        ) : null}
        <h1 className={`font-display ${titleClassName ?? ""}`.trim()}>{title}</h1>
        {lede ? <p>{lede}</p> : null}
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
    </div>
  );
}
