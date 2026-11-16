import type { Metadata } from "next";
import { InstallCommand } from "@/components/copy-button";

export const metadata: Metadata = {
  title: "Get Started",
};

export default function GetStartedPage() {
  return (
    <article className="typeset max-w-2xl">
      <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-neutral-500">Foundation</p>
      <h1>Get Started</h1>
      <p>
        Pilipinas Interface ships components through the shadcn registry model: you install source
        into your project, not a package dependency. You own the files.
      </p>

      <h2>Install your first component</h2>
      <p>Button ships as an installable unit:</p>
      <div className="not-prose my-4">
        <InstallCommand command="npx shadcn@latest add https://www.fluidfunctionalism.com/r/button.json" />
      </div>

      <h2>Requirements</h2>
      <ul>
        <li>React 19 and Next.js 16</li>
        <li>Tailwind CSS v4</li>
        <li>The <code>@/</code> import alias</li>
        <li>Inter loaded as a variable font with the <code>opsz</code> axis</li>
      </ul>

      <h2>What you get</h2>
      <p>
        Each component installs its own source: button.tsx, the supporting lib files, springs, and
        surfaces are resolved automatically. Compose with props and className — don&apos;t edit the
        installed files in place.
      </p>
    </article>
  );
}
