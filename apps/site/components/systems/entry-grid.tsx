"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "motion/react";

export interface EntryGridItem {
  name: string;
  /** Small line under the name. */
  descriptor?: string;
  href?: string;
  status?: "active" | "coming-soon" | "reference" | "in-progress" | "planned";
  /** Background image for the tile. User-supplied; decorative. */
  image?: string;
  /** Temporary gradient until sector images are supplied. */
  background?: string;
  /** Logo, flagship component or icon shown over the thumbnail. */
  mark?: ReactNode;
  /** Custom thumbnail when no image or mark is needed. */
  thumbnail?: ReactNode;
}

// Solid badges keep foreground text on a tinted fill, so they stay readable
// over the light sector thumbnails in both themes. The dot variant has no fill
// and would sit white-on-light in dark mode.
const STATUS: Record<string, { label: string; color: "blue" | "amber" | "gray" }> = {
  active: { label: "Flagship · In design", color: "amber" },
  "coming-soon": { label: "Coming soon", color: "gray" },
  reference: { label: "Reference", color: "gray" },
  "in-progress": { label: "In progress", color: "amber" },
  planned: { label: "Soon", color: "blue" },
};

/** Reusable responsive gallery tile for directory indexes. Currently used by
 *  /systems; the Patterns index keeps its original layout. */
export function EntryGrid({ items, className }: { items: EntryGridItem[]; className?: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.ul
      initial={reduceMotion ? false : "hidden"}
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.05, delayChildren: 0.04 } },
      }}
      className={cn("grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3", className)}
    >
      {items.map((item) => {
        const status = item.status ? STATUS[item.status] : undefined;
        const disabled = !item.href;
        const body = (
          <>
            <div
              aria-hidden
              style={item.background ? { background: item.background } : undefined}
              className="relative aspect-[7/5] overflow-hidden rounded-2xl bg-surface-2 transition-transform duration-200 motion-safe:group-hover:scale-[1.01] motion-safe:group-focus-visible:scale-[1.01]"
            >
              {/* Disabled previews sit behind glass: blurred and muted, while
                  the status badge below stays crisp. Scale hides the blur fringe. */}
              <div className={`absolute inset-0 ${disabled ? "scale-[1.04] opacity-70 saturate-50 blur-[2px]" : ""}`}>
                {item.image ? (
                  <Image src={item.image} alt="" fill unoptimized sizes="(max-width: 640px) 100vw, 25vw" className="object-cover" />
                ) : item.thumbnail ? (
                  item.thumbnail
                ) : (
                  <div className="flex size-full items-center justify-center text-muted-foreground">
                    {item.mark}
                  </div>
                )}
                {item.image && item.mark ? (
                  <div className="absolute inset-0 flex items-center justify-center">{item.mark}</div>
                ) : null}
              </div>
              {status ? (
                <Badge size="compact" color={status.color} variant="solid" className="absolute right-3 top-3">
                  {status.label}
                </Badge>
              ) : null}
            </div>
            {/* Caption sits below the tile, outside any box: plain title and a
                muted descriptor line, structured by whitespace alone. */}
            <div className="mt-5">
              <p className="text-title font-semibold text-foreground">{item.name}</p>
              {item.descriptor ? (
                <p className="mt-1 text-body text-muted-foreground">{item.descriptor}</p>
              ) : null}
            </div>
          </>
        );
        return (
          <motion.li
            key={item.name}
            variants={{
              hidden: { opacity: 0, y: reduceMotion ? 0 : 8 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.26, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          >
            {item.href ? (
              <Link
                href={item.href}
                className="group block outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                {body}
              </Link>
            ) : (
              <div aria-disabled="true" data-disabled className="cursor-not-allowed">
                {body}
              </div>
            )}
          </motion.li>
        );
      })}
    </motion.ul>
  );
}
