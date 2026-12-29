import type { Metadata } from "next";
import Link from "next/link";
import { ComponentArticle } from "@/components/component-article";
import { AlertDialogDemo } from "./demo";

export const metadata: Metadata = { title: "Alert Dialog" };

export default function AlertDialogPage() {
  return (
    <ComponentArticle
      slug="alert-dialog"
      title="Alert Dialog"
      previewLabel="Confirmation"
      lede="A modal confirmation for a consequential action. It requires an explicit response before the person returns to the page."
    >
      <AlertDialogDemo />

      <h2 id="when-to-use">When to use</h2>
      <p>
        Use Alert Dialog for destructive or irreversible actions: delete, revoke, discard,
        permanently remove. The title states the action. The description states the consequence.
      </p>
      <p>
        Do not use Alert Dialog for routine notices, editable forms, or information that can be
        shown inline. Use <Link href="/docs/components/dialog">Dialog</Link> for a focused task
        that is not destructive.
      </p>

      <h2 id="composition">Composition</h2>
      <p>
        <code>AlertDialog</code> owns state. <code>AlertDialogContent</code> renders the panel.
        Use <code>AlertDialogTitle</code> and <code>AlertDialogDescription</code> so the
        alert-dialog semantics are complete. <code>AlertDialogCancel</code> is the safe exit;{" "}
        <code>AlertDialogAction</code> confirms the decision.
      </p>

      <h2 id="behavior">Behavior and accessibility</h2>
      <p>
        Alert Dialog uses alert-dialog semantics. Focus moves into the dialog and returns to the
        trigger on close. Keep the action label specific ("Delete record", not "OK"). Do not make
        the destructive action the default focused control.
      </p>

      <h2 id="related">Related</h2>
      <p>
        <Link href="/docs/components/dialog">Dialog</Link> handles non-destructive focused tasks.{" "}
        <Link href="/patterns/dialogs-modals-sheets">Dialogs, Modals &amp; Sheets</Link> explains
        when to choose each surface.
      </p>
    </ComponentArticle>
  );
}
