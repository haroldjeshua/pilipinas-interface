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
      lede="Boolean consent and preference toggles: spring overshoot into place, drag the thumb to commit or abandon, hover states. No dependency beyond base-ui."
    >
      <div className="not-prose my-5 max-w-md">
        <SwitchDemo />
      </div>

      <h2>Install</h2>
      <div className="not-prose my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/switch" />
      </div>

      <h2>Props</h2>
      <ul>
        <li><code>checked</code> + <code>onToggle()</code> — controlled; the caller flips state.</li>
        <li><code>label</code> — required string; rendered next to the switch and announced with it.</li>
        <li><code>disabled</code>, <code>thumbTransition</code>, <code>size</code> — see TSDoc.</li>
      </ul>

      <h2>Why this is here</h2>
      <p>
        Enrollment toggles, consent rows, accessibility-statement acknowledgements — each one is a
        single boolean whose state the user can see at a glance. Checkbox asks for a tick in a
        form; switch announces a preference that takes effect immediately.
      </p>
    </DocsArticle>
  );
}
