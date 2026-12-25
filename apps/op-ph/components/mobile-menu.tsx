"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { spring } from "@/lib/springs";

/**
 * Mobile navigation. The panel grows from the trigger with a spring and leaves
 * the same way. Reduced motion keeps the fade and drops the travel and scale.
 */
export function MobileMenu({
  items,
}: {
  items: readonly { readonly href: string; readonly label: string }[];
}) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <div
      className="relative lg:hidden"
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="op-mobile-nav"
        onClick={() => setOpen((value) => !value)}
        className="text-sm text-[var(--op-ink)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
      >
        {open ? "Close" : "Menu"}
      </button>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="op-mobile-nav"
            aria-label="OP PH sections, mobile"
            initial={{ opacity: 0, y: reduceMotion ? 0 : -8, scale: reduceMotion ? 1 : 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : -8, scale: reduceMotion ? 1 : 0.98 }}
            transition={spring.slow}
            style={{ transformOrigin: "top right" }}
            className="absolute right-0 top-full z-50 mt-3 flex w-64 flex-col gap-1 border border-[var(--op-line)] bg-[var(--op-paper)] p-4 shadow-[var(--shadow-4)]"
          >
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="px-2 py-2 text-sm outline-none transition-colors hover:bg-[var(--hover)] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                {item.label}
              </Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
