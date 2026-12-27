import type { ReactNode } from "react";

type Item = {
  icon: ReactNode;
  title: string;
  description: ReactNode;
};

const ITEMS: Item[] = [
  {
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 7h6" />
        <path d="M4 12h4" />
        <path d="M4 17h8" />
        <path d="M14 6h6v4h-6z" />
        <path d="M16 14h4v4h-4z" />
      </svg>
    ),
    title: "Pick by role, not by font",
    description:
      "Decide what three faces must do: display for headings, text for reading, mono for code and references. Then choose faces for those jobs. Most projects need two families plus a mono, not four.",
  },
  {
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="8" height="16" rx="2" />
        <rect x="13" y="4" width="8" height="16" rx="2" />
        <path d="M7 9h.01M7 12h.01M7 15h.01" />
        <path d="M16 8l2 2 2-2" />
        <path d="M18 10v4" />
      </svg>
    ),
    title: "Try the shipped sets first",
    description:
      "Four type sets are installed and previewable from interface preferences: Editorial (default), Interface, Geist, and Document. Switch between them above and watch the same content change. If one fits, changing families buys you little.",
  },
  {
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 4v16" />
        <path d="M10 7h8" />
        <path d="M10 12h6" />
        <path d="M10 17h4" />
        <path d="M3 7h1M3 12h1M3 17h1" />
      </svg>
    ),
    title: "Group for contrast in structure, not mood",
    description:
      "Pair a text face with a display face that shares its construction (same skeleton, different weight or width) rather than two near-identical sans faces. Hierarchy comes from size and weight on the ladder before it comes from a second family.",
  },
  {
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 5h9" />
        <path d="M9 5v2c0 4-1.5 6-4 8" />
        <path d="M6 9h6c0 2-1 3.5-2.5 4.8" />
        <path d="M14 19l2.5-6 2.5 6" />
        <path d="M15 17h3" />
      </svg>
    ),
    title: "Test in Filipino",
    description:
      "Longer words, Spanish-derived spellings and diacritics change how a line wraps. Check your longest labels, not just English placeholders, and keep the measure around 60 to 75 characters.",
  },
  {
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 4h7l3 3v13H7z" />
        <path d="M14 4v3h3" />
        <path d="M10 12h4" />
        <path d="M10 16h4" />
        <circle cx="9.5" cy="12" r="0.5" fill="currentColor" stroke="none" />
        <circle cx="9.5" cy="16" r="0.5" fill="currentColor" stroke="none" />
      </svg>
    ),
    title: "Keep the contract",
    description: (
      <>
        Components read the token ladder, not family names. Whatever you choose, keep sizes,
        leading and weights on the scale described above so every copied component still behaves.
        The design-rule lint flags off-scale values.
      </>
    ),
  },
  {
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12s3.5-5 10-5 10 5 10 5-3.5 5-10 5-10-5-10-5Z" />
        <circle cx="12" cy="12" r="2.5" />
        <path d="M17 7l1.5-1.5" />
        <path d="M19 10l2-.5" />
      </svg>
    ),
    title: "Verify contrast and fallbacks",
    description: (
      <>
        A new face must clear the same contrast floors as the default, with a sensible fallback
        stack while it loads. Check{" "}
        <a className="text-foreground underline underline-offset-2" href="/docs/foundations/accessibility">
          Accessibility
        </a>{" "}
        before shipping a family change.
      </>
    ),
  },
];

export function ChoosingTypeCards() {
  return (
    <div className="not-typeset my-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {ITEMS.map((item) => (
        <article key={item.title} className="rounded-xl border border-border bg-surface-1 p-4">
          <div className="mb-3 flex size-9 items-center justify-center rounded-lg border border-border bg-surface-2 text-muted-foreground">
            {item.icon}
          </div>
          <h3 className="m-0 text-body font-medium text-foreground">{item.title}</h3>
          <p className="mt-1.5 mb-0 text-caption leading-5 text-muted-foreground">
            {item.description}
          </p>
        </article>
      ))}
    </div>
  );
}
