"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { usePathname } from "next/navigation";

// React defers passive effects while the window paints nothing (an occluded
// pane or a hidden tab). Layout effects flush synchronously at commit, which
// keeps the scan reliable; on the server it falls back to useEffect.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

function slugify(text: string): string {
  const slug = text
    .toLowerCase()
    .trim()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 64);
  return slug || "section";
}

function scanScope(): TocItem[] {
  const scope = document.querySelector("[data-toc-scope]");
  if (!scope) return [];
  const counter = new Map<string, number>();
  const entries: TocItem[] = [];
  for (const el of Array.from(scope.querySelectorAll<HTMLElement>("h2, h3"))) {
    // Specimen headings inside a documentation demo are examples, not page
    // navigation. Let authors opt them out of the rail.
    if (el.hasAttribute("data-toc-ignore") || el.closest("[data-toc-ignore]")) continue;
    const text = (el.textContent ?? "").trim();
    if (!text) continue;
    let id = el.id;
    if (!id) {
      const base = slugify(text);
      const seen = counter.get(base) ?? 0;
      counter.set(base, seen + 1);
      id = seen === 0 ? base : `${base}-${seen}`;
      el.id = id;
    }
    el.style.scrollMarginTop = "4rem";
    entries.push({ id, text, level: el.tagName === "H3" ? 3 : 2 });
  }
  return entries;
}

/**
 * Right-rail "On this page" for long-form pages.
 *
 * Two modes:
 *  - `items` provided (dossiers): rail renders server-side; client only tracks scroll.
 *  - `items` omitted (docs pages): headings are scanned on mount — SSR renders nothing.
 *
 * Scroll spy uses a capture-phase scroll listener so it works both for window
 * scroll and nested scroll containers like the docs shell.
 */
export function OnThisPage({ items: itemsProp }: { items?: TocItem[] }) {
  const pathname = usePathname();
  const [scanned, setScanned] = useState<TocItem[] | null>(itemsProp ? [] : null);
  const [active, setActive] = useState<string | null>(itemsProp?.[0]?.id ?? null);

  useIsoLayoutEffect(() => {
    const items = itemsProp ?? scanScope();
    // Scan happens synchronously at commit; the lint escape hatch is real
    // here because it must not cascade into a second paint.
    if (!itemsProp) setScanned(items);
    if (items.length === 0) return;

    let ticking = 0;
    const update = () => {
      ticking = 0;
      let current: string | null = null;
      for (const entry of items) {
        const el = document.getElementById(entry.id);
        if (el && el.getBoundingClientRect().top <= 96) current = entry.id;
      }
      setActive(current ?? items[0]?.id ?? null);
    };
    const onScroll = () => {
      if (!ticking) ticking = requestAnimationFrame(update);
    };

    document.addEventListener("scroll", onScroll, true);
    update();
    return () => {
      document.removeEventListener("scroll", onScroll, true);
      if (ticking) cancelAnimationFrame(ticking);
    };
    // Re-scan on navigation: a persistent rail instance must not keep the
    // previous page's headings (or an empty scan from mounting too early).
  }, [pathname]);

  const items = itemsProp ?? scanned;
  // Docs articles only: the rail shows on /docs/components/*. Indices and
  // foundations are short enough to scan without one. Dossiers pass items.
  const allowed = itemsProp !== undefined || pathname.startsWith("/docs/components/");
  if (!allowed || !items || items.length === 0) return null;

  return (
    <nav
      aria-label="On this page"
      className="block w-full"
    >
      <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-neutral-400 dark:text-neutral-500">
        On this page
      </p>
      <ul className="mt-3 border-l border-neutral-200 dark:border-neutral-800">
        {items.map((item) => {
          const isActive = active === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  setActive(item.id);
                  document
                    .getElementById(item.id)
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  history.replaceState(null, "", `#${item.id}`);
                }}
                className={`-ml-px block border-l-2 py-1 text-[12px] leading-5 transition-colors ${
                  item.level === 3 ? "pl-6" : "pl-4"
                } ${
                  isActive
                    ? "border-neutral-900 font-medium text-neutral-900 dark:border-neutral-100 dark:text-neutral-100"
                    : "border-transparent text-neutral-500 hover:border-neutral-300 hover:text-neutral-900 dark:hover:text-neutral-400 dark:hover:text-neutral-100"
                }`}
              >
                {item.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
