import type { ReactNode } from "react";
import { SystemTheme } from "@/components/systems/system-theme";
import type { SystemSlug } from "@/components/systems/system-theme";

/** Wide opening frame for a System entry: one landscape composition that says
 *  what the direction is before the reading columns begin. */
export function SystemHero({
  slug,
  eyebrow,
  title,
  lede,
  children,
}: {
  slug: SystemSlug;
  eyebrow: string;
  title: string;
  lede: string;
  children: ReactNode;
}) {
  return (
    <section data-toc-ignore aria-label={`${title} preview`} className="not-typeset w-full">
      <SystemTheme slug={slug}>
        <div className="overflow-hidden rounded-2xl border border-border bg-surface-2">
          <div className="grid min-h-[65vh] items-center gap-8 p-6 md:grid-cols-[0.85fr_1.15fr] md:p-8">
            <div>
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                {eyebrow}
              </p>
              <h2 data-toc-ignore className="mt-3 font-display text-[32px] leading-[1.05] text-foreground">
                {title}
              </h2>
              <p className="mt-4 max-w-[52ch] text-[14px] leading-6 text-muted-foreground">{lede}</p>
            </div>
            <div className="flex w-full items-center justify-center">{children}</div>
          </div>
        </div>
      </SystemTheme>
    </section>
  );
}
