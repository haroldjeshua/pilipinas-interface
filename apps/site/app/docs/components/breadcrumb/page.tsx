import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { BreadcrumbDemo } from "./demo";

export const metadata: Metadata = {
  title: "Breadcrumb",
};

export default function BreadcrumbPage() {
  return (
    <DocsArticle
      kicker="Components"
      title="Breadcrumb"
      lede="Locator for dense, nested admin surfaces: overflow collapses to an ellipsis with a tooltip showing hidden segments, default 28px crumbs."
    >
      <div className="not-typeset my-5">
        <BreadcrumbDemo />
      </div>

      <h2>Install</h2>
      <div className="not-typeset my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/breadcrumb" />
      </div>

      <h2>Why this is here</h2>
      <p>
        Records and disbursement consoles go three or four levels deep; regions, districts,
        barangays, programs. A breadcrumb keeps an officer from needing to remember how they
        got here; it collapses on narrow panels rather than wrapping into noise.
      </p>
    </DocsArticle>
  );
}
