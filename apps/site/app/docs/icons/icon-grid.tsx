"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { useIcons, type IconName } from "@/lib/icon-context";

/** Searchable slot map. Clicking a tile copies the expression a component
 *  would use, so the gallery is useful while writing code, not just browsing. */
const SIZES = [16, 24, 32] as const;

export function IconGrid() {
  const icons = useIcons();
  const [query, setQuery] = useState("");
  const [size, setSize] = useState<(typeof SIZES)[number]>(24);
  const [copied, setCopied] = useState<string | null>(null);

  const entries = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return (Object.entries(icons) as [IconName, (typeof icons)[IconName]][]).filter(
      ([name]) => !needle || name.includes(needle)
    );
  }, [icons, query]);

  function copy(name: IconName) {
    try {
      void navigator.clipboard?.writeText(`icons.${name}`);
    } catch {
      // the slot name is visible on the tile, so this is only a convenience
    }
    setCopied(name);
  }

  return (
    <div className="not-typeset my-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Input
          aria-label="Filter icon slots"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Filter slots by name…"
          className="max-w-sm"
        />
        <fieldset className="flex items-center gap-2">
          <legend className="sr-only">Glyph size</legend>
          <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-400">
            Size
          </span>
          {SIZES.map((value) => (
            <label key={value} className="relative cursor-pointer">
              <input
                type="radio"
                name="docs-icon-size"
                value={value}
                checked={size === value}
                onChange={() => setSize(value)}
                className="peer sr-only"
              />
              <span
                className={`inline-flex h-8 min-w-12 items-center justify-center rounded-md border px-2 font-mono text-[11px] transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.96] peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--focus-ring)] ${
                  size === value
                    ? "border-neutral-900 bg-neutral-900 text-neutral-50 dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900"
                    : "border-neutral-200 text-neutral-600 hover:bg-[var(--hover)] dark:border-neutral-700 dark:text-neutral-400"
                }`}
              >
                {value}
              </span>
            </label>
          ))}
        </fieldset>
        <p className="font-mono text-[11px] text-neutral-400" aria-live="polite">
          {copied ? `Copied icons.${copied}` : `${entries.length} slots`}
        </p>
      </div>

      {entries.length === 0 ? (
        <p className="rounded-xl border border-dashed border-neutral-300 p-8 text-center text-[13px] text-neutral-500 dark:border-neutral-700">
          No slot matches &ldquo;{query}&rdquo;.
        </p>
      ) : (
        <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
          {entries.map(([name, Icon]) => (
            <li key={name}>
              <button
                type="button"
                onClick={() => copy(name)}
                title={`Copy icons.${name}`}
                className="flex h-32 w-full flex-col items-center justify-center gap-3 rounded-xl border border-neutral-200 transition-[background-color,transform] duration-150 ease-out active:scale-[0.98] hover:bg-[var(--hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:border-neutral-800"
              >
                <Icon size={size} strokeWidth={1.5} aria-hidden />
                <span className="max-w-full truncate px-2 font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
                  {name}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
