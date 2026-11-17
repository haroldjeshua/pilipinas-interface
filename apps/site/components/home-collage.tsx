"use client";

import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";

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

      {/* Badge pair: the two states a citizen sees on their application */}
      <div className="absolute right-[0%] top-[46%] flex rotate-[2deg] flex-col gap-1.5">
        <Badge color="amber" variant="solid">For review</Badge>
        <Badge color="emerald" variant="solid">Released</Badge>
      </div>

      {/* Switch specimen: consent preference rendered as a row */}
      <div className="absolute left-[0%] top-[68%] -rotate-[2deg] rounded-xl border border-black/[0.08] bg-white px-3 py-2 shadow-sm dark:border-white/[0.09] dark:bg-neutral-800">
        <Switch checked onToggle={() => undefined} label="DSWD cross-check" size="compact" />
      </div>

      {/* Checkbox specimen: the certification every application makes */}
      <div className="absolute right-[6%] top-[72%] flex rotate-[1deg] items-center gap-2 rounded-xl border border-black/[0.08] bg-white px-3 py-2 shadow-sm dark:border-white/[0.09] dark:bg-neutral-800">
        <Checkbox defaultChecked onCheckedChange={() => undefined} />
        <span className="text-[11px] text-neutral-600 dark:text-neutral-300">I certify this is true</span>
      </div>
    </>
  );
}
