import type { Metadata } from "next";
import { ComponentArticle, ComponentSpecimen } from "@/components/component-article";
import {
  BreadcrumbDefaultDemo,
  BreadcrumbPlainDemo,
  BreadcrumbWithIconDemo,
  BreadcrumbCustomSeparatorDemo,
  BreadcrumbEllipsisDemo,
  BreadcrumbCompactSizeDemo,
  BreadcrumbDocsShellDemo,
} from "./demo";

export const metadata: Metadata = {
  title: "Breadcrumb",
};

export default function BreadcrumbPage() {
  return (
    <ComponentArticle
      slug="breadcrumb"
      title="Breadcrumb"
      previewLabel="Trail"
      lede="A trail of links to the current page. Ancestor crumbs stay navigable, the current page reads as location, and long paths can collapse without losing context."
    >
      <BreadcrumbDefaultDemo />

      <h2 id="variant">Variant</h2>
      <ComponentSpecimen
        code={`<Breadcrumb variant="plain">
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
</Breadcrumb>`}
      >
        <BreadcrumbPlainDemo />
      </ComponentSpecimen>
      <p>
        <code>variant="default"</code> (the default) glides a fluid hover highlight across crumbs.
        <code>variant="plain"</code> keeps the trail text-only and underlines on hover.
      </p>

      <h2 id="icon">Icon</h2>
      <ComponentSpecimen
        code={`const icons = useIcons();
const HomeIcon = icons.home;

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
</Breadcrumb>`}
      >
        <BreadcrumbWithIconDemo />
      </ComponentSpecimen>
      <p>
        A crumb can lead with an icon; the icon is inside the crumb's link, and the link keeps
        an accessible label for the icon-only step.
      </p>

      <h2 id="separator">Separator</h2>
      <ComponentSpecimen
        code={`<Breadcrumb separator={<Slash />}>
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
</Breadcrumb>`}
      >
        <BreadcrumbCustomSeparatorDemo />
      </ComponentSpecimen>
      <p>
        <code>separator</code> replaces the default chevron on every crumb but the last, or
        pass <code>null</code> to drop the separators.
      </p>

      <h2 id="ellipsis">Collapsed middle</h2>
      <ComponentSpecimen
        code={`<Breadcrumb>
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
</Breadcrumb>`}
      >
        <BreadcrumbEllipsisDemo />
      </ComponentSpecimen>
      <p>
        The ellipsis stands for hidden steps; the button is named "Show hidden steps" unless an
        aria-label is passed.
      </p>

      <h2 id="size">Size</h2>
      <ComponentSpecimen
        code={`<Breadcrumb size="compact">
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
</Breadcrumb>`}
      >
        <BreadcrumbCompactSizeDemo />
      </ComponentSpecimen>
      <p>
        <code>size="compact"</code> pins crumbs to 24px rows; omit it to follow the surrounding
        size context.
      </p>

      <h2 id="docs-shell">Docs shell context</h2>
      <ComponentSpecimen
        code={`<motion.button
  type="button"
  aria-label="Show sidebar"
  className="fixed left-4 top-4 z-50 flex h-10 items-center gap-2 rounded-[var(--radius)] border border-neutral-200 bg-white px-3 shadow-[var(--shadow-3)] transition-colors hover:bg-[var(--surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:border-neutral-800 dark:bg-[var(--surface-2)]"
>
  <LogoMark size={16} />
  <span className="text-[12px] font-semibold text-neutral-800 dark:text-neutral-100">Docs</span>
  <span aria-hidden="true" className="text-neutral-300 dark:text-neutral-600">/</span>
  <span className="text-[12px] text-neutral-500 dark:text-neutral-400">Breadcrumb</span>
</motion.button>`}
      >
        <BreadcrumbDocsShellDemo />
      </ComponentSpecimen>
      <p>
        The docs shell uses this compact location trigger to show the current page and reopen
        the sidebar on small screens.
      </p>

      <h2>Composition</h2>
      <p>
        <code>Breadcrumb</code> contains a <code>BreadcrumbList</code> of{" "}
        <code>BreadcrumbItem</code>s. Use <code>BreadcrumbLink</code> for navigable ancestors,
        <code>BreadcrumbButton</code> for in-app actions, <code>BreadcrumbPage</code> for the
        current page and <code>BreadcrumbEllipsis</code> for the collapsed segment. Separators
        are rendered for you.
      </p>

      <h2>Props</h2>
      <ul>
        <li><code>variant</code>; <code>default</code> (fluid hover highlight) or <code>plain</code> (text-only, underline on hover).</li>
        <li><code>size</code>; <code>default</code> or <code>compact</code>. Omit to follow the surrounding size context.</li>
        <li><code>separator</code>; replaces the default divider node, or pass <code>null</code> to hide separators.</li>
      </ul>

      <h2>Related</h2>
      <p>
        Built on the neutral ink and hover washes in <a href="/docs/foundations/colors">Colors</a>; labels use
        the <a href="/docs/foundations/typography">Typography</a> caption and body roles.
      </p>
    </ComponentArticle>
  );
}
