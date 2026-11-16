"use client";

import { usePathname } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import type { ReactNode } from "react";

export function HeaderGate({ action }: { action?: ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/docs")) return null;
  return <SiteHeader action={action} />;
}
