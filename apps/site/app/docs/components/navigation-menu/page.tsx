import { NavigationMenuDemo, NavigationMenuFramedDemo, NavigationMenuGroupsDemo } from "./demo";
import type { Metadata } from "next";
import { ComponentArticle, ComponentSpecimen } from "@/components/component-article";

export const metadata: Metadata = { title: "Navigation Menu" };

export default function NavigationMenuPage() {
  return (
    <ComponentArticle
      slug="navigation-menu"
      title="Navigation Menu"
      previewLabel="Grouped"
      lede="A horizontal menu whose items open one shared viewport of grouped content. Built on Base UI NavigationMenu: hover intent, switch without flicker, outside press, Escape and keyboard movement come from the primitive."
    >
      <NavigationMenuDemo />

      <h2 id="groups">Grouped content</h2>
      <ComponentSpecimen
        code={`<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem value="components">
      <NavigationMenuTrigger>Components</NavigationMenuTrigger>
      <NavigationMenuContent>
        <NavigationMenuPanel className="grid w-[520px] grid-cols-2 gap-8">
          <div className="flex flex-col gap-3">
            <p className="text-caption font-medium tracking-[0.08em] text-muted-foreground uppercase">
              Actions
            </p>
            <NavigationMenuLink href="/docs/components/alert">Alert</NavigationMenuLink>
            <NavigationMenuLink href="/docs/components/button">Button</NavigationMenuLink>
            <NavigationMenuLink href="/docs/components/dialog">Dialog</NavigationMenuLink>
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-caption font-medium tracking-[0.08em] text-muted-foreground uppercase">
              Foundation
            </p>
            <NavigationMenuLink href="/docs/introduction">Introduction</NavigationMenuLink>
          </div>
        </NavigationMenuPanel>
      </NavigationMenuContent>
    </NavigationMenuItem>
  </NavigationMenuList>
  <NavigationMenuViewport />
</NavigationMenu>`}
      >
        <NavigationMenuGroupsDemo />
      </ComponentSpecimen>
      <p>
        All contents share one <code>NavigationMenuViewport</code>. Moving between
        triggers swaps content inside the existing surface rather than
        unmounting it, so the panel never flashes an empty frame. The first
        preview uses a PH-INT document index: a sequence number, destination,
        short purpose and route slug, with one shared hover fill instead of a
        card on every row. The other examples show a two-column component list,
        resource links with Keyline icons, and a plain <code>NavigationMenuLink</code>
        with no popup. Use the shape preference to square or round the panel.
      </p>

      <h2 id="framed">Framed variant</h2>
      <p>
        <code>NavigationMenuPanel variant=&quot;framed&quot;</code> recesses the panel
        one surface step and insets it; <code>NavigationMenuGroup</code> tiles sit
        inside as separate bordered cards divided by gaps over that ground.
        Use it when the menu carries an intro tile or several distinct groups,
        and keep the gap at one step (
        <code>gap-2.5</code>) so the nesting reads as one system.
      </p>
      <ComponentSpecimen
        code={`<NavigationMenuPanel
  variant="framed"
  className="grid w-[520px] grid-cols-2 gap-2.5"
>
  <NavigationMenuGroup className="flex flex-col gap-3">
    <p className="text-caption font-medium tracking-[0.08em] text-muted-foreground uppercase">
      Reading
    </p>
    <NavigationMenuLink href="/docs/introduction">Introduction</NavigationMenuLink>
  </NavigationMenuGroup>
  <NavigationMenuGroup className="flex flex-col gap-3">
    <p className="text-caption font-medium tracking-[0.08em] text-muted-foreground uppercase">
      Reference
    </p>
    <NavigationMenuLink href="/docs/components/alert">Alert</NavigationMenuLink>
  </NavigationMenuGroup>
</NavigationMenuPanel>`}
      >
        <NavigationMenuFramedDemo />
      </ComponentSpecimen>

      <h2>Props</h2>
      <div className="not-typeset my-4 overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-left text-caption">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th className="px-3 py-2 font-medium">Part</th>
              <th className="px-3 py-2 font-medium">Responsibility</th>
            </tr>
          </thead>
          <tbody className="align-top [&_tr]:border-b [&_tr]:border-border [&_tr:last-child]:border-0">
            <tr>
              <td className="px-3 py-2 font-mono">NavigationMenu</td>
              <td className="px-3 py-2">Root nav. Accepts <code>delay</code>, <code>closeDelay</code> and <code>value</code> from Base UI.</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-mono">NavigationMenuList / Item</td>
              <td className="px-3 py-2">Horizontal list and one value-keyed item.</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-mono">NavigationMenuTrigger</td>
              <td className="px-3 py-2">Button with the Keyline chevron that rotates when open.</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-mono">NavigationMenuContent / Panel</td>
              <td className="px-3 py-2">Content for one item. Panel is a padded container you can lay out in columns; <code>variant=&quot;framed&quot;</code> recesses and insets it for nested tiles.</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-mono">NavigationMenuGroup</td>
              <td className="px-3 py-2">One bordered tile inside a framed panel, on the popover surface.</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-mono">NavigationMenuViewport</td>
              <td className="px-3 py-2">One shared surface for all contents, with the spring enter and exit.</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-mono">NavigationMenuLink</td>
              <td className="px-3 py-2">A muted link with foreground hover and focus states.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Accessibility</h2>
      <p>
        Base UI owns hover intent with a delay, outside press, Escape and
        arrow-key movement through triggers. Focus stays visible on every
        trigger. Reduced motion keeps the fade and drops the travel and scale.
      </p>

      <h2>Related</h2>
      <p>
        Use <a href="/docs/components/command-menu">Command Menu</a> for
        searching actions and <a href="/docs/components/breadcrumb">Breadcrumb</a>{" "}
        for a location trail in nested surfaces.
      </p>
    </ComponentArticle>
  );
}
