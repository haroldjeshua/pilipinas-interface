import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { CodeBlock } from "@/components/ui/code-block";
import { StartingPoints } from "./starting-points";

export const metadata: Metadata = { title: "Installation" };

const REGISTER =
  "npx shadcn@latest registry add @pilipinas https://pilipinas.harv.computer/r/{name}.json";

function Steps({ items }: { items: React.ReactNode[] }) {
  return (
    <ol className="flex flex-col gap-5">
      {items.map((item, index) => (
        <li key={index} className="grid gap-2 sm:grid-cols-[40px_1fr] sm:gap-4">
          <span aria-hidden="true" className="font-mono text-[12px] tabular-nums text-neutral-400 dark:text-neutral-500">
            0{index + 1}
          </span>
          <div className="min-w-0 [&>*:first-child]:mt-0">{item}</div>
        </li>
      ))}
    </ol>
  );
}

export default function InstallationPage() {
  return (
    <DocsArticle
      kicker="Foundation"
      title="Installation"
      lede="Three ways in, depending on what you already have. All three end at the same place: source in your project, verified by a clean build."
    >
      <h2 id="requirements">Requirements, whichever path you take</h2>
      <ul>
        <li>React 19, Next.js 16, and Tailwind CSS v4. The registry items are built and smoke-tested against that stack.</li>
        <li>The <code>@/</code> path alias, configured in your project.</li>
        <li>A <code>components.json</code> file, which the setup steps below create or assume.</li>
      </ul>
      <p>
        Pilipinas Interface ships source, not a package. The CLI copies each component and its
        shared runtime into your project under <code>@/</code>. You own the files after that. There
        is no Pilipinas Interface dependency to install, pin, or audit on upgrade days.
      </p>

      <h2 id="starting-points">Choose your starting point</h2>
      <StartingPoints
        existing={
          <>
            <Steps
              items={[
                <>
                  <p>
                    <strong>Register the namespace once.</strong> The <code>{"{name}"}</code> in the
                    URL is a literal template. Paste it verbatim and the CLI expands it to each item
                    you add afterwards.
                  </p>
                  <div className="mt-3">
                    <InstallCommand command={REGISTER} />
                  </div>
                </>,
                <>
                  <p>
                    <strong>Add one component.</strong> Start with the block your screen actually
                    needs.
                  </p>
                  <div className="mt-3">
                    <InstallCommand command="npx shadcn@latest add @pilipinas/button" />
                  </div>
                </>,
                <>
                  <p>
                    <strong>Verify the install.</strong> Type-check and build the whole project, not
                    just the new file. A component is done when a clean project installs,
                    type-checks, and builds it.
                  </p>
                  <div className="mt-3">
                    <InstallCommand command="npx tsc --noEmit && npx next build" />
                  </div>
                </>,
                <>
                  <p>
                    <strong>Use it.</strong> Import from the path the CLI wrote and read the file you
                    now own before styling around it.
                  </p>
                  <div className="mt-3">
                    <CodeBlock
                      language="tsx"
                      code={`import { Button } from "@/components/ui/button";

export function SubmitApplication() {
  return <Button variant="primary">Submit application</Button>;
}`}
                    />
                  </div>
                </>,
              ]}
            />
          </>
        }
        fresh={
          <>
            <Steps
              items={[
                <>
                  <p>
                    <strong>Scaffold the app.</strong> Create a Next.js project with TypeScript and
                    Tailwind CSS turned on, then enter its directory.
                  </p>
                  <div className="mt-3">
                    <InstallCommand command="npx create-next-app@latest my-app --typescript --tailwind --app --src-dir" />
                  </div>
                </>,
                <>
                  <p>
                    <strong>Initialize the component setup.</strong> This writes{" "}
                    <code>components.json</code>, the path alias, and the stylesheet entry the
                    registry expects. Accept the defaults unless your house style says otherwise.
                  </p>
                  <div className="mt-3">
                    <InstallCommand command="npx shadcn@latest init" />
                  </div>
                </>,
                <>
                  <p>
                    <strong>Register this registry, add one component, and verify.</strong> Same three
                    commands as the existing-project path. Registration is once per repository.
                  </p>
                  <div className="mt-3 flex flex-col gap-2">
                    <InstallCommand command={REGISTER} />
                    <InstallCommand command="npx shadcn@latest add @pilipinas/button" />
                    <InstallCommand command="npx tsc --noEmit && npx next build" />
                  </div>
                </>,
              ]}
            />
          </>
        }
        manual={
          <>
            <Steps
              items={[
                <>
                  <p>
                    <strong>Take the item JSON.</strong> Every registry item is a standard{" "}
                    <code>registry:item</code> document served from{" "}
                    <code>https://pilipinas.harv.computer/r/&lt;name&gt;.json</code>. The{" "}
                    <Link href="/docs/registry">registry page</Link> lists every item and its
                    declared dependencies.
                  </p>
                </>,
                <>
                  <p>
                    <strong>Copy the files it names.</strong> Components land under{" "}
                    <code>components/ui/</code>. Shared runtime lands in <code>lib/</code> and{" "}
                    <code>hooks/</code> via the <code>core</code> item. Install the dependencies the
                    JSON declares. Nothing here is fetched at runtime, so the copy must compile on
                    its own.
                  </p>
                </>,
                <>
                  <p>
                    <strong>Verify exactly as the CLI path does.</strong> If the clean build fails,
                    the copy is incomplete. Prefer the CLI path. Manual copying is for mirrors,
                    offline work, and reading ahead.
                  </p>
                  <div className="mt-3">
                    <InstallCommand command="npx tsc --noEmit && npx next build" />
                  </div>
                </>,
              ]}
            />
          </>
        }
      />

      <h2 id="what-you-get">What you get</h2>
      <ul>
        <li>Editable source at <code>components/ui/&lt;item&gt;.tsx</code>.</li>
        <li>Shared runtime in <code>lib/</code> and <code>hooks/</code>, installed automatically as <code>@pilipinas/core</code> when an item needs it.</li>
        <li>Keyframes and token additions written into your stylesheet. Your existing token scale is left alone.</li>
        <li>Dependencies declared per item, so the copy compiles in a fresh project with nothing fetched at runtime.</li>
      </ul>

      <h2 id="next">Next</h2>
      <p>
        Add <code>@pilipinas/field</code> and <code>@pilipinas/input</code> when you build a form.{" "}
        Patterns take over when the work gets specific to a Philippine context, starting with the{" "}
        <Link href="/patterns/ph-address-input">address cascade</Link>. The{" "}
        <Link href="/docs/introduction/how-it-works">layer walkthrough</Link> shows what each layer
        owns before you compose them.
      </p>
    </DocsArticle>
  );
}
