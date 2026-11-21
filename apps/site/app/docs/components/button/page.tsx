import type { Metadata } from "next";
import { ComponentArticle } from "@/components/component-article";
import { ButtonDemo } from "./demo";

export const metadata: Metadata = { title: "Button" };

export default function ButtonPage() {
  return (
    <ComponentArticle
      slug="button"
      title="Button"
      lede="One clear action per region. Modifiers cover containment, outline, soft fill, flat, link and alert; utilities cover icons, sizes, shape and state."
    >
      <ButtonDemo />

      <h2>Variants</h2>
      <div className="not-typeset my-4 scroll-fade-x overflow-x-auto rounded-lg border border-neutral-200 dark:border-neutral-800">
        <table className="w-full text-[12px]">
          <thead>
            <tr className="text-left text-neutral-500">
              <th className="px-3 py-2 font-medium">Variant</th>
              <th className="px-3 py-2 font-medium">Use</th>
            </tr>
          </thead>
          <tbody className="align-top">
            <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="px-3 py-2 font-mono">primary</td><td className="px-3 py-2">Contained. The one affirmative action in a region.</td></tr>
            <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="px-3 py-2 font-mono">outline</td><td className="px-3 py-2">Bordered, almost no fill. Secondary actions on any surface.</td></tr>
            <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="px-3 py-2 font-mono">secondary</td><td className="px-3 py-2">Soft fill for actions that matter but do not lead.</td></tr>
            <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="px-3 py-2 font-mono">tertiary</td><td className="px-3 py-2">Alias kept for existing code. Use <code>outline</code> in new code.</td></tr>
            <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="px-3 py-2 font-mono">ghost</td><td className="px-3 py-2">Flat. Toolbars and row actions.</td></tr>
            <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="px-3 py-2 font-mono">link</td><td className="px-3 py-2">Underlined text for navigation inside a sentence.</td></tr>
            <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="px-3 py-2 font-mono">destructive</td><td className="px-3 py-2">Alert. Irreversible actions; pair with a confirmation.</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Sizes and shape</h2>
      <p>
        <code>default</code> is 36px, <code>compact</code> 28px. <code>icon</code> and{" "}
        <code>icon-compact</code> are square. Legacy <code>sm</code>/<code>md</code>/<code>lg</code>{" "}
        aliases still resolve. Corner style comes from the shape preference, so buttons follow the
        same sharp, rounded or pill hierarchy as every other control.
      </p>

      <h2>States</h2>
      <p>
        A press compresses the surface by 1px without shifting layout. <code>loading</code> shows the
        spinner and blocks repeat activation. <code>active</code> holds the pressed look only while a
        popup is open. Disabled buttons explain why in nearby text rather than relying on the dimmed
        fill. See <a href="/docs/foundations/states">States &amp; Feedback</a>.
      </p>

      <h2>Props</h2>
      <ul>
        <li><code>variant</code>; one of the seven styles above.</li>
        <li><code>size</code>; default, compact, icon or icon-compact.</li>
        <li><code>loading</code>; blocks interaction while work is in flight.</li>
        <li><code>leadingIcon</code> / <code>trailingIcon</code>; icon components from the slot map.</li>
        <li><code>asChild</code> / <code>render</code>; render the styling on a link or another element.</li>
        <li><code>active</code>; forces the pressed look for an open popup. Not for selected state.</li>
      </ul>

      <h2>Accessibility</h2>
      <p>
        Native <code>&lt;button&gt;</code> semantics are preserved, so Enter and Space activate it.
        Keep labels specific, for example <em>Submit application</em> rather than <em>OK</em>. An
        icon-only button needs an <code>aria-label</code>. Keep a 24px minimum target on dense
        surfaces and prefer the default step on touch layouts.
      </p>

      <h2>Related</h2>
      <p>
        Fills and text colors come from the <a href="/docs/foundations/colors">Colors</a> interaction
        tokens; labels use the <a href="/docs/foundations/typography">Typography</a> body role.
      </p>
    </ComponentArticle>
  );
}
