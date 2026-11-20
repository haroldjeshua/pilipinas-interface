"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { spring } from "@/lib/springs";

const BEHAVIORS = ["reveal", "swap"] as const;
type Behavior = (typeof BEHAVIORS)[number];

/** One replayable example. It reads the shared spring tiers and drops movement
 *  when the person prefers reduced motion, keeping only the opacity cue. */
export function MotionLab() {
  const [behavior, setBehavior] = useState<Behavior>("reveal");
  const [cycle, setCycle] = useState(0);
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <div className="not-typeset my-5 overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 p-4 dark:border-neutral-800">
        <fieldset className="flex flex-wrap gap-1.5">
          <legend className="sr-only">Behavior</legend>
          {BEHAVIORS.map((value) => (
            <Button
              key={value}
              size="compact"
              variant={behavior === value ? "primary" : "tertiary"}
              aria-pressed={behavior === value}
              onClick={() => setBehavior(value)}
            >
              {value}
            </Button>
          ))}
        </fieldset>
        <Button size="compact" variant="secondary" onClick={() => setCycle((n) => n + 1)}>
          Replay
        </Button>
      </div>

      <div className="min-h-32 bg-neutral-50 p-5 dark:bg-neutral-900/30">
        <motion.div
          key={`${behavior}-${cycle}`}
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: behavior === "reveal" ? 8 : 0, scale: behavior === "swap" ? 0.97 : 1, filter: behavior === "swap" ? "blur(2px)" : "blur(0px)" }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          transition={
            reduceMotion
              ? { duration: 0.12 }
              : {
                  opacity: { duration: 0.12 },
                  filter: { duration: 0.16 },
                  y: spring.moderate,
                  scale: spring.moderate,
                }
          }
          className="flex items-center justify-between gap-3"
        >
          <span className="text-[13px] text-neutral-800 dark:text-neutral-200">
            {behavior === "reveal"
              ? "Your documents are being checked. This usually takes a few days."
              : "Reference 2026-0271-8891 is ready to copy."}
          </span>
          <Badge color="gray" variant="dot">
            {behavior === "reveal" ? "In review" : "Ready"}
          </Badge>
        </motion.div>
      </div>

      <div className="flex flex-wrap justify-between gap-2 border-t border-neutral-200 px-4 py-3 font-mono text-[10px] text-neutral-400 dark:border-neutral-800">
        <span>spring.moderate · {spring.moderate.duration}s · exit {spring.moderate.exit.duration}s</span>
        <span>reduced motion: {reduceMotion ? "on" : "off"}</span>
      </div>
    </div>
  );
}
