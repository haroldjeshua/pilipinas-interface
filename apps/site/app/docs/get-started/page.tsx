import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { CodeBlock } from "@/components/ui/code-block";

export const metadata: Metadata = {
  title: "Get Started",
};

export default function GetStartedPage() {
  return (
    <DocsArticle
      kicker="Foundation"
      title="Get Started"
      lede="From zero to your first Pilipinas Interface component on your app, in the next two minutes."
    >
      <h2>What Pilipinas Interface is</h2>
      <p>
        An open-source design system for Filipino builders. What it ships is source, not a package:
        components, patterns and tokens copied into your project by the shadcn CLI, where they
        become yours to read, fork, and change. If you have used shadcn/ui, this will feel familiar.
      </p>

      <h2>Where this comes from</h2>
      <p>
        Fluid Functionalism underneath, HugeIcons everywhere, a PSGC-aware address input on top.
        Every component is written by contributors and reviewed in this repo before it is published
        to the registry. No vendor lock-in, no second opinion about button press behavior, no
        mystery migration when the maintainer moves on.
      </p>

      <h2>Register the registry</h2>
      <div className="not-prose my-4">
        <InstallCommand command="npx shadcn@latest registry add @pilipinas https://pilipinas-interface.vercel.app/r/{name}.json" />
      </div>
      <p>
        That adds the <code>@pilipinas</code> namespace to your <code>components.json</code>.{" "}
        You only need to do it once per repo, and you can pin it to the production URL or to a
        local dev instance while iterating.
      </p>

      <h2>Install your first component</h2>
      <div className="not-prose my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/button" />
      </div>

      <p>Use it in any component:</p>
      <div className="not-prose my-5">
        <CodeBlock
          language="tsx"
          code={`import { Button } from "@/components/ui/button";

export function SubmitApplication() {
  return (
    <Button variant="primary" onClick={() => alert("Submitted")}>
      Submit application
    </Button>
  );
}`}
        />
      </div>

      <h2>What you get</h2>
      <ul>
        <li>Your own source for <code>components/ui/button.tsx</code>, editable the same day you install it.</li>
        <li>
          The shared runtime in <code>lib/</code> and <code>hooks/</code>, delivered by the{" "}
          <code>@pilipinas/core</code> item. No third-party registry is fetched at install time.
        </li>
        <li>
          <code>globals.css</code> gains only Button&apos;s spinner keyframes; nothing overwrites
          your existing token scale.
        </li>
        <li>
          <code>npx shadcn@latest doctor</code> should come back clean after install.
        </li>
      </ul>

      <h2>Requirements</h2>
      <ul>
        <li>React 19 and Next.js 16.</li>
        <li>Tailwind CSS v4.</li>
        <li>The <code>@/</code> path alias (shadcn default).</li>
        <li>Inter variable font with its <code>opsz</code> axis.</li>
      </ul>

      <h2>Ready to go deeper</h2>
      <div className="not-prose my-5 flex flex-col gap-2">
        <InstallCommand command="npx shadcn@latest add @pilipinas/button @pilipinas/input @pilipinas/field" />
      </div>
      <p>
        That is the whole sequence. When you hit a component you wish existed, open an issue; if the
        admission rule fits, it ships. When you hit something our docs got wrong or undersold, say so
        in the same place. This project exists because Filipino services deserve a foundation that
        doesn&apos;t need apologizing for.
      </p>
    </DocsArticle>
  );
}
