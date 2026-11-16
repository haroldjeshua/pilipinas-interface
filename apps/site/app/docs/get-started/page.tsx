import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";

export const metadata: Metadata = {
  title: "Get Started",
};

export default function GetStartedPage() {
  return (
    <DocsArticle
      kicker="Foundation"
      title="Get Started"
      lede="Foundations, components, and patterns from the Pilipinas Interface registry — installed with the shadcn CLI, owned by your project."
    >
      <h2>Register the registry</h2>
      <div className="not-prose my-4">
        <InstallCommand command="npx shadcn@latest registry add @pilipinas https://pilipinas-interface.vercel.app/r/{name}.json" />
      </div>

      <h2>Install your first component</h2>
      <div className="not-prose my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/button" />
      </div>

      <h2>What you get</h2>
      <ul>
        <li>Source files under <code>components/ui/button.tsx</code>, owned by your repo</li>
        <li>The shared runtime in <code>lib/</code> and <code>hooks/</code>, via the <code>@pilipinas/core</code> item — no third-party registry fetch</li>
        <li>Only the CSS the component needs: Button injects its spinner keyframes into <code>globals.css</code></li>
        <li>An <code>npx shadcn@latest doctor</code> that comes back clean</li>
      </ul>

      <h2>Requirements</h2>
      <ul>
        <li>React 19 and Next.js 16</li>
        <li>Tailwind CSS v4</li>
        <li>The <code>@/</code> import alias</li>
        <li>Inter variable font with the <code>opsz</code> axis (a window is already installed for you in the demo app)</li>
      </ul>

      <h2>Then what</h2>
      <p>
        Browse the components directory or read <a href="/docs/registry">registry</a> for install details.
      </p>
    </DocsArticle>
  );
}
