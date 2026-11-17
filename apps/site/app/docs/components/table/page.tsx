import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { TableDemo } from "./demo";

export const metadata: Metadata = {
  title: "Table",
};

export default function TablePage() {
  return (
    <DocsArticle
      kicker="Components"
      title="Table"
      lede="Applicant ledgers and batch lists: fluid-hover rows, size ladder, sortable headers, portal overflow for row actions. Designed for wide admin surfaces, not for tiny marketing grids."
    >
      <div className="not-typeset my-5 scroll-fade-x overflow-x-auto">
        <TableDemo />
      </div>

      <h2>Install</h2>
      <div className="not-typeset my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/table" />
      </div>

      <h2>Why this is here</h2>
      <p>
        Every barangay system converges on a ledger: scholarships, disbursements, grievances,
        responses. Table ships the sort-and-scan rhythm; compose with{" "}
        <code>@pilipinas/badge</code> for status columns and <code>@pilipinas/checkbox</code> for
        row selection. Dense by default; 13px rows survive dense viewports.
      </p>
    </DocsArticle>
  );
}
