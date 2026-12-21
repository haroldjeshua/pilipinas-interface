import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { CodeBlock } from "@/components/ui/code-block";
import { HowItWorks } from "./how-it-works";

export const metadata: Metadata = {
  title: "Get Started",
};

export default function GetStartedPage() {
  return (
    <DocsArticle
      kicker="Foundation"
      title="Get Started"
      lede="Install the registry, add one component, and own the source."
    >
      <h2 id="what-it-is">What this is</h2>
      <p>
        Pilipinas Interface ships source, not a package. The shadcn CLI copies each component and
        its shared runtime into your project under <code>@/</code>, where you can read and change
        them. Components build on Base UI primitives and one slot-based icon set.
      </p>

      <h2 id="components-patterns">Components and patterns</h2>
      <p>
        Components own behaviour: one reusable block, its variants, states and accessibility
        contract. Patterns own problems: they compose components (and foundations) into a
        solution for a recurring interface situation, and they carry the parts a component
        cannot — the decision rationale, the failure modes, and the output contract your data
        must satisfy. If you are reaching for a component to solve a situation ("a PSGC
        address", "a resumable application"), start from the pattern; if you already know the
        block you need, install the component. A pattern never reinvents a component, and a
        system never reinvents either — systems express the same blocks and patterns in one
        institution&apos;s voice (see the OP PH inheritance table in the repo docs).
      </p>

      <h2 id="how-it-works">How it works</h2>
      <p>
        Four layers, in the order you meet them. Most screens need the first two. Patterns and
        Systems come in when the work gets specific to a place.
      </p>
      <HowItWorks />

      <h2 id="register">Register the registry</h2>
      <div className="not-typeset my-4">
        <InstallCommand command="npx shadcn@latest registry add @pilipinas https://pilipinas.harv.computer/r/{name}.json" />
      </div>
      <p>
        Once per repository, in a project already initialized with shadcn (
        <code>components.json</code> present). The <code>{"{name}"}</code> is a literal
        template — paste verbatim; the CLI expands it to each item on{" "}
        <code>add</code>. You can pin the production URL or a local registry while iterating.
      </p>

      <h2 id="install">Install a component</h2>
      <div className="not-typeset my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/button" />
      </div>
      <div className="not-typeset my-5">
        <CodeBlock
          language="tsx"
          code={`import { Button } from "@/components/ui/button";

export function SubmitApplication() {
  return <Button variant="primary">Submit application</Button>;
}`}
        />
      </div>

      <h2 id="what-you-get">What you get</h2>
      <ul>
        <li>Editable source at <code>components/ui/button.tsx</code>.</li>
        <li>Shared runtime in <code>lib/</code> and <code>hooks/</code> from <code>@pilipinas/core</code>.</li>
        <li>Button spinner keyframes added to <code>globals.css</code>; your token scale is left alone.</li>
        <li>Dependencies declared per item, so the copy compiles in a fresh project.</li>
      </ul>

      <h2 id="requirements">Requirements</h2>
      <ul>
        <li>React 19, Next.js 16 and Tailwind CSS v4.</li>
        <li>The <code>@/</code> path alias.</li>
        <li>Inter, Geist Serif and Geist Mono served as web fonts; see{" "}
          <a href="/docs/foundations/typography">Typography</a>.</li>
      </ul>

      <h2 id="next">Next</h2>
      <p>
        Add <code>@pilipinas/field</code> and <code>@pilipinas/input</code> when you build a form.
        The <a href="/docs/registry">registry</a> lists every item and its constraints. When the
        work gets specific to a Philippine context, start from{" "}
        <a href="/patterns">Patterns</a>. When it needs a sector voice, look at{" "}
        <a href="/systems">Systems</a>.
      </p>
    </DocsArticle>
  );
}
