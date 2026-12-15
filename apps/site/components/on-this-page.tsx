"use client";

import type { ComponentProps } from "react";
import { usePathname } from "next/navigation";
import { OnThisPage as OnThisPageBase, type TocItem } from "@/components/ui/on-this-page";

export type { TocItem };

type OnThisPageProps = ComponentProps<typeof OnThisPageBase>;

/**
 * Site-scoped wrapper. The registry item renders a contents rail for any
 * scope; only this layer decides which of our routes deserve one.
 */
export function OnThisPage({ items, ...props }: OnThisPageProps) {
  const pathname = usePathname();
  const allowed =
    items !== undefined ||
    pathname.startsWith("/docs/components/") ||
    pathname.startsWith("/docs/foundations/");
  if (!allowed) return null;
  // Remount per route so the rail rescans the new page's headings instead of
  // keeping a stale (or empty) scan from the previous docs page.
  return <OnThisPageBase key={pathname} items={items} {...props} />;
}
