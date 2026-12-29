import type { Metadata } from "next";
import Link from "next/link";
import { ComponentArticle } from "@/components/component-article";
import { TextareaDemo } from "./demo";

export const metadata: Metadata = { title: "Textarea" };

export default function TextareaPage() {
  return (
    <ComponentArticle
      slug="textarea"
      title="Textarea"
      previewLabel="Multiline"
      lede="A multiline text field for longer responses. It uses the same field contract as Input."
    >
      <TextareaDemo />

      <h2 id="when-to-use">When to use</h2>
      <p>
        Use Textarea for messages, notes, feedback, or descriptions where a single line is too small.
        Use <Link href="/docs/components/field">Text Field</Link> for names, email addresses, numbers, and other short values.
      </p>

      <h2 id="composition">Composition</h2>
      <p>
        Pair Textarea with <code>Field</code>, <code>FieldLabel</code>, <code>FieldDescription</code>, and <code>FieldError</code>.
        The Field links description and error text to the control with <code>aria-describedby</code>.
      </p>

      <h2 id="behavior">Behavior</h2>
      <p>
        The textarea grows with content (field sizing) from a small minimum height to a sensible maximum, then scrolls.
        It supports disabled, read-only, and invalid states. For a character limit, show the count or error in{" "}
        <code>FieldDescription</code>/<code>FieldError</code> rather than hiding the limit from assistive tech.
      </p>

      <h2 id="related">Related</h2>
      <p>
        <Link href="/docs/components/field">Text Field</Link> covers single-line inputs and field composition.{" "}
        <Link href="/docs/components/input-group">Input Group</Link> can place textarea actions in a block-end addon.
      </p>
    </ComponentArticle>
  );
}
