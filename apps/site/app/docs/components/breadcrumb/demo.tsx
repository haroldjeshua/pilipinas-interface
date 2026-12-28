"use client";

import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbButton,
  BreadcrumbPage,
  BreadcrumbEllipsis,
} from "@/components/ui/breadcrumb";
import { LogoMark } from "@/components/site-header";
import { useIcons } from "@/lib/icon-context";
import { motion } from "motion/react";

const Slash = () => <span className="text-muted-foreground/60">/</span>;

// Basic trail: two links, then the current page.
export function BreadcrumbDefaultDemo() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/docs">Records</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="/docs">Scholarship grants</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>2026-0271</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

// variant="plain": no fluid hover highlight; underline on hover.
export function BreadcrumbPlainDemo() {
  return (
    <Breadcrumb variant="plain">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/docs">Records</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="/docs">Scholarship grants</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>2026-0271</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

// With icon: the first crumb is a link carrying the home icon.
export function BreadcrumbWithIconDemo() {
  const icons = useIcons();
  const HomeIcon = icons.home;
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/docs" aria-label="Home">
            <HomeIcon size={16} strokeWidth={1.75} aria-hidden />
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="/docs/components">Components</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

// Custom separator: replaces the default chevron with "/".
export function BreadcrumbCustomSeparatorDemo() {
  return (
    <Breadcrumb separator={<Slash />}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/docs">Docs</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="/docs/components">Components</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

// Collapsed middle: BreadcrumbEllipsis inside a BreadcrumbButton stands for hidden steps.
export function BreadcrumbEllipsisDemo() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/docs">Docs</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbButton>
            <BreadcrumbEllipsis />
          </BreadcrumbButton>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="/docs/components">Components</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

// Compact size: pins crumbs to 24px rows.
export function BreadcrumbCompactSizeDemo() {
  return (
    <Breadcrumb size="compact">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/docs">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="/docs/components">Components</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

// Docs shell context: the compact location trigger the docs shell shows
// to reopen the sidebar on small screens.
export function BreadcrumbDocsShellDemo() {
  return (
    <motion.button
      type="button"
      aria-label="Show sidebar"
      className="fixed left-4 top-4 z-50 flex h-10 items-center gap-2 rounded-[var(--radius)] border border-neutral-200 bg-white px-3 shadow-[var(--shadow-3)] transition-colors hover:bg-[var(--surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:border-neutral-800 dark:bg-[var(--surface-2)]"
    >
      <LogoMark size={16} />
      <span className="text-[12px] font-semibold text-neutral-800 dark:text-neutral-100">Docs</span>
      <span aria-hidden="true" className="text-neutral-300 dark:text-neutral-600">/</span>
      <span className="text-[12px] text-neutral-500 dark:text-neutral-400">Breadcrumb</span>
    </motion.button>
  );
}
