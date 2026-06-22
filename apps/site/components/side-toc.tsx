import type { ReactNode } from "react";

interface TOCItem {
  title: ReactNode;
  url: string;
  depth: number;
}

export function SideTOC({ items }: { items: TOCItem[] }) {
  if (items.length === 0) return null;

  return (
    <nav
      className="sticky top-24 w-48 shrink-0 self-start hidden xl:block"
      aria-label="Table of contents"
    >
      <p className="text-xs font-medium text-fd-muted-foreground mb-4 uppercase tracking-wider">
        On this page
      </p>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.url}>
            <a
              href={item.url}
              className="group flex items-center gap-3 text-sm text-fd-muted-foreground hover:text-fd-foreground transition-colors"
              style={{ paddingLeft: `${(item.depth - 1) * 12}px` }}
            >
              <span className="block w-4 h-0.5 bg-fd-border group-hover:bg-fd-foreground transition-colors shrink-0" />
              <span className="truncate">{item.title}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
