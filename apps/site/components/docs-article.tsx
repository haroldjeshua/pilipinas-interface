import type { ReactNode } from "react";
import { DocPager } from "@/components/doc-pager";


export function DocsArticle({
  kicker,
  title,
  lede,
  titleClassName,
  children,
}: {
  kicker: string;
  title: string;
  lede?: string;
  /** Opt-in typography override for the h1, e.g. "font-display" for the /docs index. */
  titleClassName?: string;
  children: ReactNode;
}) {
  return (
    <article className="typeset mx-auto w-full max-w-[1080px] min-w-0 px-6 py-8 md:px-10 lg:px-14">
      <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-neutral-500">{kicker}</p>
      <h1 className={titleClassName}>{title}</h1>
      {lede ? <p>{lede}</p> : null}
      {children}
      <DocPager />
    </article>
  );
}
