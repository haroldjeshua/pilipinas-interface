import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { REGISTRY_ITEMS } from "@/lib/project-stats";

export const metadata: Metadata = {
  title: "Registry",
};

const REGISTER =
  "npx shadcn@latest registry add @pilipinas https://pilipinas.harv.computer/r/{name}.json";

/** Grouped from the generated index, so this page cannot list an item that stopped shipping. */
const GROUPS = [
  { type: "registry:ui", title: "Components and patterns", note: "Copy-in source, one install each. Cross-registry dependencies resolve automatically." },
  { type: "registry:theme", title: "Expressions", note: "Opt-in layers for civic and sector contexts. The default skin stays unchanged." },
  { type: "registry:lib", title: "Shared runtime", note: "Installed automatically when an item needs it. Not useful on its own." },
] as const;

export default function RegistryPage() {
  return (
    <DocsArticle
      kicker="Resources"
      title="Registry"
      lede="The Pilipinas Interface registry is a shadcn-compatible registry, served over HTTP."
    >
      <p>
        Every item is a standard <code>registry:item</code> JSON document at{" "}
        <code>/r/&lt;name&gt;.json</code>. The shadcn CLI reads it and writes source into your
        project at the declared paths. For requirements and starting points, read{" "}
        <Link href="/docs/foundations/installation">Installation</Link> first.
      </p>

      <h2 id="register">Register the namespace</h2>
      <p>
        Once per repository, in a project already initialized with shadcn (a{" "}
        <code>components.json</code> exists). <code>{"{name}"}</code> is a literal template: paste
        the command verbatim and the CLI expands it per item afterwards.
      </p>
      <div className="not-typeset my-4">
        <InstallCommand command={REGISTER} />
      </div>

      {GROUPS.map((group) => {
        const items = REGISTRY_ITEMS.filter((item) => item.type === group.type);
        if (items.length === 0) return null;
        return (
          <section key={group.type}>
            <h2 id={group.type.replace(":", "-")}>{group.title}</h2>
            <p>{group.note}</p>
            <div className="not-typeset my-4 flex flex-col gap-2">
              {items.map((item) => (
                <InstallCommand key={item.name} command={`npx shadcn@latest add @pilipinas/${item.name}`} />
              ))}
            </div>
          </section>
        );
      })}

      <h2 id="what-the-install-does">What the install does</h2>
      <ul>
        <li>Writes <code>components/ui/&lt;item&gt;.tsx</code> for each item into your project.</li>
        <li>Writes the shared runtime to <code>lib/</code> and <code>hooks/</code> when the item needs it.</li>
        <li>Adds any keyframes the item uses to your stylesheet. Your token scale is left alone.</li>
        <li>Cross-component imports resolve inside your project after the first install. No registry round-trip for the next component.</li>
        <li>Targets the <code>@/</code> alias from your <code>components.json</code>.</li>
      </ul>
      <p>
        After every <code>add</code>, verify: <code>npx tsc --noEmit &amp;&amp; npx next build</code>.
        A component is done when a clean project installs, type-checks, and builds it. Every item
        here is smoke-installed into a fresh project in CI before it ships.
      </p>

      <h2 id="why-a-registry">Why a registry, not packages</h2>
      <p>
        Foundations, tokens, and components are copied into your project on install. You own the
        source and decide when to take upstream changes, the same way you manage shadcn
        primitives. A package would hide that code behind a version number; a registry puts it in
        your repository where you can read and change it. The upstream attribution and licenses
        live in <code>ATTRIBUTION.md</code>.
      </p>
    </DocsArticle>
  );
}
