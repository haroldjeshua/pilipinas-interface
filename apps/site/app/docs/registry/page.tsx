import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";

export const metadata: Metadata = {
  title: "Registry",
};

export default function RegistryPage() {
  return (
    <DocsArticle kicker="Resources" title="Registry" lede="The Pilipinas Interface registry is a shadcn-compatible registry, served over HTTP.">
      <p>
        Every item below is a standard <code>registry:item</code> JSON document. Install one with the
        shadcn CLI and it drops source into your project at the given path.
      </p>

      <h2>Register the namespace</h2>
      <p>Point your project at the Pilipinas Interface registry:</p>
      <div className="not-prose my-4">
        <InstallCommand command="npx shadcn@latest registry add @pilipinas https://pilipinas-interface.vercel.app/r/{name}.json" />
      </div>

      <h2>Install components</h2>
      <div className="not-prose my-4 flex flex-col gap-2">
        <InstallCommand command="npx shadcn@latest add @pilipinas/button" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/field" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/input" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/textarea" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/combobox" />
      </div>

      <h2>What the install does</h2>
      <ul>
        <li>Writes <code>components/ui/{`{button,input,textarea,field,combobox}`}.tsx</code> into your project</li>
        <li>Writes the shared Fluid runtime to <code>lib/</code> and <code>hooks/</code></li>
        <li>Registers the Tailwind <code>@theme</code> blocks from Fluid in your <code>globals.css</code></li>
        <li>Targets <code>@/</code> alias via your <code>components.json</code></li>
      </ul>

      <h2>Why a registry, not packages</h2>
      <p>
        Foundations, tokens, and components are copied into your project on install. You own the
        source, you pick when to rebase to upstream Fluid <em>or</em> to Pilipinas Interface before
        the next release ships — the same way you rebase shadcn primitives.
      </p>
      <p className="text-[12px] text-neutral-500">
        Registry items are generated from the source under
        <code>apps/site/components</code> and <code>apps/site/lib</code> by{" "}
        <code>apps/site/scripts/build-registry.mjs</code>. Nothing is hand-edited after generation.
      </p>
    </DocsArticle>
  );
}
