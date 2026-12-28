"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { spring } from "@/lib/springs";

export interface RoadmapMilestone {
  title: string;
  body: string;
  state: "done" | "now" | "next" | "later";
  href?: string;
  hrefLabel?: string;
}

const STATE_LABEL: Record<RoadmapMilestone["state"], string> = {
  done: "Released",
  now: "In progress",
  next: "Next",
  later: "Later",
};

/**
 * In-house lifeline timeline, inspired by the genre (a stroked line with
 * nodes that resolves as you travel it) but drawn in this system's own
 * tokens and restraint: one vertical rule, filled nodes behind it, a ring
 * for now, hollow nodes ahead. Motion only reveals; reduced motion renders
 * the finished line immediately.
 */
export function RoadmapLifeline({ milestones }: { milestones: readonly RoadmapMilestone[] }) {
  const reduce = useReducedMotion();
  return (
    <ol className="relative m-0 flex list-none flex-col p-0">
      <span
        aria-hidden
        className="absolute bottom-3 left-[9px] top-3 w-px bg-neutral-200 dark:bg-neutral-800"
      />
      {milestones.map((milestone, index) => (
        <motion.li
          key={milestone.title}
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ ...spring.slow, delay: reduce ? 0 : index * 0.04 }}
          className="relative flex gap-5 pb-10 last:pb-1"
        >
          <span
            aria-hidden
            className={cn(
              "relative z-10 mt-1 size-[19px] shrink-0 rounded-full border-2",
              milestone.state === "done" &&
                "border-neutral-900 bg-neutral-900 dark:border-neutral-100 dark:bg-neutral-100",
              milestone.state === "now" &&
                "border-[var(--focus-ring)] bg-[var(--surface-1)] shadow-[0_0_0_4px_color-mix(in_oklab,var(--focus-ring)_22%,transparent)]",
              (milestone.state === "next" || milestone.state === "later") &&
                "border-neutral-300 bg-[var(--surface-1)] dark:border-neutral-600",
            )}
          />
          <div className="min-w-0">
            <p className="m-0 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-[15px] font-semibold text-neutral-900 dark:text-neutral-50">
                {milestone.title}
              </span>
              <span
                className={cn(
                  "font-mono text-[10px] uppercase tracking-[0.14em]",
                  milestone.state === "now"
                    ? "text-[var(--focus-ring)]"
                    : "text-neutral-400 dark:text-neutral-500",
                )}
              >
                {STATE_LABEL[milestone.state]}
              </span>
            </p>
            <p className="m-0 mt-1.5 max-w-[62ch] text-[13px] leading-5 text-neutral-600 dark:text-neutral-300">
              {milestone.body}
            </p>
            {milestone.href ? (
              <a
                href={milestone.href}
                className="mt-2 inline-block text-[13px] font-medium text-neutral-900 underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:text-neutral-100"
              >
                {milestone.hrefLabel ?? "Learn more"}
              </a>
            ) : null}
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
