import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { CheckboxDemo } from "./demo";

export const metadata: Metadata = {
  title: "Checkbox",
};

export default function CheckboxPage() {
  return (
    <DocsArticle
      kicker="Components"
      title="Checkbox"
      lede="Spring breathe-and-draw check, partial-selection indeterminate, size variants. Intended for requirements checklists and consent rows, not for grouping radio-like choices."
    >
      <div className="not-typeset my-5 max-w-md">
        <CheckboxDemo />
      </div>

      <h2>Install</h2>
      <div className="not-typeset my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/checkbox" />
      </div>

      <h2>Props</h2>
      <ul>
        <li><code>checked</code> / <code>defaultChecked</code> / <code>onCheckedChange(next: boolean)</code></li>
        <li><code>indeterminate</code>; dash instead of check; reports <code>true</code> on click. For select-all over a partial selection.</li>
        <li><code>size</code>; <code>default</code> (36px row) or <code>compact</code> (28px).</li>
      </ul>

      <h2>Why this is here</h2>
      <p>
        Government intake forms front-load requirements: IDs, certifications, passport photos,
        proof of residency. People tick them off one at a time and watch a counter grow. Checkbox
        is the atom of that pattern; indeterminate state handles partial select-alls on table
        views of applicants without building a bespoke tri-state component each time.
      </p>
    </DocsArticle>
  );
}
