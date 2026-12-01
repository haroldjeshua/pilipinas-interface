"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "motion/react";

export interface EntryGridItem {
  name: string;
  description: string;
  /** Small line under the name. */
  descriptor?: string;
  href?: string;
  status?: "reference" | "in-progress" | "planned";
  /** Background image for the tile. User-supplied; decorative. */
  image?: string;
  /** Temporary gradient until sector images are supplied. */
  background?: string;
  /** Logo, flagship component or icon shown over the thumbnail. */
  mark?: ReactNode;
  /** Custom thumbnail when no image or mark is needed. */
  thumbnail?: ReactNode;
}

const STATUS: Record<string, { label: string; color: "blue" | "amber" | "gray"; variant: "solid" | "dot" }> = {
  reference: { label: "Reference", color: "gray", variant: "dot" },
  "in-progress": { label: "In progress", color: "amber", variant: "dot" },
  planned: { label: "Soon", color: "blue", variant: "solid" },
};

/** Reusable responsive gallery tile for directory indexes. Currently used by
 *  /systems; the Patterns index keeps its original layout. */
export function EntryGrid({ items, className }: { items: EntryGridItem[]; className?: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.ul
      initial={reduceMotion ? false : "hidden"}
      animate="visible"
      variants={{ visible: { transition: { staggerChildren: 0.075 } } }}
      className={cn("grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3", className)}
    >
      {items.map((item, index) => {
        const status = item.status ? STATUS[item.status] : undefined;
        const body = (
          <>
            <div
              aria-hidden
              style={item.background ? { background: item.background } : undefined}
              className="relative aspect-[1.12] overflow-hidden rounded-2xl bg-surface-2 transition-transform duration-300 group-hover:scale-[1.01] group-focus-visible:scale-[1.01]"
            >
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
              {status ? (
                <Badge size="compact" color={status.color} variant={status.variant} className="absolute right-3 top-3">
                  {status.label}
                </Badge>
              ) : null}
            </div>
            <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-1 border-t border-border pt-3">
              <p className="text-title font-medium text-foreground">{item.name}</p>
              {status ? <span className="text-caption text-muted-foreground">{status.label}</span> : null}
              {item.descriptor ? (
                <p className="col-span-2 font-mono text-caption text-muted-foreground">{item.descriptor}</p>
              ) : null}
              <p className="col-span-2 mt-1 max-w-[48ch] text-body leading-6 text-muted-foreground">{item.description}</p>
            </div>
          </>
        );
        return (
          <motion.li
            key={item.name}
            variants={{ hidden: { opacity: 0, y: reduceMotion ? 0 : 14 }, visible: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.32, ease: [0.23, 1, 0.32, 1], delay: index * 0.015 }}
          >
            {item.href ? (
              <Link
                href={item.href}
                className="group block outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                {body}
              </Link>
            ) : (
              <div>{body}</div>
            )}
          </motion.li>
        );
      })}
    </motion.ul>
  );
}
