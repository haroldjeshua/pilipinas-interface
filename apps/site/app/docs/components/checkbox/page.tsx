import type { Metadata } from "next";
import { ComponentArticle } from "@/components/component-article";
import { CheckboxDemo } from "./demo";

export const metadata: Metadata = {
  title: "Checkbox",
};

export default function CheckboxPage() {
  return (
    <ComponentArticle slug="checkbox" title="Checkbox"
      lede="Requirements checklists and consent rows. The check draws on spring; indeterminate shows a partial select-all without inventing a third state."
    >
      <div className="not-typeset my-5 max-w-md">
        <CheckboxDemo />
      </div>

      <h2>Props</h2>
      <ul>
        <li><code>checked</code> / <code>defaultChecked</code> / <code>onCheckedChange(next: boolean)</code></li>
        <li><code>indeterminate</code>; shows a dash and reports <code>true</code> on click. Use for a partial select-all.</li>
        <li><code>size="default" | "compact"</code>; 16px or 14px box. Omit to follow the surrounding size context; row height comes from that context, not from this prop.</li>
      </ul>

      <h2>Related</h2>
      <p>
        <code>Table</code> for selectable applicant rows, <code>Field</code> for label and error
        wiring. Focus and selected fills follow the <a href="/docs/foundations/colors">Colors</a> tokens.
      </p>
    </ComponentArticle>
  );
}
