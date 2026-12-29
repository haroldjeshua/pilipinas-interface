"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SystemTheme } from "@/components/systems/system-theme";
import { useIcons } from "@/lib/icon-context";
import { ShapeProvider } from "@/lib/shape-context";

/** Opening canvas: every modifier on one row. */
export function ButtonDemo() {
  return (
    <>
      <Button variant="primary">Primary</Button>
      <Button variant="brand">Brand</Button>
      <Button variant="brand-gradient">Brand Gradient</Button>
      <Button variant="brand-raised">Brand Raised</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="brand-soft">Brand Soft</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="tertiary">Tertiary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
      <Button variant="destructive">Destructive</Button>
    </>
  );
}

/**
 * The three brand treatments in the page accent, with their compact,
 * loading, and disabled forms. All six follow the accent switcher live.
 */
export function ButtonBrandPageAccentDemo() {
  return (
    <>
      <Button variant="brand-soft">Learn more</Button>
      <Button variant="brand-gradient">Download now</Button>
      <Button variant="brand-raised">Get started</Button>
      <Button variant="brand-gradient" size="compact">
        Compact
      </Button>
      <Button variant="brand-raised" loading>
        Working
      </Button>
      <Button variant="brand-soft" disabled>
        Unavailable
      </Button>
    </>
  );
}

/**
 * The same three treatments inside national color wrappers. Each wrapper
 * sets its own accent pair, so cobalt stays blue and crimson stays red
 * whatever the page accent is set to.
 */
export function ButtonBrandNationalDemo() {
  return (
    <>
      <span className="flex flex-col items-center gap-1">
        <span className="flex flex-wrap items-center justify-center gap-2">
          <span data-accent="cobalt" className="inline-flex">
            <Button variant="brand-soft">Learn more</Button>
          </span>
          <span data-accent="cobalt" className="inline-flex">
            <Button variant="brand-gradient">Download now</Button>
          </span>
          <span data-accent="cobalt" className="inline-flex">
            <Button variant="brand-raised">Get started</Button>
          </span>
        </span>
        <span className="text-micro text-muted-foreground">Cobalt</span>
      </span>
      <span className="flex flex-col items-center gap-1">
        <span className="flex flex-wrap items-center justify-center gap-2">
          <span data-accent="crimson" className="inline-flex">
            <Button variant="brand-soft">Learn more</Button>
          </span>
          <span data-accent="crimson" className="inline-flex">
            <Button variant="brand-gradient">Download now</Button>
          </span>
          <span data-accent="crimson" className="inline-flex">
            <Button variant="brand-raised">Get started</Button>
          </span>
        </span>
        <span className="text-micro text-muted-foreground">Crimson</span>
      </span>
    </>
  );
}

/**
 * Brand fills from the accent pair the surrounding scope declares. The
 * national buttons ride the data-accent scopes in globals.css (the same
 * scopes the preferences accent switcher sets); the sector buttons ride
 * their .system-theme pair.
 */
export function ButtonBrandDemo() {
  return (
    <>
      <Button variant="brand">Default accent</Button>
      <span data-accent="cobalt" className="inline-flex">
        <Button variant="brand">National · Cobalt</Button>
      </span>
      <span data-accent="crimson" className="inline-flex">
        <Button variant="brand">National · Crimson</Button>
      </span>
      <span data-accent="kahel" className="inline-flex">
        <Button variant="brand">Kahel accent</Button>
      </span>
      <SystemTheme slug="op-ph">
        <Button variant="brand">Sector · OP PH</Button>
      </SystemTheme>
      <SystemTheme slug="pilipinas-gov">
        <Button variant="brand">Sector · Pilipinas</Button>
      </SystemTheme>
    </>
  );
}

export function ButtonSizesDemo() {
  const icons = useIcons();
  const PlusIcon = icons.plus;
  return (
    <>
      <Button size="default">Default · 36px</Button>
      <Button size="compact">Compact · 28px</Button>
      <Button size="icon" aria-label="Add">
        <PlusIcon size={16} strokeWidth={2} aria-hidden />
      </Button>
      <Button size="icon-compact" aria-label="Add compact">
        <PlusIcon size={14} strokeWidth={2} aria-hidden />
      </Button>
    </>
  );
}

export function ButtonIconsDemo() {
  const icons = useIcons();
  const ArrowRightIcon = icons["arrow-right"];
  const PlusIcon = icons.plus;
  return (
    <>
      <Button leadingIcon={PlusIcon}>Leading icon</Button>
      <Button trailingIcon={ArrowRightIcon}>Trailing icon</Button>
      <Button variant="secondary" leadingIcon={PlusIcon}>
        Secondary
      </Button>
      <Button variant="brand" trailingIcon={ArrowRightIcon}>
        Brand
      </Button>
      <Button variant="outline" size="compact" trailingIcon={ArrowRightIcon}>
        Compact
      </Button>
    </>
  );
}

export function ButtonIconOnlyDemo() {
  const icons = useIcons();
  const PlusIcon = icons.plus;
  const StarIcon = icons.star;
  return (
    <>
      <Button size="icon" aria-label="Add item">
        <PlusIcon size={16} strokeWidth={2} aria-hidden />
      </Button>
      <Button size="icon" variant="secondary" aria-label="Mark as important">
        <StarIcon size={16} strokeWidth={2} aria-hidden />
      </Button>
      <Button size="icon" variant="outline" aria-label="Add item outline">
        <PlusIcon size={16} strokeWidth={2} aria-hidden />
      </Button>
      <Button size="icon" variant="brand" aria-label="Add item brand">
        <PlusIcon size={16} strokeWidth={2} aria-hidden />
      </Button>
      <Button size="icon-compact" variant="ghost" aria-label="Star compact">
        <StarIcon size={14} strokeWidth={2} aria-hidden />
      </Button>
    </>
  );
}

export function ButtonShapesDemo() {
  return (
    <>
      <ShapeProvider defaultShape="sharp">
        <Button>Sharp</Button>
      </ShapeProvider>
      <ShapeProvider defaultShape="rounded">
        <Button>Rounded</Button>
      </ShapeProvider>
      <ShapeProvider defaultShape="pill">
        <Button>Pill</Button>
      </ShapeProvider>
      <ShapeProvider defaultShape="pill">
        <Button variant="brand">Pill brand</Button>
      </ShapeProvider>
    </>
  );
}

/** A contained button that navigates: same fill, press and focus behavior,
 *  rendered as a real link through `render`. Pass a Link component element,
 *  not a plain <a>, when the parent is a Server Component. */
export function ButtonLinkDemo() {
  return (
    <>
      <Button render={<Link href="/docs/introduction" />}>Get started</Button>
      <Button variant="brand" render={<Link href="/systems" />}>
        View Systems
      </Button>
      <Button variant="secondary" render={<Link href="/roadmap" />}>
        See the roadmap
      </Button>
    </>
  );
}

export function ButtonStatesDemo() {
  return (
    <>
      <Button>Idle</Button>
      <Button loading>Working</Button>
      <Button active>Active</Button>
      <Button disabled>Unavailable</Button>
      <Button variant="destructive">Delete draft</Button>
    </>
  );
}
