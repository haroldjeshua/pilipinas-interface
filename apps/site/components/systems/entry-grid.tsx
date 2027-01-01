"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { nestedRadius } from "@/lib/shape-context";

export interface EntryAction {
  label: string;
  href: string;
}

export interface EntryGridItem {
  name: string;
  /** Small line under the name. */
  descriptor?: string;
  /** Concise supporting introduction shown below the media. */
  description?: string;
  href?: string;
  status?: "active" | "coming-soon" | "reference" | "in-progress" | "planned";
  /** Contextual photograph; kept local and optimized. */
  image?: string;
  /** Accessible description for contextual imagery (empty when decorative). */
  imageAlt?: string;
  /** Optional image positioning / treatment. */
  imageClassName?: string;
  /** Temporary gradient until a sector supplies a photograph. */
  background?: string;
  /** Institutional mark positioned in the upper-right of the composition. */
  mark?: ReactNode;
  /** Custom thumbnail when no photograph is available. */
  thumbnail?: ReactNode;
  /** Faux window centered over the photographic media. */
  window?: ReactNode;
  /** Distinct destinations, e.g. system entry and implementation. */
  actions?: EntryAction[];
}

// Solid badges keep foreground text on a tinted fill, so they stay readable
// over the light photographic regions in both themes.
const STATUS: Record<string, { label: string; color: "blue" | "amber" | "gray" }> = {
  active: { label: "In design", color: "amber" },
  "coming-soon": { label: "Coming soon", color: "gray" },
  reference: { label: "Reference", color: "gray" },
  "in-progress": { label: "In progress", color: "amber" },
  planned: { label: "Soon", color: "blue" },
};

/** Editorial gallery card for /systems.
 *
 * Composition: outer paper shell → name + institutional mark → nested
 * photographic region with a centered faux window → concise
 * introduction → distinct destinations. Cards share fixed media and mark
 * proportions so every row aligns. The entrance travels from southeast to
 * northwest, with no extra interaction layer over the card.
 */
function EntryCard({ item }: { item: EntryGridItem }) {
  const status = item.status ? STATUS[item.status] : undefined;
  const disabled = !item.href && !item.actions?.length;
  // R = r + d: 24px outer container radius, 16px inset, 8px inner radius.
  const outerRadius = 24;
  const inset = 16;
  const innerRadius = nestedRadius(outerRadius, inset);
  const outerShapeClass = "rounded-3xl";
  const innerShapeClass = "rounded-lg";

  return (
    <article
      className={cn(
        "relative flex h-full flex-col bg-[var(--card)] p-4 ring-1 ring-black/[0.04] dark:ring-white/[0.06]",
        outerShapeClass
      )}
    >
      {/* Top row: fixed height so every card's media starts on the same line. */}
      <div className="flex min-h-16 items-start justify-between gap-4 px-2 pb-3 pt-1">
        <div className="flex min-w-0 flex-col justify-center">
          <h2 className="text-title font-semibold leading-6 tracking-[-0.01em] text-foreground">
            {item.href ? (
              <Link
                href={item.href}
                className="outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                {item.name}
              </Link>
            ) : (
              <span aria-disabled={disabled ? "true" : undefined}>{item.name}</span>
            )}
          </h2>
          {item.descriptor ? (
            <p className="mt-1 line-clamp-2 text-caption leading-4 text-muted-foreground">
              {item.descriptor}
            </p>
          ) : null}
        </div>
        {/* Fixed 56×56 slot keeps institutional marks aligned regardless of natural ratio. */}
        {item.mark ? (
          <div className="flex h-14 max-w-[min(12rem,42%)] shrink-0 items-center justify-end">
            {item.mark}
          </div>
        ) : (
          // No verified mark supplied yet: a quiet silhouette placeholder in
          // the same slot, so the row never reads as a missing image.
          <div
            aria-hidden
            className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-2)] ring-1 ring-black/[0.05] dark:ring-white/[0.08]"
          >
            <span className="size-6 rounded-full bg-neutral-300/80 dark:bg-neutral-700" />
          </div>
        )}
      </div>

      {/* Nested photographic region: fixed aspect ratio on every card. */}
      <div
        style={{ borderRadius: innerRadius }}
        className={cn(
          "relative aspect-[4/3] w-full overflow-hidden bg-surface-2",
          innerShapeClass
        )}
      >
        {item.image ? (
          <>
            <Image
              src={item.image}
              alt={item.imageAlt ?? ""}
              fill
              unoptimized
              loading="eager"
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
              className={cn(
                "object-cover",
                disabled && "scale-[1.02] opacity-75 saturate-50 blur-[1px]",
                item.imageClassName
              )}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent dark:from-black/35"
            />
            {/* Subtle overlay so the centered window reads clearly over the photo. */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[var(--surface-0)]/25 backdrop-blur-[1px] dark:bg-black/35"
            />
          </>
        ) : item.thumbnail ? (
          <div className={cn("size-full", disabled && "opacity-75 saturate-50 blur-[1px]")}>
            {item.thumbnail}
          </div>
        ) : (
          <div
            aria-hidden
            style={item.background ? { background: item.background } : undefined}
            className="size-full"
          />
        )}

        {/* Centered faux window over the media, grounded by the overlay. */}
        {item.window ? (
          <div className="absolute inset-0 flex items-center justify-center p-3">
            {item.window}
          </div>
        ) : null}

        {status ? (
          <Badge
            size="compact"
            color={status.color}
            variant="solid"
            className="absolute bottom-3 right-3"
          >
            {status.label}
          </Badge>
        ) : null}
      </div>

      {/* Supporting introduction + aligned action footer. */}
      <div className="flex flex-1 flex-col justify-between gap-5 px-2 pb-2 pt-5">
        <p className="text-body leading-6 text-muted-foreground">
          {item.description}
        </p>
        {item.actions?.length ? (
          <div className="-ml-2 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-border pt-3">
            {item.actions.map((action) => (
              <Link
                key={action.label}
                href={action.href}
                className="group inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-[13px] font-medium text-foreground transition-colors duration-100 hover:bg-[var(--hover)] active:bg-[var(--active)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                {action.label}
                <span
                  aria-hidden
                  className="text-[13px] leading-none text-muted-foreground transition-colors duration-100 group-hover:text-foreground"
                >
                  →
                </span>
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}

/** Reusable responsive gallery for directory indexes. Currently used by
 *  /systems; the Patterns index keeps its original layout. */
export function EntryGrid({ items, className }: { items: EntryGridItem[]; className?: string }) {
  const reduceMotion = !!useReducedMotion();
  return (
    <motion.ul
      initial={reduceMotion ? false : "hidden"}
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.05, delayChildren: 0.04 } },
      }}
      className={cn("grid grid-cols-1 gap-6 sm:grid-cols-2", className)}
    >
      {items.map((item) => (
        <motion.li
          key={item.name}
          // Southeast-to-northwest entrance: the card settles up and left from
          // its own bottom-right corner, with no extra click interaction.
          style={{ transformOrigin: "bottom right" }}
          variants={{
            hidden: { opacity: 0, x: reduceMotion ? 0 : 20, y: reduceMotion ? 0 : 20 },
            visible: {
              opacity: 1,
              x: 0,
              y: 0,
              transition: { duration: 0.26, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          className="min-w-0"
        >
          <EntryCard item={item} />
        </motion.li>
      ))}
    </motion.ul>
  );
}
