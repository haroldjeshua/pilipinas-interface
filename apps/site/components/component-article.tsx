import { Children, type ReactNode } from "react";
import { DocsArticle } from "@/components/docs-article";
import { CopyBlock, InstallCommand } from "@/components/copy-button";
import { CodeBlock } from "@/components/ui/code-block";
import { COMPONENT_DOCS } from "@/lib/component-catalog";
import { COMPONENT_GUIDANCE } from "@/lib/component-guidance";
import { COMPONENT_CONTRACTS } from "@/lib/component-contracts";

/** The first child of a component page is its live preview. Everything after
 *  it stays as the written documentation. Keeping this split here means each
 *  page only declares its slug and content. */
function Specimen({ label, children, code }: { label: string; children: ReactNode; code: string }) {
  return (
    <section className="not-typeset my-5 overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800" aria-label={label}>
      <header className="border-b border-neutral-200 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.14em] text-neutral-400 dark:border-neutral-800">
        {label}
      </header>
      <div className="flex min-h-44 items-center justify-center bg-[var(--surface-2)] p-6 bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-[length:16px_16px]">
        <div className="w-full [&>div]:!m-0">{children}</div>
      </div>
      <div className="border-t border-neutral-200 dark:border-neutral-800">
        <CodeBlock language="tsx" code={code} hideHeader />
      </div>
    </section>
  );
}

export function ComponentArticle({
  slug,
  title,
  lede,
  children,
}: {
  slug: string;
  title?: string;
  lede?: string;
  children: ReactNode;
}) {
  const entry = COMPONENT_DOCS[slug];
  const guidance = COMPONENT_GUIDANCE[slug];
  const contract = COMPONENT_CONTRACTS[slug];
  const [preview, ...rest] = Children.toArray(children);

  return (
    <DocsArticle
      kicker="Components"
      title={title ?? entry.title}
      lede={lede}
      aside={
        <>
          {entry.install ? (
            <div className="border-t border-neutral-200 pt-4 dark:border-neutral-800">
              <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-400 dark:text-neutral-500">
                Install
              </p>
              <div className="mt-2">
                <InstallCommand command={entry.install} />
              </div>
            </div>
          ) : null}
          <div className="border-t border-neutral-200 pt-4 dark:border-neutral-800">
            <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-400 dark:text-neutral-500">
              For your coding agent
            </p>
            <div className="mt-2">
              <CopyBlock text={entry.brief} label="Copy prompt" />
            </div>
          </div>
        </>
      }
    >
      <Specimen label="Preview" code={entry.code}>
        {preview}
      </Specimen>
      {guidance ? (
        <>
          <h2 id="usage">Usage</h2>
          <p>{guidance.usage}</p>
          <h2 id="do-and-dont">Do and don&apos;t</h2>
          <ul>
            <li><strong>Do.</strong> {guidance.do}</li>
            <li><strong>Don&apos;t.</strong> {guidance.dont}</li>
          </ul>
        </>
      ) : null}
      {contract ? (
        <>
          <h2 id="customization-boundary">Customization boundary</h2>
          <p>{contract.responsibility}</p>
          <h3 id="you-may-change">What you may change</h3>
          <ul>
            {contract.consumerMayOverride.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <h3 id="component-owns">What the component owns</h3>
          <ul>
            {contract.controlled.map((item) => <li key={item}>{item}</li>)}
          </ul>
          {contract.note ? <p>{contract.note}</p> : null}
        </>
      ) : null}
      {rest}
    </DocsArticle>
  );
}
