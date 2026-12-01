import type { ReactNode } from "react";

/**
 * Scene chrome — the one container every system scene shares.
 *
 *   Stage (system-themed ground, 1px hairline, rounded)
 *     └ Card (white/base surface)
 *         ├ content: rows / record / field / banner — registry pieces only
 *         └ footer strip: meta (left) · actions (right, ≤2, ≤1 signature)
 *
 * `id` is the anchor; the "On this page" rail and the scene's note use it.
 */
export function Scene({
  id,
  label,
  prompt,
  caption,
  children,
  footer,
  rule,
}: {
  id: string;
  label: string;
  /** optional one-line chat/prompt above the card */
  prompt?: string;
  /** one-line note under the label — never a paragraph */
  caption?: string;
  children: ReactNode;
  footer?: {
    meta?: ReactNode;
    actions?: {
      label: string;
      emphasis?: "signature" | "default";
      /** Navigation actions use a link; in-place actions use onClick. */
      href?: string;
      onClick?: () => void;
    }[];
  };
  /** footnote naming the anti-slop item / foundation this scene demonstrates */
  rule?: string;
}) {
  return (
    <section aria-labelledby={id} className="not-typeset">
      <header className="flex flex-col items-start gap-1 border-t border-neutral-200 pt-5 dark:border-neutral-800">
        <h2
          id={id}
          className="scroll-mt-16 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 dark:text-neutral-400"
        >
          {label}
        </h2>
        {caption ? (
          <p className="-mt-0.5 max-w-[56ch] text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">{caption}</p>
        ) : null}
      </header>

      <div
        data-scene-stage
        className="my-4 rounded-2xl border border-black/5 bg-[var(--surface-2)] p-4 sm:p-5 dark:border-white/10"
      >
        {prompt ? (
          <p className="mb-3 text-[13px] leading-relaxed text-neutral-600 dark:text-neutral-300">{prompt}</p>
        ) : null}
        <div className="rounded-xl border border-neutral-200/80 bg-white p-4 shadow-[0_2px_8px_oklch(0_0_0/0.04)] dark:border-neutral-700 dark:bg-neutral-900">
          {children}
          {footer ? (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 pt-3 dark:border-neutral-800">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-500">
                {footer.meta}
              </span>
              <span className="flex items-center gap-2">
                {footer.actions?.slice(0, 2).map((action) => {
                  const isSignature = action.emphasis === "signature";
                  const className = isSignature
                    ? "inline-flex h-10 items-center rounded-md bg-[var(--system-accent)] px-4 text-[13px] font-semibold text-[var(--system-accent-ink)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                    : "inline-flex h-10 items-center rounded-md border border-neutral-300 px-3 text-[13px] text-neutral-800 transition-colors hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:border-neutral-600 dark:text-neutral-100 dark:hover:bg-neutral-800";
                  const external = action.href?.startsWith("http") ?? false;
                  if (action.href) {
                    return (
                      <a
                        key={action.label}
                        href={action.href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        className={className}
                      >
                        {action.label}
                      </a>
                    );
                  }
                  return (
                    <button key={action.label} type="button" onClick={action.onClick} className={className}>
                      {action.label}
                    </button>
                  );
                })}
              </span>
            </div>
          ) : null}
        </div>
      </div>
      {rule ? (
        <p className="mt-2 max-w-[62ch] text-[11px] leading-4 text-neutral-500 dark:text-neutral-400">
          {rule}
        </p>
      ) : null}
    </section>
  );
}
