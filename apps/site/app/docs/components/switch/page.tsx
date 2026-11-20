import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { SwitchDemo } from "./demo";

export const metadata: Metadata = {
  title: "Switch",
};

export default function SwitchPage() {
  return (
    <DocsArticle
      kicker="Components"
      title="Switch"
      lede="Boolean preferences that take effect immediately. The thumb settles on a spring and can be dragged past its midpoint to commit or abandon."
    >
      <div className="not-typeset my-5 max-w-md">
        <SwitchDemo />
      </div>

      <h2>Install</h2>
      <div className="not-typeset my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/switch" />
      </div>

      <h2>Props</h2>
      <ul>
        <li><code>checked</code> + <code>onToggle()</code>; controlled, the caller flips state.</li>
        <li><code>label</code>; required string, rendered beside the switch and announced with it.</li>
        <li><code>disabled</code>, <code>thumbTransition</code>, <code>size="default" | "compact"</code>.</li>
      </ul>

      <h2>Use and avoid</h2>
      <ul>
        <li>Use for settings and consent rows whose effect is immediate.</li>
        <li>Avoid for a tick in a form before submission; use <code>Checkbox</code>.</li>
        <li>Never change the label when the state changes; the label names the setting, not the action.</li>
      </ul>

      <h2>Related</h2>
      <p>
        The on state uses the active <a href="/docs/foundations/colors">accent token</a>, so it follows the
        site-wide accent preference without a component change.
      </p>
    </DocsArticle>
  );
}
