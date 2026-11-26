import type { Metadata } from "next";
import { ComponentArticle } from "@/components/component-article";
import { FileUploadDemo } from "./demo";

export const metadata: Metadata = { title: "File Upload" };

export default function FileUploadPage() {
  return (
    <ComponentArticle slug="file-upload" title="File Upload"
      lede="Selects files through the native picker and lists what was chosen. Transport and progress belong to the consumer."
    >
      <div className="not-typeset my-5">
        <FileUploadDemo />
      </div>

      <h2>Composition</h2>
      <p>
        <code>FileUpload</code> composes <code>Field</code>, the native file <code>Input</code>,{" "}
        <code>Button</code>, <code>Progress</code> and the shared icon slot map. It does not open a
        custom canvas or start a request. The picker stays native so keyboard and operating-system
        behavior come for free.
      </p>

      <h2>Props</h2>
      <ul>
        <li><code>label</code>, <code>description</code>: field copy. The label is tied to the native input.</li>
        <li><code>accept</code>, <code>multiple</code>, <code>maxSize</code>, <code>maxFiles</code>: rules applied only when supplied.</li>
        <li><code>value</code>, <code>defaultValue</code>, <code>onChange</code>: controlled or uncontrolled file lists.</li>
        <li><code>progress</code>: a percent, or a map keyed by file name. Omit it until real progress exists.</li>
        <li><code>status</code>, <code>statusMessage</code>, <code>onRetry</code>: per-file state supplied by the consumer.</li>
        <li><code>variant="field" | "dropzone"</code>: native field or a dashed drop area over the same input.</li>
        <li><code>error</code>, <code>disabled</code>: consumer-owned failure copy and availability.</li>
      </ul>

      <h2>Behavior and states</h2>
      <p>
        Chosen files appear as rows with their name and size. Image files get a thumbnail from the
        selected file; other files get a document tile. Each row has a named remove button, and an
        error row can carry a Retry action when the consumer supplies one. Invalid files are reported
        in words and are not added. The dropzone accepts dropped files over the same native input,
        and the Browse button opens the OS picker. Progress and status render only when the consumer
        supplies them; the component never simulates an upload.
      </p>

      <h2>Accessibility</h2>
      <p>
        The control is a real <code>input type="file"</code> with a label, so browsers announce it
        correctly. Description and error text are linked through <code>Field</code>. The icon-only
        remove button is named for the file it removes. Keep the failure reason in text; color is not
        the only signal.
      </p>

      <h2>Responsive</h2>
      <p>
        Rows stack on narrow panels and the file name truncates instead of pushing the remove button
        off-screen. Keep the size on its own line when the name is long.
      </p>

      <h2>Related</h2>
      <p>
        <a href="/docs/components/field">Text Field</a> owns label and error wiring,{" "}
        <a href="/docs/components/progress">Progress</a> renders determinate upload state,{" "}
        <a href="/docs/components/alert">Alert</a> covers page-level feedback, and{" "}
        <a href="/docs/foundations/states">States &amp; Feedback</a> defines the vocabulary.
      </p>
    </ComponentArticle>
  );
}
