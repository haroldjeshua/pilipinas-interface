import { Children, type ReactNode } from "react";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { PageContextCopy } from "@/components/page-context-copy";
import { CodeBlock } from "@/components/ui/code-block";
import { COMPONENT_DOCS } from "@/lib/component-catalog";
import { COMPONENT_GUIDANCE } from "@/lib/component-guidance";
import { COMPONENT_CONTRACTS } from "@/lib/component-contracts";
import { componentContextPayload } from "@/lib/page-context";

/** The first child of a component page is its live preview. Everything after
 *  it stays as the written documentation. Keeping this split here means each
 *  page only declares its slug and content. */
function Specimen({ label, children, code }: { label: string; children: ReactNode; code: string }) {
  return (
    <section className="not-typeset my-5 overflow-hidden rounded-xl border border-border" aria-label={label}>
      <header className="border-b border-border px-4 py-2 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </header>
      <div className="flex min-h-44 items-center justify-center bg-[var(--surface-2)] p-6 bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-[length:16px_16px]">
        <div className="flex w-full flex-wrap items-center justify-center gap-2 [&>div]:!m-0">{children}</div>
      </div>
      <div className="border-t border-border">
        <CodeBlock language="tsx" code={code} hideHeader flushTop />
      </div>
    </section>
  );
}

/**
 * One grouped specimen canvas for a section of a component page: live
 * controls on the dotted ground, source behind a Show code disclosure. The
 * disclosure is a native details element, so it needs no client state and
 * stays keyboard-operable. Use one per section so a reader can skim the page
 * by interactable examples instead of reading prose about controls. One
 * component per canvas, centered: split variants into separate specimens
 * instead of grouping them in one container. A floating title reserves an
 * equal top and bottom padding band, so it cannot cover the sample.
 */
export function ComponentSpecimen({
  children,
  code,
  title,
}: {
  children: ReactNode;
  code: string;
  /** Inset label floating at the canvas's top-left, naming the variant on
   *  the specimen itself instead of a caption under it. */
  title?: string;
}) {
  return (
    <section className="not-typeset my-4 overflow-hidden rounded-xl border border-border bg-card">
      <div
        className={`relative flex flex-wrap items-center justify-center gap-2 ${
          title ? "px-5 py-16" : "p-5"
        } bg-[var(--surface-2)] bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-[length:16px_16px]`}
      >
        {title ? (
          <span
            className="pointer-events-none absolute left-1 top-1 z-10 rounded-lg border border-border bg-surface-3 px-2.5 py-1 text-caption font-medium text-muted-foreground shadow-[var(--shadow-1)]"
            // Nesting law (docs/foundations/radius): at a 4px inset the
            // facing corner takes nestedRadius(shell 12, inset 4, 1px
            // border) = 7px — inlined because shape-context is a client
            // module and this shell renders on the server. The remaining
            // corners keep the item role (rounded-lg, 8px), concentric
            // with the shell instead of a pill bulging on the diagonal.
            style={{ borderTopLeftRadius: Math.max(0, 12 - 4 - 1) }}
          >
            {title}
          </span>
        ) : null}
        {children}
      </div>
      <details className="border-t border-border">
        <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-2.5 text-caption text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] [&::-webkit-details-marker]:hidden">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
            className="size-3.5 shrink-0 transition-transform duration-150 [[open]_&]:rotate-90 motion-reduce:transition-none"
          >
            <path d="m9 6 6 6-6 6" />
          </svg>
          Show code
        </summary>
        <div className="border-t border-border">
          <CodeBlock language="tsx" code={code} hideHeader flushTop />
        </div>
      </details>
    </section>
  );
}

export function ComponentArticle({
  slug,
  title,
  lede,
  previewLabel = "Preview",
  children,
}: {
  slug: string;
  title?: string;
  lede?: string;
  /** Header of the opening specimen canvas. Defaults to "Preview". */
  previewLabel?: string;
  children: ReactNode;
}) {
  const entry = COMPONENT_DOCS[slug];
  const guidance = COMPONENT_GUIDANCE[slug];
  const contract = COMPONENT_CONTRACTS[slug];
  const [preview, ...rest] = Children.toArray(children);

  const componentContext = componentContextPayload({
    title: entry.title,
    install: entry.install,
    code: entry.code,
    usage: guidance?.usage,
    doText: guidance?.do,
    dontText: guidance?.dont,
    mayChange: contract?.consumerMayOverride,
    componentOwns: contract?.controlled,
    contractNote: contract?.note,
    docsPath: `/docs/components/${slug}`,
  });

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
          <div className="rounded-xl border border-neutral-200 bg-[var(--surface-2)] p-3.5 dark:border-neutral-800">
            <p className="m-0 text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-400 dark:text-neutral-500">
              For your coding agent
            </p>
            <p className="mb-0 mt-1.5 text-[11px] leading-4 text-neutral-500 dark:text-neutral-400">
              One paste with everything an agent needs: this page outline, the install command,
              usage rules, the customization boundary, and project conventions.
            </p>
            <div className="mt-3">
              <PageContextCopy extra={componentContext} />
            </div>
          </div>
        </>
      }
    >
      <Specimen label={previewLabel} code={entry.code}>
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
