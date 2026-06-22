import { DocsLayout } from "fumadocs-ui/layouts/docs";
import type { ReactNode } from "react";
import { docsOptions } from "@/lib/layout.shared";
import { getDocsTree } from "@/lib/tree";

export default function ExperimentsSlugLayout({ children }: { children: ReactNode }) {
  const tree = getDocsTree();

  return (
    <DocsLayout
      {...docsOptions()}
      tree={tree}
      tabs={false}
      sidebar={{
        defaultOpenLevel: 0,
      }}
    >
      {children}
    </DocsLayout>
  );
}
