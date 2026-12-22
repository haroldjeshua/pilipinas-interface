import type { Metadata } from "next";
import { ComponentArticle } from "@/components/component-article";
import { NotFoundPanel } from "@/components/not-found-panel";

export const metadata: Metadata = { title: "Not Found" };

export default function NotFoundPage() {
  return (
    <ComponentArticle slug="not-found" title="Not Found"
      lede="The 404 page: one sentence of what happened, one of why, and the two ways out. Rendered live below at page scale, not as a screenshot."
    >
      <div className="not-typeset my-5 overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
        <div className="flex min-h-[380px] items-center justify-center bg-[var(--surface-1)] py-16">
          <NotFoundPanel />
        </div>
        <p className="m-0 border-t border-neutral-200 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400 dark:border-neutral-800 dark:text-neutral-500">
          app/not-found.tsx · live route
        </p>
      </div>

      <h2>Availability</h2>
      <p>
        Site-level, not a registry item. A 404 page is an application shell decision: it depends on
        your routes, your navigation and your voice. The panel below is one file,{" "}
        <code>components/not-found-panel.tsx</code>, rendered by <code>app/not-found.tsx</code> and
        by this page, so the documented version is the shipped one. Copy it and change the copy.
        The <a href="/docs/components/button">Button</a> and{" "}
        <a href="/docs/components/empty-state">Empty State</a> it builds from install today.
      </p>

      <h2>Composition</h2>
      <p>
        A <code>LogoMark</code> for identity, a monospace <code>404</code> status, one display
        headline, one line of explanation, and two actions: the primary way back (home) and the
        secondary one (docs). No search field, no sitemap dump, no apology paragraph.
      </p>

      <h2>Behavior and states</h2>
      <p>
        Next renders it for any unmatched route under the root layout, including unknown{" "}
        <code>/docs/*</code> paths. It returns the real 404 status, so crawlers do not index it as
        content. It is intentionally static: no client JS beyond the buttons, and it renders in one
        pass.
      </p>

      <h2>Accessibility</h2>
      <p>
        One <code>h1</code> states the outcome in plain words, and both actions are real links, so
        keyboard, screen reader and middle-click all work. The heading uses balanced wrapping to
        avoid a lone word on the second line at narrow widths.
      </p>

      <h2>Responsive</h2>
      <p>
        Centered column at every width. The headline steps from 34px to 44px at <code>sm</code>,
        and the action row wraps below that. It fills the viewport height on the real route, and a
        fixed minimum inside this page.
      </p>

      <h2>Related</h2>
      <p>
        <a href="/docs/components/empty-state">Empty State</a> covers empty regions inside a
        working screen, where this page covers a missing one.
      </p>
    </ComponentArticle>
  );
}
