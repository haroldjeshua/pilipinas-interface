"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Input } from "@/components/ui/input";
import { spring } from "@/lib/springs";
import { SEARCH_INDEX, matchesEntry, type SearchEntry } from "@/lib/search-index";

/**
 * Command palette for the site. Opens from the header Search button or with
 * Ctrl/Cmd+K. Arrow keys move through grouped results, Enter opens, Escape
 * closes. Reduced motion keeps the fade and drops travel and scale.
 */
export function SearchCommand() {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo<SearchEntry[]>(() => {
    const trimmed = query.trim();
    if (!trimmed) return [...SEARCH_INDEX].slice(0, 8);
    return SEARCH_INDEX.filter((entry) => matchesEntry(entry, trimmed)).slice(0, 10);
  }, [query]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, []);

  const openPalette = useCallback(() => {
    setOpen(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const select = useCallback(
    (entry: SearchEntry) => {
      close();
      if (entry.external) {
        window.open(entry.href, "_blank", "noopener,noreferrer");
      } else {
        router.push(entry.href);
      }
    },
    [close, router],
  );

  const onListKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((value) => Math.min(value + 1, results.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((value) => Math.max(value - 1, 0));
    } else if (event.key === "Enter") {
      const entry = results[activeIndex];
      if (entry) {
        event.preventDefault();
        select(entry);
      }
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={openPalette}
        aria-haspopup="dialog"
        className="flex items-center gap-2 text-[13px] text-[var(--op-graphite)] outline-none transition-colors duration-150 hover:text-[var(--op-ink)] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
      >
        <span aria-hidden>⌕</span>
        <span>Search</span>
        <kbd
          data-op-mono
          className="hidden border border-[var(--op-line)] px-1.5 py-0.5 text-[9px] text-[var(--op-graphite)] sm:inline-block"
        >
          Ctrl K
        </kbd>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0.1 : 0.16 }}
            className="fixed inset-0 z-[70] flex items-start justify-center bg-[rgba(21,21,21,0.45)] px-4 pt-[12vh]"
            onMouseDown={close}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Search the site"
              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : 10,
                scale: reduceMotion ? 1 : 0.98,
              }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{
                opacity: 0,
                y: reduceMotion ? 0 : 10,
                scale: reduceMotion ? 1 : 0.98,
              }}
              transition={spring.slow}
              style={{ transformOrigin: "center top" }}
              className="w-full max-w-xl border border-[var(--op-line)] bg-[var(--op-paper)] shadow-[var(--shadow-8)]"
              onMouseDown={(event) => event.stopPropagation()}
              onKeyDown={onListKeyDown}
            >
              <div className="border-b border-[var(--op-line)] px-4 py-3">
                <label htmlFor="op-command-search" className="sr-only">
                  Search pages, announcements and issuances
                </label>
                <Input
                  ref={inputRef}
                  id="op-command-search"
                  type="search"
                  role="combobox"
                  aria-expanded={results.length > 0}
                  aria-controls="op-command-results"
                  aria-activedescendant={
                    results[activeIndex]
                      ? `op-command-result-${activeIndex}`
                      : undefined
                  }
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setActiveIndex(0);
                  }}
                  placeholder="Search pages, announcements, issuances"
                  className="text-base sm:text-sm"
                  autoComplete="off"
                />
              </div>

              <p aria-live="polite" className="sr-only">
                {query.trim()
                  ? `${results.length} ${results.length === 1 ? "result" : "results"}`
                  : ""}
              </p>

              {results.length > 0 ? (
                <ul
                  id="op-command-results"
                  role="listbox"
                  aria-label="Search results"
                  className="m-0 max-h-[46vh] list-none overflow-y-auto p-1.5"
                >
                  {results.map((entry, index) => (
                    <li
                      key={`${entry.title}-${entry.href}`}
                      id={`op-command-result-${index}`}
                      role="option"
                      aria-selected={index === activeIndex}
                    >
                      <button
                        type="button"
                        tabIndex={-1}
                        onMouseEnter={() => setActiveIndex(index)}
                        onClick={() => select(entry)}
                        className={`flex w-full items-baseline justify-between gap-6 px-3 py-2.5 text-left outline-none transition-colors duration-150 ${
                          index === activeIndex
                            ? "bg-[var(--op-archive)]"
                            : "bg-transparent"
                        }`}
                      >
                        <span>
                          <span data-op-display className="block text-lg leading-snug">
                            {entry.title}
                          </span>
                          <span className="mt-0.5 block font-serif text-sm text-[var(--op-graphite)]">
                            {entry.note}
                          </span>
                        </span>
                        <span
                          data-op-mono
                          className="shrink-0 text-[9px] tracking-[0.06em] text-[var(--op-graphite)]"
                        >
                          {entry.group.toUpperCase()}
                          {entry.external ? " · EXTERNAL" : ""}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-4 py-6 font-serif text-base text-[var(--op-graphite)]">
                  No matches. Try a document number.
                </p>
              )}

              <div className="flex items-center justify-between border-t border-[var(--op-line)] px-4 py-2.5">
                <p data-op-mono className="text-[9px] text-[var(--op-graphite)]">
                  ↑↓ to move · Enter to open · Esc to close
                </p>
                <p data-op-mono className="text-[9px] text-[var(--op-graphite)]">
                  THIS SITE ONLY
                </p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
