import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { COMPONENT_OVERVIEW_GROUPS } from "@/lib/docs-nav";
import { ComponentsOverview } from "./overview";

export const metadata: Metadata = { title: "Components" };

export default function ComponentsIndexPage() {
  return (
    <DocsArticle
      title="Components"
      lede="Reusable building blocks. Each page has a live specimen, copyable code and usage rules."
    >
      <ComponentsOverview groups={COMPONENT_OVERVIEW_GROUPS} />
    </DocsArticle>
  );
}
