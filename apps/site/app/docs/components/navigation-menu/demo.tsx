"use client";

import Link from "next/link";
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

const LINKS = {
  office: [
    { label: "Mandate and functions", href: "/docs/introduction" },
    { label: "Design philosophy", href: "/docs/introduction/design-philosophy" },
    { label: "How it works", href: "/docs/introduction/how-it-works" },
  ],
  components: [
    { label: "Alert", href: "/docs/components/alert" },
    { label: "Button", href: "/docs/components/button" },
    { label: "Dialog", href: "/docs/components/dialog" },
  ],
} as const;

export function NavigationMenuDemo() {
  return (
    <NavigationMenu aria-label="Example sections">
      <NavigationMenuList>
        <NavigationMenuItem value="office">
          <NavigationMenuTrigger>The office</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuPanel className="w-72">
              {LINKS.office.map((link) => (
                <NavigationMenuLink key={link.href} href={link.href} render={<Link href={link.href} />}>
                  {link.label}
                </NavigationMenuLink>
              ))}
            </NavigationMenuPanel>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="components">
          <NavigationMenuTrigger>Components</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuPanel className="w-72">
              {LINKS.components.map((link) => (
                <NavigationMenuLink key={link.href} href={link.href} render={<Link href={link.href} />}>
                  {link.label}
                </NavigationMenuLink>
              ))}
            </NavigationMenuPanel>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="docs">
          <NavigationMenuTrigger render={<Link href="/docs" />}>Docs</NavigationMenuTrigger>
        </NavigationMenuItem>
      </NavigationMenuList>
      <NavigationMenuViewport />
    </NavigationMenu>
  );
}

export function NavigationMenuFramedDemo() {
  return (
    <NavigationMenu aria-label="Framed example">
      <NavigationMenuList>
        <NavigationMenuItem value="components">
          <NavigationMenuTrigger>Components</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuPanel variant="framed" className="grid w-[520px] grid-cols-[180px_1fr] gap-2.5">
              <NavigationMenuGroup className="flex flex-col gap-3">
                <p className="text-caption font-medium tracking-[0.08em] text-muted-foreground uppercase">
                  Components
                </p>
                {LINKS.components.map((link) => (
                  <NavigationMenuLink key={link.href} href={link.href} render={<Link href={link.href} />}>
                    {link.label}
                  </NavigationMenuLink>
                ))}
              </NavigationMenuGroup>
              <NavigationMenuGroup className="flex flex-col gap-3">
                <p className="text-caption font-medium tracking-[0.08em] text-muted-foreground uppercase">
                  Foundation
                </p>
                {LINKS.office.map((link) => (
                  <NavigationMenuLink key={link.href} href={link.href} render={<Link href={link.href} />}>
                    {link.label}
                  </NavigationMenuLink>
                ))}
              </NavigationMenuGroup>
            </NavigationMenuPanel>
          </NavigationMenuContent>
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
                {LINKS.components.map((link) => (
                  <NavigationMenuLink key={link.href} href={link.href} render={<Link href={link.href} />}>
                    {link.label}
                  </NavigationMenuLink>
                ))}
              </div>
              <div className="flex flex-col gap-3">
                <p className="text-caption font-medium tracking-[0.08em] text-muted-foreground uppercase">
                  Foundation
                </p>
                {LINKS.office.map((link) => (
                  <NavigationMenuLink key={link.href} href={link.href} render={<Link href={link.href} />}>
                    {link.label}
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
