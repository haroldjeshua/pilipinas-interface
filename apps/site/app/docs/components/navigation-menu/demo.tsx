"use client";

import Link from "next/link";
import { useRef } from "react";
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
import { useIcons, type IconComponent } from "@/lib/icon-context";

const INTRODUCTIONS = [
  {
    ordinal: "01",
    path: "introduction",
    title: "Overview",
    href: "/docs/introduction",
    description: "The foundations, components and patterns in one map.",
  },
  {
    ordinal: "02",
    path: "design-philosophy",
    title: "Design philosophy",
    href: "/docs/introduction/design-philosophy",
    description: "The decisions that shape the system and its trade-offs.",
  },
  {
    ordinal: "03",
    path: "how-it-works",
    title: "How it works",
    href: "/docs/introduction/how-it-works",
    description: "Copy-in registry, local source and installation flow.",
  },
] as const;

const COMPONENTS = [
  {
    ordinal: "01",
    path: "components/alert",
    title: "Alert",
    href: "/docs/components/alert",
    description: "Status copy, recovery action and urgency in one callout.",
  },
  {
    ordinal: "02",
    path: "components/button",
    title: "Button",
    href: "/docs/components/button",
    description: "Actions with loading, press and focus feedback.",
  },
  {
    ordinal: "03",
    path: "components/dialog",
    title: "Dialog",
    href: "/docs/components/dialog",
    description: "A focused response surface with a spring exit.",
  },
  {
    ordinal: "04",
    path: "components/navigation-menu",
    title: "Navigation Menu",
    href: "/docs/components/navigation-menu",
    description: "Grouped links in one Base UI viewport.",
  },
  {
    ordinal: "05",
    path: "components/progress",
    title: "Progress",
    href: "/docs/components/progress",
    description: "Completion as a bar or a precise value.",
  },
  {
    ordinal: "06",
    path: "components/tabs",
    title: "Tabs",
    href: "/docs/components/tabs",
    description: "Related views with a fluid selected marker.",
  },
] as const;

const RESOURCES = [
  {
    ordinal: "A",
    path: "foundations/installation",
    title: "Installation",
    href: "/docs/foundations/installation",
    description: "Add the system to a project you own.",
  },
  {
    ordinal: "B",
    path: "registry",
    title: "Registry",
    href: "/docs/registry",
    description: "Browse copyable components and their dependencies.",
  },
  {
    ordinal: "C",
    path: "resources/skills",
    title: "Skills",
    href: "/docs/resources/skills",
    description: "Project rules and task-specific agent workflows.",
  },
] as const;

function ListItem({
  index,
  ordinal,
  path,
  title,
  href,
  description,
  registerItem,
  icon: Icon,
}: {
  index: number;
  ordinal: string;
  path: string;
  title: string;
  href: string;
  description: string;
  registerItem: (index: number, element: HTMLElement | null) => void;
  icon?: IconComponent;
}) {
  return (
    <li
      ref={(element) => registerItem(index, element)}
      className="relative border-b border-border/60 last:border-0"
    >
      <NavigationMenuLink
        render={
          <Link
            href={href}
            className="group/nav-entry relative z-10 grid min-h-14 w-full grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-3 px-3 py-2 outline-none"
          >
            <span className="flex size-8 items-center justify-center font-mono text-caption tabular-nums text-muted-foreground">
              {Icon ? <Icon aria-hidden size={16} strokeWidth={2} /> : ordinal}
            </span>
            <span className="min-w-0">
              <span className="block text-body font-medium text-foreground">{title}</span>
              <span className="mt-0.5 block line-clamp-2 text-caption leading-snug text-muted-foreground">
                {description}
              </span>
            </span>
            <span className="max-w-28 truncate font-mono text-micro text-muted-foreground transition-colors duration-150 group-hover/nav-entry:text-foreground">
              {path}
            </span>
          </Link>
        }
      />
    </li>
  );
}

export function NavigationMenuDemo() {
  const icons = useIcons();
  const FileIcon = icons.file;
  const RegistryIcon = icons["square-library"];
  const SkillsIcon = icons.settings;

  // One moving highlight per list. The rows read as a PH-INT document index,
  // not a stack of generic feature cards.
  const introductionListRef = useRef<HTMLUListElement>(null);
  const componentListRef = useRef<HTMLUListElement>(null);
  const resourceListRef = useRef<HTMLUListElement>(null);
  const introductionHover = useFluidHover(introductionListRef);
  const componentHover = useFluidHover(componentListRef, { axis: "xy" });
  const resourceHover = useFluidHover(resourceListRef);

  return (
    <NavigationMenu aria-label="Pilipinas Interface documentation">
      <NavigationMenuList>
        <NavigationMenuItem value="introduction">
          <NavigationMenuTrigger>Introduction</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuPanel className="w-[min(440px,calc(100vw-3rem))] max-w-full p-2">
              <ul className="flex flex-col" ref={introductionListRef} {...introductionHover.handlers}>
                {INTRODUCTIONS.map((item, index) => (
                  <ListItem
                    key={item.href}
                    index={index}
                    ordinal={item.ordinal}
                    path={item.path}
                    title={item.title}
                    href={item.href}
                    description={item.description}
                    registerItem={introductionHover.registerItem}
                  />
                ))}
              </ul>
              <FluidHoverHighlight hover={introductionHover} className="rounded-md" />
            </NavigationMenuPanel>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem value="components">
          <NavigationMenuTrigger>Components</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuPanel className="w-[min(620px,calc(100vw-3rem))] max-w-full p-2">
              <ul className="grid grid-cols-2" ref={componentListRef} {...componentHover.handlers}>
                {COMPONENTS.map((item, index) => (
                  <ListItem
                    key={item.href}
                    index={index}
                    ordinal={item.ordinal}
                    path={item.path}
                    title={item.title}
                    href={item.href}
                    description={item.description}
                    registerItem={componentHover.registerItem}
                  />
                ))}
              </ul>
              <FluidHoverHighlight hover={componentHover} className="rounded-md" />
            </NavigationMenuPanel>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem value="resources">
          <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuPanel className="w-[min(400px,calc(100vw-3rem))] max-w-full p-2">
              <ul className="flex flex-col" ref={resourceListRef} {...resourceHover.handlers}>
                {RESOURCES.map((item, index) => (
                  <ListItem
                    key={item.href}
                    index={index}
                    ordinal={item.ordinal}
                    path={item.path}
                    title={item.title}
                    href={item.href}
                    description={item.description}
                    registerItem={resourceHover.registerItem}
                    icon={[FileIcon, RegistryIcon, SkillsIcon][index]}
                  />
                ))}
              </ul>
              <FluidHoverHighlight hover={resourceHover} className="rounded-md" />
            </NavigationMenuPanel>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem value="docs">
          <NavigationMenuLink render={<Link href="/docs">All docs</Link>} />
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
              <NavigationMenuPanel variant="framed" className="grid w-[min(520px,calc(100vw-3rem))] max-w-full grid-cols-2 gap-2.5">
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
          <NavigationMenuLink render={<Link href="/docs/introduction">About</Link>} />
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
            <NavigationMenuPanel className="grid w-[min(520px,calc(100vw-3rem))] max-w-full grid-cols-2 gap-8">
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
