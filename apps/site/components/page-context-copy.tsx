"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { useIcons } from "@/lib/icon-context";
import { pageContextPayload } from "@/lib/page-context";
import { cn } from "@/lib/utils";

function categoryFor(pathname: string): string {
  if (pathname.startsWith("/docs/foundations/")) return "Foundation";
  if (pathname.startsWith("/docs/components/")) return "Component docs";
  if (pathname.startsWith("/docs/resources")) return "Resources";
  if (pathname.startsWith("/docs/registry")) return "Registry";
  if (pathname.startsWith("/docs")) return "Documentation";
  if (pathname.startsWith("/systems/")) return "System";
  if (pathname.startsWith("/systems")) return "Systems";
  if (pathname.startsWith("/patterns")) return "Patterns";
  if (pathname.startsWith("/implementation")) return "Implementation";
  if (pathname.startsWith("/research")) return "Research";
  return "Pilipinas Interface";
}

/** Reads the rendered page the way a builder agent would need it: title,
 *  lede, section outline, the code tokens in use, and first-party links.
 *  Everything comes from the live DOM, so the payload can never drift
 *  from the page it was copied on. */
function collectPageContext(extra?: string): string {
  const scope = document.querySelector("[data-toc-scope]") ?? document.body;

  const title =
    scope.querySelector("h1")?.textContent?.trim() ||
    document.title.replace(/ · Pilipinas Interface$/, "").trim() ||
    "Documentation";

  const article = scope.querySelector("article") ?? scope;
  const lede = article.querySelector("h1 + p")?.textContent?.trim() || undefined;

  const sections: string[] = [];
  for (const el of Array.from(scope.querySelectorAll<HTMLElement>("h2, h3"))) {
    if (el.hasAttribute("data-toc-ignore") || el.closest("[data-toc-ignore]")) continue;
    const text = el.textContent?.trim();
    if (text && !sections.includes(text)) sections.push(text);
  }

  const concepts: string[] = [];
  for (const el of Array.from(scope.querySelectorAll("code"))) {
    const text = el.textContent?.trim();
    if (text && text.length <= 40 && !concepts.includes(text)) concepts.push(text);
    if (concepts.length >= 24) break;
  }

  const links: { text: string; href: string }[] = [];
  const seen = new Set<string>();
  for (const a of Array.from(article.querySelectorAll<HTMLAnchorElement>("a[href^='/']"))) {
    const href = a.getAttribute("href") ?? "";
    if (!href || href.startsWith("#") || href === location.pathname || seen.has(href)) continue;
    const text = a.textContent?.trim();
    if (!text) continue;
    seen.add(href);
    links.push({ text, href });
    if (links.length >= 10) break;
  }

  return pageContextPayload({
    title,
    path: location.pathname,
    category: categoryFor(location.pathname),
    lede,
    sections,
    concepts,
    links,
    extra,
  });
}

/**
 * "Get page context" action for the docs rail. Copies a self-contained
 * brief of the current page (title, purpose, outline, concepts, related
 * docs, extra component context when provided, project conventions) for
 * pasting into a builder agent.
 */
export function PageContextCopy({
  extra,
  compact = false,
}: {
  /** Pre-built extra block appended after the page sections (component pages). */
  extra?: string;
  /** Rail-width button by default; compact drops the full-width stretch. */
  compact?: boolean;
}) {
  const icons = useIcons();
  const CheckIcon = icons.check;
  const CopyIcon = icons.copy;
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(collectPageContext(extra));
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        } catch {
          // clipboard unavailable — leave the state untouched
        }
      }}
      className={cn(
        "flex items-center gap-2 rounded-lg border border-neutral-200 px-3 py-2 text-left text-[12px] font-medium text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900/60 dark:hover:text-neutral-100",
        compact ? "w-auto" : "w-full"
      )}
      aria-label={copied ? "Page context copied" : "Copy page context for your agent"}
    >
      <span aria-hidden className="inline-flex shrink-0">
        {copied ? <CheckIcon size={14} strokeWidth={2} /> : <CopyIcon size={14} strokeWidth={2} />}
      </span>
      {copied ? "Copied" : "Get page context"}
    </button>
  );
}

/**
 * Floating Get page context button for foundation pages, which deliberately
 * carry no right rail. Secondary by design: same h-10 footprint and radius
 * as the Menu button at the opposite corner, but outlined surface with a quiet
 * shadow so it never competes with page content.
 */
export function PageContextFab() {
  const pathname = usePathname();
  const icons = useIcons();
  const CheckIcon = icons.check;
  const CopyIcon = icons.copy;
  const [copied, setCopied] = useState(false);

  if (!pathname.startsWith("/docs/foundations/")) return null;

  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(collectPageContext());
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        } catch {
          // clipboard unavailable — leave the state untouched
        }
      }}
      aria-label={copied ? "Page context copied" : "Copy page context for your agent"}
      className="fixed bottom-4 right-4 z-40 flex h-10 items-center gap-2 rounded-[var(--radius)] border border-neutral-200 bg-white px-3.5 text-[12px] font-medium text-neutral-700 shadow-surface-3 transition-[background-color,transform] duration-150 ease-out hover:bg-neutral-50 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] motion-safe:active:scale-[0.97] dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"
    >
      <span aria-hidden className="inline-flex shrink-0">
        {copied ? <CheckIcon size={14} strokeWidth={2} /> : <CopyIcon size={14} strokeWidth={2} />}
      </span>
      {copied ? "Copied" : "Get page context"}
    </button>
  );
}

