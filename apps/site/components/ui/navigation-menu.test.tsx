import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu";

describe("NavigationMenu", () => {
  it("renders triggers with their group label", () => {
    render(
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem value="office">
            <NavigationMenuTrigger>The office</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="/institution">Mandate</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
        <NavigationMenuViewport />
      </NavigationMenu>,
    );
    const trigger = screen.getByRole("button", { name: /The office/ });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("exposes a navigation landmark", () => {
    render(
      <NavigationMenu aria-label="Site sections">
        <NavigationMenuList />
      </NavigationMenu>,
    );
    expect(screen.getByRole("navigation", { name: "Site sections" })).toBeInTheDocument();
  });
});
