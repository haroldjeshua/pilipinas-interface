import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { BreadcrumbDemo } from "./demo";

export const metadata: Metadata = {
  title: "Breadcrumb",
};

export default function BreadcrumbPage() {
  return (
    <DocsArticle
      kicker="Components"
      title="Breadcrumb"
      lede="Locator for nested admin surfaces. Hidden crumbs collapse into an ellipsis with the full path available on reveal, and rows stay on one line."
    >
      <div className="not-typeset my-5">
        <BreadcrumbDemo />
      </div>

      <h2>Install</h2>
      <div className="not-typeset my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/breadcrumb" />
      </div>

      <h2>Composition</h2>
      <p>
        <code>Breadcrumb</code> contains a <code>BreadcrumbList</code> of <code>BreadcrumbItem</code>s.
        Use <code>BreadcrumbLink</code> for navigable ancestors, <code>BreadcrumbButton</code> for
        in-app actions, <code>BreadcrumbPage</code> for the current page and{" "}
        <code>BreadcrumbEllipsis</code> for the collapsed segment. Separators are rendered for you.
      </p>

      <h2>Props</h2>
      <ul>
        <li><code>size="default" | "compact"</code>; pins crumbs to 36px or 28px rows. Omit to follow the surrounding size context.</li>
        <li><code>separator</code>; replaces the default divider node.</li>
        <li>Links accept <code>render</code> or <code>asChild</code> so the crumb can be a router link.</li>
      </ul>

      <h2>Use and avoid</h2>
      <ul>
        <li>Use when depth is real and the ancestor levels are useful for navigation.</li>
        <li>Avoid duplicating the primary navigation, and avoid more than four visible levels; let the ellipsis collapse the middle.</li>
        <li>The current page is text, not a link.</li>
      </ul>

      <h2>Related</h2>
      <p>
        Built on the neutral ink and hover washes in <a href="/docs/foundations/colors">Colors</a>; labels use
        the <a href="/docs/foundations/typography">Typography</a> caption and body roles.
      </p>
    </DocsArticle>
  );
}
