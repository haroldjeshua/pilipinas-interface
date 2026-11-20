import type { ReactNode } from "react";
import { DocPager } from "@/components/doc-pager";
import { OnThisPage } from "@/components/on-this-page";


export function DocsArticle({
  kicker,
  title,
  lede,
  titleClassName,
  children,
}: {
  /** Optional eyebrow. Omit on indices where it restates the title. */
  kicker?: string;
  title: string;
  lede?: string;
  /** Opt-in typography override for the h1, e.g. "font-display" for the /docs index. */
  titleClassName?: string;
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
      <OnThisPage />
    </div>
  );
}
