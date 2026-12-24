import type { Metadata } from "next";
import { ComponentArticle, ComponentSpecimen } from "@/components/component-article";
import { DocumentMetaDemo, DocumentMetaMonoDemo } from "./demo";

export const metadata: Metadata = {
  title: "Document Meta",
};

export default function DocumentMetaPage() {
  return (
    <ComponentArticle
      slug="document-meta"
      title="Document Meta"
      previewLabel="Identity block"
      lede="The identity block of a document: type, number, series, signed date, issuing office and source. Fields are data, so the same block renders on a register, a detail rail or a print footer."
    >
      <DocumentMetaDemo />

      <h2 id="mono-values">Mono values</h2>
      <ComponentSpecimen
        code={`<DocumentMeta mono fields={[
  ["Reference", "DEMO-2026-0847"],
  ["Issued", "9 December 2026"],
]} />`}
      >
        <DocumentMetaMonoDemo />
      </ComponentSpecimen>
      <p>
        Pass <code>mono</code> when values are codes, numbers or dates that
        should line up in columns. Figures use tabular numerals either way
        when the value itself is numeric text in the mono face.
      </p>

      <h2>Props</h2>
      <div className="not-typeset my-4 overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-left text-caption">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th className="px-3 py-2 font-medium">Prop</th>
              <th className="px-3 py-2 font-medium">Type</th>
              <th className="px-3 py-2 font-medium">Description</th>
            </tr>
          </thead>
          <tbody className="align-top [&_tr]:border-b [&_tr]:border-border [&_tr:last-child]:border-0">
            <tr>
              <td className="px-3 py-2 font-mono">fields</td>
              <td className="px-3 py-2 font-mono">(readonly [string, ReactNode])[]</td>
              <td className="px-3 py-2">Label and value rows, in reading order.</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-mono">title</td>
              <td className="px-3 py-2 font-mono">string</td>
              <td className="px-3 py-2">Optional caption above the rows, such as “Provenance”.</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-mono">mono</td>
              <td className="px-3 py-2 font-mono">boolean</td>
              <td className="px-3 py-2">Render values in the mono face with tabular figures.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Accessibility</h2>
      <p>
        Rows render as a real <code>dl</code>. Keep labels short. Never fill a
        field the source does not publish. Omit the row instead of writing
        “unknown”, which readers parse as a value.
      </p>

      <h2>Related</h2>
      <p>
        Pair it with <a href="/docs/components/provenance-note">Provenance Note</a>{" "}
        when the page carries a summary, and with{" "}
        <a href="/docs/components/button">Button</a> for the source and PDF
        actions beside it.
      </p>
    </ComponentArticle>
  );
}
