"use client";

import Link from "next/link";
import { useRef, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { useFluidHover } from "@/hooks/use-fluid-hover";
import { FluidHoverHighlight } from "@/components/fluid-hover-highlight";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuGroup,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuPanel,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu";
import { useIcons } from "@/lib/icon-context";

const INTRODUCTIONS: { title: string; href: string; description: string }[] = [
  {
    title: "Introduction",
    href: "/docs/introduction",
    description: "Reusable components built on PH-INT tokens and primitives.",
  },
  {
    title: "Design philosophy",
    href: "/docs/introduction/design-philosophy",
    description: "Copy-in first: install, compose, own the code.",
  },
  {
    title: "How it works",
    href: "/docs/introduction/how-it-works",
    description: "Registry, tokens and themes, end to end.",
  },
];

const COMPONENTS: { title: string; href: string; description: string }[] = [
  {
    title: "Alert",
    href: "/docs/components/alert",
    description: "A callout that interrupts the flow with important content.",
  },
  {
    title: "Button",
    href: "/docs/components/button",
    description: "Actions in every weight, from primary to ghost.",
  },
  {
    title: "Dialog",
    href: "/docs/components/dialog",
    description: "A modal surface for decisions that need a response.",
  },
  {
    title: "Navigation Menu",
    href: "/docs/components/navigation-menu",
    description: "Grouped links in one shared viewport, no switching flicker.",
  },
  {
    title: "Progress",
    href: "/docs/components/progress",
    description: "Completion of a task, as a bar or a number.",
  },
  {
    title: "Tabs",
    href: "/docs/components/tabs",
    description: "Layered sections shown one at a time.",
  },
];

function ListItem({
  title,
  href,
  children,
  ref,
  ...props
}: ComponentPropsWithoutRef<"li"> & {
  title: string;
  href: string;
  children: ReactNode;
  ref?: (el: HTMLElement | null) => void;
}) {
  return (
    <li ref={ref} {...props}>
      <NavigationMenuLink
        className="hover:no-underline"
        render={
          <Link
            href={href}
            className="flex flex-col gap-1.5 rounded-lg p-3 text-sm transition-colors duration-150"
          >
            <span className="leading-none font-medium">{title}</span>
            <span className="line-clamp-2 leading-snug text-muted-foreground">
              {children}
            </span>
          </Link>
        }
      />
    </li>
  );
}

export function NavigationMenuDemo() {
  const icons = useIcons();
  const AlertIcon = icons["circle-alert"];
  const DashedIcon = icons["clock"];
  const CheckIcon = icons["check"];

  // Fluid hover for the list rows: one gliding fill follows the pointer
  // across rows, per the Fluid Functionalism motion rules.
  const listRef = useRef<HTMLUListElement>(null);
  const iconListRef = useRef<HTMLUListElement>(null);
  const hover = useFluidHover(listRef);
  const iconHover = useFluidHover(iconListRef);
  const { registerItem } = hover;
  const { registerItem: registerIconItem } = iconHover;

  return (
    <NavigationMenu aria-label="Example sections">
      <NavigationMenuList>
        <NavigationMenuItem value="getting-started">
          <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuPanel className="w-96 p-2">
              <ul className="flex flex-col gap-0.5" ref={listRef}>
                {INTRODUCTIONS.map((item, i) => (
                  <ListItem
                    key={item.href}
                    ref={(el) => registerItem(i, el)}
                    title={item.title}
                    href={item.href}
                  >
                    {item.description}
                  </ListItem>
                ))}
              </ul>
              <FluidHoverHighlight hover={hover} className="rounded-lg" />
            </NavigationMenuPanel>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem value="components">
          <NavigationMenuTrigger>Components</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuPanel className="w-[560px] p-2">
              <ul className="grid grid-cols-2 gap-0.5">
                {COMPONENTS.map((component) => (
                  <ListItem
                    key={component.title}
                    title={component.title}
                    href={component.href}
                  >
                    {component.description}
                  </ListItem>
                ))}
              </ul>
            </NavigationMenuPanel>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem value="with-icon">
          <NavigationMenuTrigger>With icon</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuPanel className="w-56 p-2">
              <ul className="flex flex-col gap-0.5" ref={iconListRef}>
                {[
                  { label: "Backlog", Icon: AlertIcon },
                  { label: "To do", Icon: DashedIcon },
                  { label: "Done", Icon: CheckIcon },
                ].map(({ label, Icon }, i) => (
                  <li key={label} ref={(el) => registerIconItem(i, el)}>
                    <NavigationMenuLink
                      className="hover:no-underline"
                      render={
                        <Link
                          href="/docs/components/navigation-menu"
                          className="flex items-center gap-2 rounded-lg p-3 transition-colors duration-150"
                        >
                          <Icon aria-hidden size={16} strokeWidth={2} />
                          {label}
                        </Link>
                      }
                    />
                  </li>
                ))}
              </ul>
              <FluidHoverHighlight hover={iconHover} className="rounded-lg" />
            </NavigationMenuPanel>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem value="docs">
          <NavigationMenuLink
            className="text-[13px] text-muted-foreground transition-colors duration-150 hover:text-foreground"
            render={<Link href="/docs">Docs</Link>}
          />
        </NavigationMenuItem>
      </NavigationMenuList>
      <NavigationMenuViewport />
    </NavigationMenu>
  );
}

const FRAMED = {
  library: [
    { heading: "Reading", links: INTRODUCTIONS },
    { heading: "Reference", links: COMPONENTS.slice(0, 3) },
  ],
  standards: [
    { heading: "Foundations", links: INTRODUCTIONS },
    { heading: "Patterns", links: COMPONENTS.slice(3) },
  ],
} as const;

export function NavigationMenuFramedDemo() {
  return (
    <NavigationMenu aria-label="Framed example">
      <NavigationMenuList>
        {(
          [
            ["library", "Library"],
            ["standards", "Standards"],
          ] as const
        ).map(([value, label]) => (
          <NavigationMenuItem key={value} value={value}>
            <NavigationMenuTrigger>{label}</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuPanel variant="framed" className="grid w-[520px] grid-cols-2 gap-2.5">
                {FRAMED[value].map((group) => (
                  <NavigationMenuGroup key={group.heading} className="flex flex-col gap-3">
                    <p className="text-caption font-medium tracking-[0.08em] text-muted-foreground uppercase">
                      {group.heading}
                    </p>
                    {group.links.map((link) => (
                      <NavigationMenuLink key={link.href} href={link.href} render={<Link href={link.href} />}>
                        {link.title}
                      </NavigationMenuLink>
                    ))}
                  </NavigationMenuGroup>
                ))}
              </NavigationMenuPanel>
            </NavigationMenuContent>
          </NavigationMenuItem>
        ))}
        <NavigationMenuItem value="about">
          <NavigationMenuLink
            className="text-[13px] text-muted-foreground transition-colors duration-150 hover:text-foreground"
            render={<Link href="/docs/introduction">About</Link>}
          />
        </NavigationMenuItem>
      </NavigationMenuList>
      <NavigationMenuViewport />
    </NavigationMenu>
  );
}

export function NavigationMenuGroupsDemo() {
  return (
    <NavigationMenu aria-label="Grouped example">
      <NavigationMenuList>
        <NavigationMenuItem value="components">
          <NavigationMenuTrigger>Components</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuPanel className="grid w-[520px] grid-cols-2 gap-8">
              <div className="flex flex-col gap-3">
                <p className="text-caption font-medium tracking-[0.08em] text-muted-foreground uppercase">
                  Actions
                </p>
                {COMPONENTS.slice(0, 3).map((link) => (
                  <NavigationMenuLink key={link.href} href={link.href} render={<Link href={link.href} />}>
                    {link.title}
                  </NavigationMenuLink>
                ))}
              </div>
              <div className="flex flex-col gap-3">
                <p className="text-caption font-medium tracking-[0.08em] text-muted-foreground uppercase">
                  Foundation
                </p>
                {INTRODUCTIONS.map((link) => (
                  <NavigationMenuLink key={link.href} href={link.href} render={<Link href={link.href} />}>
                    {link.title}
                  </NavigationMenuLink>
                ))}
              </div>
            </NavigationMenuPanel>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
      <NavigationMenuViewport />
    </NavigationMenu>
  );
}
