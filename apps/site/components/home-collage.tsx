"use client";

import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import { Switch } from "@/components/ui/switch";

/**
 * Decorative cluster for the landing page: registry components shown the
 * way a civic build actually uses them. The cluster is aria-hidden and
 * pointer-events-none in app/page.tsx, so none of this is interactive.
 */
export function HomeCollage() {
  return (
    <>
      {/* Breadcrumb pill: the path a citizen's application lives at */}
      <div className="absolute left-[26%] top-[2%] w-max -rotate-[1deg] rounded-xl border border-black/[0.08] bg-white px-2.5 py-1 shadow-sm dark:border-white/[0.09] dark:bg-neutral-800">
        <Breadcrumb>
          <BreadcrumbList className="text-[11px] text-neutral-600 dark:text-neutral-300">
            <BreadcrumbItem>
              <BreadcrumbLink href="/docs">Records</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbItem>
              <BreadcrumbLink href="/docs">Scholarship</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbItem>
              <BreadcrumbPage>2026-0271</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      {/* Switch specimen: consent preference rendered as a row */}
      <div className="absolute left-[-1%] top-[68%] -rotate-[2deg] rounded-xl border border-black/[0.08] bg-white px-3 py-2 shadow-sm dark:border-white/[0.09] dark:bg-neutral-800">
        <Switch checked onToggle={() => undefined} label="DSWD cross-check" size="compact" />
      </div>

      {/* Receipt: closes the cycle the /docs/implementation flow opens */}
      <div
        aria-hidden="true"
        className="absolute right-[-2%] top-[52%] w-52 rotate-[2deg] rounded-sm border border-neutral-200 bg-neutral-50 text-[10px] shadow-lg dark:border-neutral-700 dark:bg-neutral-800"
      >
        <div className="border-b border-dashed border-neutral-300 px-3 py-1.5 text-[8px] uppercase tracking-[0.18em] text-neutral-500 dark:border-neutral-700 dark:text-neutral-400">
          e-gov receipt · Republic of the Philippines
        </div>
        <dl className="grid grid-cols-[auto_auto] gap-x-3 gap-y-0.5 px-3 py-2 text-neutral-700 dark:text-neutral-200">
          <dt className="text-neutral-500 dark:text-neutral-400">Grant</dt>
          <dd className="text-right font-mono">2026-0271</dd>
          <dt className="text-neutral-500 dark:text-neutral-400">Program</dt>
          <dd className="text-right">Scholarships 2026</dd>
          <dt className="text-neutral-500 dark:text-neutral-400">Amount</dt>
          <dd className="text-right font-mono">₱12,000</dd>
        </dl>
        <div className="border-t border-dashed border-neutral-300 px-3 py-1.5 text-center dark:border-neutral-700">
          <span className="inline-flex rotate-[-1.5deg] items-center gap-1 rounded-[3px] border border-emerald-300 bg-emerald-50 px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-400">
            ✓ Released
          </span>
        </div>
      </div>
    </>
  );
}
