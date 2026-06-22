"use client";

import type { ReactNode } from "react";
import { HomeLayout } from "fumadocs-ui/layouts/home";
import { baseOptions } from "@/lib/layout.shared";

const options = baseOptions();

export function HomePageLayout({ children }: { children: ReactNode }) {
  return <HomeLayout {...options}>{children}</HomeLayout>;
}
