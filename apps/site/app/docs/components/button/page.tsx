import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { InstallCommand } from "@/components/copy-button";

export const metadata: Metadata = {
  title: "Button",
};

export default function ButtonPage() {
  return (
    <article className="typeset max-w-2xl">
      <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-neutral-500">Components</p>
      <h1>Button</h1>
      <p>
        A press requires instant, quiet acknowledgment. Pilipinas Interface buttons compress by 1px,
        never shift layout, and only read as active when a popup is being held open.
      </p>

      <div className="not-prose my-5 flex flex-wrap items-center gap-3">
        <Button variant="primary">Save changes</Button>
        <Button variant="secondary">Cancel</Button>
        <Button variant="tertiary">Tertiary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Delete</Button>
      </div>

      <h2>Install</h2>
      <div className="not-prose my-4">
        <InstallCommand command="npx shadcn@latest add https://www.fluidfunctionalism.com/r/button.json" />
      </div>

      <h2>Variants</h2>
      <div className="not-prose my-4 overflow-x-auto rounded-lg border border-neutral-200 dark:border-neutral-800">
        <table className="w-full text-[12px]">
          <thead>
            <tr className="text-left text-neutral-500">
              <th className="px-3 py-2 font-medium">Variant</th>
              <th className="px-3 py-2 font-medium">Purpose</th>
            </tr>
          </thead>
          <tbody className="align-top">
            <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="px-3 py-2 font-mono">primary</td><td className="px-3 py-2">The one affirmative action.</td></tr>
            <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="px-3 py-2 font-mono">secondary</td><td className="px-3 py-2">Everything else that still matters.</td></tr>
            <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="px-3 py-2 font-mono">tertiary</td><td className="px-3 py-2">Bordered, almost no fill.</td></tr>
            <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="px-3 py-2 font-mono">ghost</td><td className="px-3 py-2">Toolbars and row actions.</td></tr>
            <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="px-3 py-2 font-mono">destructive</td><td className="px-3 py-2">Irreversible actions.</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Sizes</h2>
      <p>
        Two steps: <code>default</code> (36px) and <code>compact</code> (28px) for dense panels and
        toolbars. <code>icon</code> and <code>icon-compact</code> are square.
      </p>
    </article>
  );
}
