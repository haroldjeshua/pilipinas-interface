import type { Metadata } from "next";
import { ComponentArticle } from "@/components/component-article";
import { BreadcrumbDemo } from "./demo";

export const metadata: Metadata = {
  title: "Breadcrumb",
};

export default function BreadcrumbPage() {
  return (
    <ComponentArticle slug="breadcrumb" title="Breadcrumb"
      lede="A trail of links to the current page. Ancestor crumbs stay navigable, the current page reads as location, and long paths can collapse without losing context."
    >
      <div className="not-typeset my-5">
        <BreadcrumbDemo />
      </div>

      <h2>Composition</h2>
      <p>
        <code>Breadcrumb</code> contains a <code>BreadcrumbList</code> of <code>BreadcrumbItem</code>s.
        Use <code>BreadcrumbLink</code> for navigable ancestors, <code>BreadcrumbButton</code> for
        in-app actions, <code>BreadcrumbPage</code> for the current page and{" "}
        <code>BreadcrumbEllipsis</code> for the collapsed segment. Separators are rendered for you.
      </p>

      <h2>Variants and size</h2>
      <ul>
        <li><code>variant="default" | "plain"</code>; <code>default</code> glides a fluid hover highlight across crumbs. <code>plain</code> keeps the trail text-only with underline hover.</li>
        <li><code>size="default" | "compact"</code>; pins crumbs to the default or compact row height. Omit to follow the surrounding size context.</li>
        <li><code>separator</code>; replaces the default divider node, or pass <code>null</code> to hide separators.</li>
      </ul>

      <h2>Patterns</h2>
      <ul>
        <li><strong>With icon</strong>: use an icon as the first crumb (for example a home link) with an accessible label.</li>
        <li><strong>Collapsed middle</strong>: use <code>BreadcrumbEllipsis</code> inside a <code>BreadcrumbButton</code>, or <code>useBreadcrumbCollapse</code> for width-based collapse.</li>
        <li><strong>Docs shell context</strong>: the docs shell uses a compact location trigger (logo, section, current page) to reopen navigation on small screens.</li>
      </ul>

      <h2>Props</h2>
      <ul>
        <li>Links accept <code>render</code> or <code>asChild</code> so the crumb can be a router link.</li>
        <li><code>useBreadcrumbCollapse</code> hides middle steps when the trail is wider than its container.</li>
      </ul>

      <h2>Related</h2>
      <p>
        Built on the neutral ink and hover washes in <a href="/docs/foundations/colors">Colors</a>; labels use
        the <a href="/docs/foundations/typography">Typography</a> caption and body roles.
      </p>
    </ComponentArticle>
  );
}
