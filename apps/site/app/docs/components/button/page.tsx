import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { Button } from "@/components/ui/button";
import { InstallCommand } from "@/components/copy-button";

export const metadata: Metadata = {
  title: "Button",
};

export default function ButtonPage() {
  return (
    <DocsArticle kicker="Components" title="Button" lede="A press gets one quiet acknowledgment: the surface compresses by 1px without shifting layout. The active state is reserved for a popup the button is holding open.">

      <div className="not-typeset my-5 flex flex-wrap items-center gap-3">
        <Button variant="primary">Save changes</Button>
        <Button variant="secondary">Cancel</Button>
        <Button variant="tertiary">Tertiary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Delete</Button>
      </div>

      <h2>Install</h2>
      <div className="not-typeset my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/button" />
      </div>

      <h2>Variants</h2>
      <div className="not-typeset my-4 scroll-fade-x overflow-x-auto rounded-lg border border-neutral-200 dark:border-neutral-800">
        <table className="w-full text-[12px]">
          <thead>
            <tr className="text-left text-neutral-500">
              <th className="px-3 py-2 font-medium">Variant</th>
              <th className="px-3 py-2 font-medium">Purpose</th>
            </tr>
          </thead>
          <tbody className="align-top">
            <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="px-3 py-2 font-mono">primary</td><td className="px-3 py-2">The one affirmative action in a region.</td></tr>
            <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="px-3 py-2 font-mono">secondary</td><td className="px-3 py-2">Other actions that still matter.</td></tr>
            <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="px-3 py-2 font-mono">tertiary</td><td className="px-3 py-2">Bordered, almost no fill.</td></tr>
            <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="px-3 py-2 font-mono">ghost</td><td className="px-3 py-2">Toolbars and row actions.</td></tr>
            <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="px-3 py-2 font-mono">destructive</td><td className="px-3 py-2">Irreversible actions; pair with a confirmation.</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Sizes</h2>
      <p>
        <code>default</code> (36px) and <code>compact</code> (28px); <code>icon</code> and{" "}
        <code>icon-compact</code> are square. Legacy <code>sm</code>/<code>md</code>/<code>lg</code>{" "}
        aliases still resolve. Omit <code>size</code> to follow the surrounding size context.
      </p>

      <h2>States</h2>
      <p>
        A press compresses the surface by 1px without moving surrounding layout. <code>loading</code>{" "}
        shows the spinner and blocks repeat activation; <code>active</code> holds the pressed look
        only while a popup is open. Disabled buttons explain why in nearby text rather than relying
        on the dimmed fill. See <a href="/docs/foundations/states">States &amp; Feedback</a> for the
        shared vocabulary.
      </p>

      <h2>Props</h2>
      <ul>
        <li><code>loading</code>; shows the spinner and blocks interaction while work is in flight.</li>
        <li><code>leadingIcon</code> / <code>trailingIcon</code>; icon components from the slot map, not raw SVG children.</li>
        <li><code>asChild</code> / <code>render</code>; render the styling on a link or another element.</li>
        <li><code>active</code>; forces the pressed look when a popup is open. Do not use it for selected state.</li>
      </ul>

      <h2>Accessibility</h2>
      <p>
        Native <code>&lt;button&gt;</code> semantics are preserved, so Enter and Space activate it.
        Keep the label specific (<em>Submit application</em>, not <em>OK</em>). An icon-only button
        needs an <code>aria-label</code>. Ensure a 24px minimum target on dense surfaces; prefer
        the default step on touch layouts.
      </p>

      <h2>Related</h2>
      <p>
        Fills and text colors come from the <a href="/docs/foundations/colors">Colors</a> interaction tokens;
        labels use the <a href="/docs/foundations/typography">Typography</a> body role.
      </p>
    </DocsArticle>
  );
}
