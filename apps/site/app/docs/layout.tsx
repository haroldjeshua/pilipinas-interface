import { DocNav } from "@/components/doc-nav";
import type { ReactNode } from "react";

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-4 py-10 md:grid-cols-[180px_minmax(0,1fr)] lg:grid-cols-[200px_minmax(0,1fr)]">
      <aside className="md:sticky md:top-16 md:self-start">
        <DocNav />
      </aside>
      <article className="min-w-0">{children}</article>
    </div>
  );
}
