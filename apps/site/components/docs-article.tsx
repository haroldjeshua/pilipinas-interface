import type { ReactNode } from "react";

export function DocsArticle({
  kicker,
  title,
  lede,
  children,
}: {
  kicker: string;
  title: string;
  lede?: string;
  children: ReactNode;
}) {
  return (
    <article className="typeset max-w-2xl">
      <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-neutral-500">{kicker}</p>
      <h1>{title}</h1>
      {lede ? <p>{lede}</p> : null}
      {children}
    </article>
  );
}
