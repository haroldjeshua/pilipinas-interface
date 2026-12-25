import type { Metadata } from "next";
import { ComponentArticle, ComponentSpecimen } from "@/components/component-article";
import { ProvenanceKindsDemo, ProvenanceNoteDemo } from "./demo";

export const metadata: Metadata = {
  title: "Provenance Note",
};

export default function ProvenanceNotePage() {
  return (
    <ComponentArticle
      slug="provenance-note"
      title="Provenance Note"
      previewLabel="With source"
      lede="A fixed label that says what the nearby content is: a summary, an illustration or a sample. The source rides beside it, so a summary is never mistaken for the record itself."
    >
      <ProvenanceNoteDemo />

      <h2 id="kinds">Kinds</h2>
      <ComponentSpecimen
        code={`<ProvenanceNote kind="summary" sourceLabel="Official Gazette" />
<ProvenanceNote kind="illustration" sourceLabel="op-proper.gov.ph" />
<ProvenanceNote kind="sample" />
<ProvenanceNote kind="source" sourceLabel="Official Gazette" />`}
      >
        <ProvenanceKindsDemo />
      </ComponentSpecimen>
      <p>
        The sentence is fixed per kind. <code>summary</code> and{" "}
        <code>illustration</code> both end with “not official text”.{" "}
        <code>sample</code> marks study data. <code>source</code> leads with
        “Source:” and nothing else. Pass <code>sourceLabel</code> to name the
        authority; add <code>sourceHref</code> and the name links out, marked
        as external.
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
              <td className="px-3 py-2 font-mono">kind</td>
              <td className="px-3 py-2 font-mono">"summary" | "illustration" | "sample" | "source"</td>
              <td className="px-3 py-2">What the nearby content is. Default <code>summary</code>.</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-mono">sourceLabel</td>
              <td className="px-3 py-2 font-mono">string</td>
              <td className="px-3 py-2">Name of the authoritative source, rendered after the label.</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-mono">sourceHref</td>
              <td className="px-3 py-2 font-mono">string</td>
              <td className="px-3 py-2">Destination for the source name. Opens in a new tab.</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-mono">children</td>
              <td className="px-3 py-2 font-mono">ReactNode</td>
              <td className="px-3 py-2">Extra words after the label, before the source.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Accessibility</h2>
      <p>
        The label is text. Colour never carries it alone. Keep the note beside
        the content it qualifies, not in a footer. A summary without this note
        reads as the official text, which is the failure this component exists
        to prevent.
      </p>

      <h2>Related</h2>
      <p>
        Pair it with <code>DocumentMeta</code> for the full identity block, and
        with <a href="/docs/components/banner">Banner</a> when the whole page
        is unofficial rather than one record inside it.
      </p>
    </ComponentArticle>
  );
}
