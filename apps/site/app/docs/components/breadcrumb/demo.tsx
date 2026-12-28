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

export function BreadcrumbDemo() {
  const icons = useIcons();
  const HomeIcon = icons.home;
  const Slash = () => <span className="text-muted-foreground/60">/</span>;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <p className="text-[11px] font-medium text-muted-foreground">Default</p>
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
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-[11px] font-medium text-muted-foreground">Plain</p>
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
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-[11px] font-medium text-muted-foreground">With icon</p>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/docs" aria-label="Home">
                <HomeIcon size={14} strokeWidth={1.75} aria-hidden />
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
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-[11px] font-medium text-muted-foreground">Custom separator</p>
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
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-[11px] font-medium text-muted-foreground">Collapsed middle</p>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/docs">Docs</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbItem>
              <BreadcrumbButton aria-label="Show hidden steps">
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
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-[11px] font-medium text-muted-foreground">Docs shell context</p>
        <button
          type="button"
          className="inline-flex w-fit items-center gap-2 rounded-[var(--radius)] border border-neutral-200 bg-white px-3 py-2 shadow-[var(--shadow-2)] transition-colors hover:bg-[var(--surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:border-neutral-800 dark:bg-[var(--surface-2)]"
          aria-label="Show sidebar (example)"
        >
          <LogoMark size={16} />
          <span className="text-[12px] font-semibold text-neutral-800 dark:text-neutral-100">Docs</span>
          <span aria-hidden className="text-neutral-300 dark:text-neutral-600">/</span>
          <span className="text-[12px] text-neutral-500 dark:text-neutral-400">Breadcrumb</span>
        </button>
        <p className="max-w-[60ch] text-[12px] leading-5 text-muted-foreground">
          The docs shell uses this compact location trigger to show the current page and reopen the sidebar on small screens.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-[11px] font-medium text-muted-foreground">Compact size</p>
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
      </div>
    </div>
  );
}
