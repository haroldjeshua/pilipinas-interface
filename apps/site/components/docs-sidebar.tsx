"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { LogoMark } from "@/components/site-header";
import { CommandMenuTrigger } from "@/components/command-menu-trigger";
import { PreferencesIconButton } from "@/components/preferences-menu";
import { useIcons } from "@/lib/icon-context";
import { ScrollArea } from "@/components/ui/scroll-area";
import { spring } from "@/lib/springs";

interface Group {
  title: string;
  items: { label: string; href: string }[];
}

const groups: Group[] = [
  {
    title: "Foundation",
    items: [
      { label: "Overview", href: "/docs" },
      { label: "Get Started", href: "/docs/foundations/get-started" },
      { label: "Colors", href: "/docs/foundations/colors" },
      { label: "Typography", href: "/docs/foundations/typography" },
      { label: "Icons", href: "/docs/foundations/icons" },
      { label: "Layout & Spacing", href: "/docs/foundations/layout" },
      { label: "States & Feedback", href: "/docs/foundations/states" },
      { label: "Motion & Transitions", href: "/docs/foundations/motion" },
      { label: "Expressions", href: "/docs/foundations/expressions" },
    ],
  },
  {
    title: "Components",
    items: [
      { label: "Overview", href: "/docs/components" },
      { label: "Accordion", href: "/docs/components/accordion" },
      { label: "Alert", href: "/docs/components/alert" },
      { label: "Avatar", href: "/docs/components/avatar" },
      { label: "Badge", href: "/docs/components/badge" },
      { label: "Banner", href: "/docs/components/banner" },
      { label: "Breadcrumb", href: "/docs/components/breadcrumb" },
      { label: "Button", href: "/docs/components/button" },
      { label: "Card", href: "/docs/components/card" },
      { label: "Checkbox", href: "/docs/components/checkbox" },
      { label: "Code Block", href: "/docs/components/code-block" },
      { label: "Combobox", href: "/docs/components/combobox" },
      { label: "Command Menu", href: "/docs/components/command-menu" },
      { label: "Dialog", href: "/docs/components/dialog" },
      { label: "Popover", href: "/docs/components/popover" },
      { label: "Progress", href: "/docs/components/progress" },
      { label: "Radio Group", href: "/docs/components/radio-group" },
      { label: "Scroll Area", href: "/docs/components/scroll-area" },
      { label: "Select", href: "/docs/components/select" },
      { label: "Skeleton", href: "/docs/components/skeleton" },
      { label: "Switch", href: "/docs/components/switch" },
      { label: "Table", href: "/docs/components/table" },
      { label: "Tabs", href: "/docs/components/tabs" },
      { label: "Text Field", href: "/docs/components/field" },
      { label: "Tooltip", href: "/docs/components/tooltip" },
    ],
  },
  {
    title: "Resources",
    items: [{ label: "Registry", href: "/docs/registry" }],
  },
];

export function DocsSidebar({ onHide }: { onHide?: () => void }) {
  const icons = useIcons();
  const GithubIcon = icons.github;
  const PanelLeftIcon = icons["panel-left"];
  const pathname = usePathname();

  return (
    <nav aria-label="Documentation" className="flex h-full flex-col gap-5 py-4">
      <div className="flex items-center justify-between gap-2 px-2">
        <Link
          href="/"
          className="flex items-center gap-2 font-display text-[14px] font-medium tracking-tight text-neutral-900 dark:text-neutral-100"
        >
          <LogoMark size={24} />
          Pilipinas Interface
        </Link>
        {onHide ? (
          <button
            type="button"
            onClick={onHide}
            aria-label="Hide sidebar"
            title="Hide sidebar"
            className="flex size-9 items-center justify-center rounded-md text-neutral-500 transition-colors hover:bg-[var(--hover)] hover:text-neutral-900 focus-visible:outline-none hover:text-current focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:text-neutral-400 dark:hover:text-neutral-100"
          >
            <PanelLeftIcon size={18} strokeWidth={1.5} aria-hidden />
          </button>
        ) : null}
      </div>

      <CommandMenuTrigger />

      <ScrollArea className="min-h-0 flex-1 [&_[data-slot=scroll-area-scrollbar]]:hidden" viewportClassName="scroll-fade h-full pr-1">
        <div className="flex flex-col gap-5">
        {groups.map((group) => (
          <div key={group.title}>
            <p className="px-2 text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-400 dark:text-neutral-500">
              {group.title}
            </p>
            <ul className="mt-1.5 flex flex-col gap-0.5">
              {group.items.map((item) => {
                const active = item.href === pathname;
                return (
                  <li key={item.href} className="relative">
                    {active && (
                      <motion.span
                        layoutId="docs-sidebar-active"
                        className="absolute inset-0 rounded-md bg-[var(--hover)] dark:bg-neutral-800/60"
                        transition={{ ...spring.fast }}
                      />
                    )}
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className="relative block rounded-md px-2 py-1.5 text-[13px] text-neutral-600 transition-colors hover:bg-[var(--hover)] hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 aria-[current=page]:text-neutral-900 dark:aria-[current=page]:text-neutral-50"
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        </div>
      </ScrollArea>

      <div className="mt-auto flex items-center justify-between gap-2 border-t border-neutral-200 pt-4 dark:border-neutral-800">
        <PreferencesIconButton />
        <a
          href="https://github.com/haroldjeshua/pilipinas-interface"
          rel="noreferrer"
          aria-label="GitHub repository"
          className="flex size-7 items-center justify-center rounded-md text-neutral-600 transition-colors hover:bg-[var(--hover)] hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
        >
          <GithubIcon size={15} strokeWidth={1.5} aria-hidden />
        </a>
      </div>
    </nav>
  );
}
