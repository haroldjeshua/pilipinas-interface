import Link from "next/link";
import { LogoMark } from "@/components/site-header";
import { DocsSearch } from "@/components/docs-search";
import { ThemeToggle } from "@/components/theme-toggle";

interface Group {
  title: string;
  items: { label: string; href: string }[];
}

const groups: Group[] = [
  {
    title: "Foundation",
    items: [
      { label: "Overview", href: "/docs" },
      { label: "Get Started", href: "/docs/get-started" },
      { label: "Colors", href: "/docs/colors" },
      { label: "Typography", href: "/docs/typography" },
      { label: "Icons", href: "/docs/icons" },
    ],
  },
  {
    title: "Components",
    items: [
      { label: "Button", href: "/docs/components/button" },
      { label: "Combobox", href: "/docs/components/combobox" },
      { label: "Text Field", href: "/docs/components/field" },
    ],
  },
];

const related = [
  { label: "Fluid Functionalism", href: "https://www.fluidfunctionalism.com" },
];

export function DocsSidebar({ current }: { current?: string }) {
  return (
    <nav aria-label="Documentation" className="flex h-full flex-col gap-5 py-4">
      <Link
        href="/"
        className="flex items-center gap-2 px-2 text-[13px] font-semibold tracking-tight text-neutral-900 dark:text-neutral-100"
      >
        <span className="flex size-6 items-center justify-center rounded-md bg-neutral-900 text-neutral-50 dark:bg-neutral-100 dark:text-neutral-900">
          <LogoMark />
        </span>
        Pilipinas Interface
      </Link>

      <DocsSearch />

      <div className="flex flex-col gap-5 overflow-y-auto pr-1">
        {groups.map((group) => (
          <div key={group.title}>
            <p className="px-2 text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-400 dark:text-neutral-500">
              {group.title}
            </p>
            <ul className="mt-1.5 flex flex-col gap-0.5">
              {group.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current === item.href ? "page" : undefined}
                    className={
                      current === item.href
                        ? "block rounded-md bg-neutral-100 px-2 py-1.5 text-[13px] font-medium text-neutral-900 dark:bg-neutral-800 dark:text-neutral-100"
                        : "block rounded-md px-2 py-1.5 text-[13px] text-neutral-600 transition-colors hover:bg-[var(--hover)] hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between gap-1 border-t border-neutral-200 pt-4 text-[12px] dark:border-neutral-800">
        <a
          href="https://github.com/haroldjeshua/pilipinas-interface"
          rel="noreferrer"
          className="block rounded-md px-2 py-1.5 text-neutral-600 transition-colors hover:bg-[var(--hover)] hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
        >
          GitHub
        </a>
        {related.map((item) => (
          <a
            key={item.href}
            href={item.href}
            rel="noreferrer"
            className="block rounded-md px-2 py-1.5 text-neutral-600 transition-colors hover:bg-[var(--hover)] hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
          >
            {item.label}
          </a>
        ))}
        <ThemeToggle />
      </div>
    </nav>
  );
}
