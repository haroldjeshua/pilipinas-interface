import type { Metadata } from "next";
import { ComponentArticle } from "@/components/component-article";
import { AlertDemo } from "./demo";

export const metadata: Metadata = { title: "Alert" };

export default function AlertPage() {
  return (
    <ComponentArticle
      slug="alert"
      title="Alert"
      lede="An inline callout for information, warnings, success and errors. It stays in the page and supports composition."
    >
      <AlertDemo />

      <h2>Variants</h2>
      <p>
        <code>default</code>, <code>warning</code>, <code>destructive</code> and <code>success</code>.
        Warning and destructive render with <code>role="alert"</code>; default and success use{" "}
        <code>role="status"</code>. Pass <code>role</code> to override when the context needs it.
        Icon tint follows the variant unless overridden on <code>AlertIcon</code>.
      </p>

      <h2>Composition</h2>
      <p>
        <code>AlertIcon</code> is optional. Wrap the title and description in{" "}
        <code>AlertContent</code> so they stack. Every part is optional; a single sentence works on
        its own.
      </p>

      <h2>Props</h2>
      <ul>
        <li><code>Alert</code>: <code>variant</code>, <code>role</code>, standard div attributes.</li>
        <li><code>AlertIcon</code>: <code>icon</code>, <code>variant</code>.</li>
        <li><code>AlertContent</code>, <code>AlertTitle</code>, <code>AlertDescription</code> take standard element attributes.</li>
      </ul>

      <h2>Behavior and states</h2>
      <p>
        An alert stays in the flow and does not dismiss itself. Warning and destructive variants
        announce as <code>role="alert"</code>; default and success announce as{" "}
        <code>role="status"</code>. The tone is reinforced by the icon and border, never carried by
        color alone. A message that must be acknowledged or persist across a page belongs in a{" "}
        <a href="/docs/components/banner">Banner</a> or a dialog, not here.
      </p>

      <h2>Responsive</h2>
      <p>
        The callout fills its container and the content stacks on narrow panels. Keep the title to
        one short sentence and let the description wrap; do not replace it with a truncated line or a
        tooltip on small screens.
      </p>

      <h2>Alert vs Banner</h2>
      <p>
        Alert is a small, non-dismissible callout inside a region.{" "}
        <a href="/docs/components/banner">Banner</a> is a page-level advisory with contrast options,
        actions and dismissal. Use one that matches the scope, not both for the same message.
      </p>

      <h2>Accessibility</h2>
      <p>
        The role determines how a screen reader announces the message. Keep the title short and the
        description specific. Color reinforces the tone but never replaces the words. Do not put a
        destructive action here without a confirmation elsewhere.
      </p>

      <h2>Related</h2>
      <p>
        Status colors come from <a href="/docs/foundations/colors">Colors</a>. The state vocabulary is
        in <a href="/docs/foundations/states">States &amp; Feedback</a>.
      </p>
    </ComponentArticle>
  );
}
