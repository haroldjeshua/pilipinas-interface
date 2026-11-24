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
      <div className="not-typeset my-4">
        <InstallCommand command="npx shadcn@latest registry add @pilipinas https://pilipinas-interface.vercel.app/r/{name}.json" />
      </div>

      <h2>Install components</h2>
      <div className="not-typeset my-4 flex flex-col gap-2">
        <InstallCommand command="npx shadcn@latest add @pilipinas/accordion" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/alert" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/avatar" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/badge" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/banner" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/button" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/input" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/textarea" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/field" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/combobox" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/breadcrumb" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/card" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/checkbox" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/radio-group" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/switch" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/table" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/scroll-area" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/tooltip" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/tabs" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/dialog" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/popover" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/select" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/progress" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/skeleton" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/code-block" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/government-id-input" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/location-selector" />
      </div>

      <h2>Expressions</h2>
      <p>
        Opt-in layers for civic and sector-style audiences. The default skin stays unchanged;
        expressions add civic semantics through <code>:root</code> and <code>.dark</code> blocks
        without touching surfaces, typography or motion.
      </p>
      <div className="not-typeset my-4 flex flex-col gap-2">
        <InstallCommand command="npx shadcn@latest add @pilipinas/ph-gov-theme" />
      </div>

      <h2>The core item</h2>
      <p>
        Every component pulls in <code>@pilipinas/core</code> automatically: the shared lib and
        hooks (<code>utils</code>, <code>springs</code>, shape and size contexts, the HugeIcons
        <code>icon-context</code>, <code>fluid-provider</code>, <code>popup</code>, elevation,
        surface classes, the type scale). Nothing reaches out to a third-party registry, so what
        you install is exactly what ships in this repo.
      </p>

      <h2>What the install does</h2>
      <ul>
        <li>
          Writes <code>components/ui/{`{accordion,alert,avatar,badge,banner,breadcrumb,button,card,checkbox,code-block,combobox,dialog,field,government-id-input,input,location-selector,popover,progress,radio-group,scroll-area,select,skeleton,switch,table,tabs,textarea,tooltip}`}.tsx</code> into your project
        </li>
        <li>During install, also writes the shared runtime to <code>lib/</code> and <code>hooks/</code></li>
        <li>Adds Button&apos;s spinner keyframes to your <code>globals.css</code> (as <code>@theme inline</code>)</li>
        <li>Cross-component imports resolve inside your project after the first install; no registry round-trip on subsequent components</li>
        <li>Targets the <code>@/</code> alias from your <code>components.json</code></li>
      </ul>

      <h2>Why a registry, not packages</h2>
      <p>
        Foundations, tokens, and components are copied into your project on install. You own the
        source, you pick when to rebase to upstream Fluid <em>or</em> to Pilipinas Interface before
        the next release ships; the same way you rebase shadcn primitives.
      </p>
      <p className="text-[12px] text-neutral-500">
        Registry items are generated from the source under
        <code>apps/site/components</code> and <code>apps/site/lib</code> by{" "}
        <code>apps/site/scripts/build-registry.mjs</code>. Nothing is hand-edited after generation.
      </p>
    </DocsArticle>
  );
}
