import { register, render } from "pele/core";
import flowchart from "pele/diagrams/flowchart";

// Flowchart is the only diagram type these pages need. Registering it on the
// core build keeps the server bundle to one diagram type instead of all of Pele.
register(flowchart);

/**
 * A Mermaid flowchart rendered to SVG on the server with Pele, themed with the
 * site's semantic tokens so it follows light and dark mode without a re-render.
 * The source stays in the page as documentation of what the picture claims.
 */
export function Diagram({
  source,
  narrowSource,
  caption,
  label,
  idPrefix,
  frame = true,
}: {
  source: string;
  /** Vertical variant for narrow containers, where a wide flowchart would shrink its labels unreadable. */
  narrowSource?: string;
  caption: string;
  label: string;
  idPrefix: string;
  /** When false, render only the SVG (no outer figure/caption) so a parent can provide the frame. */
  frame?: boolean;
}) {
  const { svg } = render(source, { idPrefix, fontFamily: "Inter, sans-serif" });
  const narrow = narrowSource
    ? render(narrowSource, { idPrefix: `${idPrefix}-narrow`, fontFamily: "Inter, sans-serif" }).svg
    : null;
  const content = (
    <div
      role="img"
      aria-label={label}
      className="overflow-x-auto px-4 py-4 [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-w-full"
      style={
        {
          "--pele-bg": "var(--background)",
          "--pele-fg": "var(--foreground)",
          "--pele-muted": "var(--muted-foreground)",
          "--pele-line": "var(--foreground)",
          "--pele-surface": "var(--surface-2)",
          "--pele-surface-alt": "var(--surface-3)",
          "--pele-border": "var(--border)",
          "--pele-accent": "var(--fluid-accent)",
          "--pele-radius": "8px",
        } as React.CSSProperties
      }
    >
      {narrow ? (
        <>
          <div className="hidden lg:block" dangerouslySetInnerHTML={{ __html: svg }} />
          <div className="lg:hidden" dangerouslySetInnerHTML={{ __html: narrow }} />
        </>
      ) : (
        <div dangerouslySetInnerHTML={{ __html: svg }} />
      )}
    </div>
  );

  if (!frame) return content;

  return (
    <figure className="not-typeset my-6 overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
      {content}
      <figcaption className="border-t border-neutral-200 px-5 py-3 text-[12px] leading-5 text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
        {caption}
      </figcaption>
    </figure>
  );
}
