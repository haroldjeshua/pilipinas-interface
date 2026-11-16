import Link from "next/link";

export interface DocNavGroup {
  title: string;
  items: { label: string; href: string }[];
}

export const docNav: DocNavGroup[] = [
  {
    title: "Foundation",
    items: [
      { label: "Overview", href: "/docs" },
      { label: "Get Started", href: "/docs/get-started" },
      { label: "Surfaces, Type & Motion", href: "/docs/foundation" },
    ],
  },
  {
    title: "Components",
    items: [
      { label: "Button", href: "/docs/components/button" },
      { label: "Text Field", href: "/docs/components/field" },
      { label: "Combobox", href: "/docs/components/combobox" },
    ],
  },
];

export function DocNav({ current }: { current?: string }) {
  return (
    <nav aria-label="Documentation" className="flex flex-col gap-6">
      {docNav.map((group) => (
        <div key={group.title}>
          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-neutral-500 dark:text-neutral-500">
            {group.title}
          </p>
          <ul className="mt-2 flex flex-col gap-1">
            {group.items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={current === item.href ? "page" : undefined}
                  className={
                    current === item.href
                      ? "block rounded-md bg-[var(--hover)] px-2 py-1.5 text-[13px] font-medium text-neutral-900 dark:text-neutral-100"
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
    </nav>
  );
}
