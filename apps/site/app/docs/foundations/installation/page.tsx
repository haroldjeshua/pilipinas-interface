import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { CodeBlock } from "@/components/ui/code-block";
import { StartingPoints } from "./starting-points";

export const metadata: Metadata = { title: "Installation" };

const REGISTER =
  "npx shadcn@latest registry add @pilipinas https://pilipinas.harv.computer/r/{name}.json";

const ADD = "npx shadcn@latest add @pilipinas/button";

const VERIFY = "npx tsc --noEmit && npx next build";

/** One numbered step: a real title line, then prose and commands at one rhythm. */
function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <li className="grid gap-x-4 gap-y-2 border-t border-neutral-200 py-6 first:border-t-0 first:pt-0 sm:grid-cols-[32px_1fr] dark:border-neutral-800">
      <span
        aria-hidden="true"
        className="pt-1 font-mono text-[11px] tabular-nums text-neutral-400 dark:text-neutral-500"
      >
        {String(n).padStart(2, "0")}
      </span>
      <div className="flex min-w-0 flex-col gap-3">
        <p className="m-0 text-[14px] font-semibold leading-6 text-neutral-900 dark:text-neutral-100">
          {title}
        </p>
        {children}
      </div>
    </li>
  );
}

function Steps({ children }: { children: ReactNode }) {
  return <ul className="m-0 flex list-none flex-col p-0">{children}</ul>;
}

export default function InstallationPage() {
  return (
    <DocsArticle
      kicker="Foundation"
      title="Installation"
      lede="Three ways in, depending on what you already have. All three end at the same place: source in your project, verified by a clean build."
    >
      <h2 id="requirements">Requirements</h2>
      <ul>
        <li>React 19, Next.js 16, and Tailwind CSS v4 (the stack every registry item is smoke-tested against).</li>
        <li>The <code>@/</code> path alias, and a <code>components.json</code> file (created by the setup steps below if you do not have one).</li>
      </ul>
      <p>
        Nothing installs as a package. The CLI copies each component and its shared runtime into
        your project, and you own the files afterwards.
      </p>

      <h2 id="starting-points">Choose your starting point</h2>
      <StartingPoints
        existing={
          <Steps>
            <Step n={1} title="Register the namespace, once per repository">
              <p>
                <code>{"{name}"}</code> is a literal template. Paste the command verbatim and the
                CLI expands it to each item you add afterwards.
              </p>
              <InstallCommand command={REGISTER} />
            </Step>
            <Step n={2} title="Add one component, plus the base layer">
              <p>
                Start with the block your screen actually needs. Add{" "}
                <code>@pilipinas/base-css</code> once per project: it merges the
                shared selection tint and focus outline into your stylesheet.
                Components assume it; without it you ship the browser defaults.
              </p>
              <InstallCommand command={ADD} />
              <InstallCommand command="npx shadcn@latest add @pilipinas/base-css" />
            </Step>
            <Step n={3} title="Verify the whole project">
              <p>
                Type-check and build, not just the new file. A component is done when a clean
                project installs, type-checks, and builds it.
              </p>
              <InstallCommand command={VERIFY} />
            </Step>
            <Step n={4} title="Use it and read it">
              <p>Import from the path the CLI wrote, and read the file you now own before styling around it.</p>
              <CodeBlock
                language="tsx"
                code={`import { Button } from "@/components/ui/button";

export function SubmitApplication() {
  return <Button variant="primary">Submit application</Button>;
}`}
              />
            </Step>
          </Steps>
        }
        fresh={
          <Steps>
            <Step n={1} title="Scaffold the app">
              <p>Create a Next.js project with TypeScript, Tailwind CSS, and the app router, then enter its directory.</p>
              <InstallCommand command="npx create-next-app@latest my-app --typescript --tailwind --app --src-dir" />
            </Step>
            <Step n={2} title="Initialize the component setup">
              <p>
                This writes <code>components.json</code>, the path alias, and the stylesheet entry
                the registry expects. Accept the defaults unless your house style says otherwise.
              </p>
              <InstallCommand command="npx shadcn@latest init" />
            </Step>
            <Step n={3} title="Register, add, verify">
              <p>Same three commands as the existing-project path. Registration is once per repository.</p>
              <div className="flex flex-col gap-2">
                <InstallCommand command={REGISTER} />
                <InstallCommand command={ADD} />
                <InstallCommand command={VERIFY} />
              </div>
            </Step>
          </Steps>
        }
        manual={
          <Steps>
            <Step n={1} title="Take the item JSON">
              <p>
                Every item is a standard <code>registry:item</code> document served from{" "}
                <code>https://pilipinas.harv.computer/r/&lt;name&gt;.json</code>. The{" "}
                <Link href="/docs/registry">registry page</Link> lists every item and its declared
                dependencies.
              </p>
            </Step>
            <Step n={2} title="Copy the files it names">
              <p>
                Components land under <code>components/ui/</code>. Shared runtime lands in{" "}
                <code>lib/</code> and <code>hooks/</code> through the <code>core</code> item.
                Install the dependencies the JSON declares. Nothing is fetched at runtime, so the
                copy has to compile on its own.
              </p>
            </Step>
            <Step n={3} title="Verify exactly as the CLI path does">
              <p>
                If the clean build fails, the copy is incomplete. Prefer the CLI path. Manual
                copying is for mirrors, offline work, and reading ahead.
              </p>
              <InstallCommand command={VERIFY} />
            </Step>
          </Steps>
        }
      />

      <h2 id="what-you-get">What you get</h2>
      <ul>
        <li>Editable source at <code>components/ui/&lt;item&gt;.tsx</code>.</li>
        <li>Shared runtime in <code>lib/</code> and <code>hooks/</code>, installed automatically as <code>@pilipinas/core</code> when an item needs it.</li>
        <li>Keyframes and token additions written into your stylesheet. Your existing token scale is left alone.</li>
        <li>The shared base layer (<code>@pilipinas/base-css</code>): selection tint and the global focus outline, merged into your stylesheet on install.</li>
        <li>Dependencies declared per item, so the copy compiles in a fresh project with nothing fetched at runtime.</li>
      </ul>

      <h2 id="next">Next</h2>
      <p>
        Add <code>@pilipinas/field</code> and <code>@pilipinas/input</code> when you build a form.
        Patterns take over when the work gets specific to a Philippine context, starting with the{" "}
        <Link href="/patterns/ph-address-input">address cascade</Link>. The{" "}
        <Link href="/docs/introduction/how-it-works">layer walkthrough</Link> shows what each layer
        owns before you compose them.
      </p>
    </DocsArticle>
  );
}
