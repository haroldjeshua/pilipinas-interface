import { HomePageLayout } from "@/components/home-layout";
import type { ReactNode } from "react";

export default function ExperimentsLayout({ children }: { children: ReactNode }) {
  return <HomePageLayout>{children}</HomePageLayout>;
}
