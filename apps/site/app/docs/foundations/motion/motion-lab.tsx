"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LabChip, LabField, LabFrame, LabReadout, LabToolbar } from "@/components/docs-lab";
import { spring } from "@/lib/springs";

const BEHAVIORS = ["reveal", "swap"] as const;
type Behavior = (typeof BEHAVIORS)[number];
const TIERS = ["fast", "moderate", "slow"] as const;
type Tier = (typeof TIERS)[number];

/** One instrumented replay. The tier and the reduced-motion setting both come
 *  from the same sources the components use, not from a second timing system. */
export function MotionLab() {
  const [behavior, setBehavior] = useState<Behavior>("reveal");
  const [tier, setTier] = useState<Tier>("moderate");
  const [cycle, setCycle] = useState(0);
  const reduceMotion = useReducedMotion() ?? false;
  const timing = spring[tier];

  return (
    <LabFrame>
      <LabToolbar>
        <LabField label="Behavior">
          {BEHAVIORS.map((value) => (
            <LabChip key={value} selected={behavior === value} onClick={() => setBehavior(value)}>
              {value.charAt(0).toUpperCase() + value.slice(1)}
            </LabChip>
          ))}
        </LabField>
        <LabField label="Tier">
          {TIERS.map((value) => (
            <LabChip key={value} selected={tier === value} onClick={() => setTier(value)}>
              {value.charAt(0).toUpperCase() + value.slice(1)}
            </LabChip>
          ))}
        </LabField>
        <Button size="compact" variant="secondary" onClick={() => setCycle((n) => n + 1)}>
          Replay
        </Button>
      </LabToolbar>

      <div className="min-h-32 bg-neutral-50 p-5 dark:bg-neutral-900/30">
        <motion.div
          key={`${behavior}-${tier}-${cycle}`}
          initial={
            reduceMotion
              ? { opacity: 0 }
              : {
                  opacity: 0,
                  y: behavior === "reveal" ? 8 : 0,
                  scale: behavior === "swap" ? 0.97 : 1,
                  filter: behavior === "swap" ? "blur(2px)" : "blur(0px)",
                }
          }
          animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          transition={
            reduceMotion
              ? { duration: 0.12 }
              : {
                  opacity: { duration: 0.12 },
                  filter: { duration: 0.16 },
                  y: spring[tier],
                  scale: spring[tier],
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

      <div className="border-t border-neutral-200 px-4 py-3 dark:border-neutral-800">
        <div className="flex flex-wrap items-end gap-4">
          {[
            { label: "enter", ms: Math.round(timing.duration * 1000) },
            { label: "exit", ms: Math.round(timing.exit.duration * 1000) },
          ].map((bar) => (
            <div key={bar.label} className="min-w-24 flex-1">
              <div className="flex h-6 items-end">
                <span
                  aria-hidden
                  className="block h-1.5 rounded-full bg-neutral-900 transition-[width] duration-200 dark:bg-neutral-100"
                  style={{ width: `${(bar.ms / 240) * 100}%` }}
                />
              </div>
              <p className="m-0 mt-1 font-mono text-[9px] uppercase tracking-[0.1em] text-neutral-400">
                {bar.label} · {bar.ms}ms
              </p>
            </div>
          ))}
          <p className="m-0 font-mono text-[10px] text-neutral-400">bounce {timing.bounce}</p>
        </div>
      </div>

      <LabReadout>
        <span>spring.{tier} · {timing.duration}s · exit {timing.exit.duration}s</span>
        <span>reduced motion: {reduceMotion ? "on" : "off"}</span>
      </LabReadout>
    </LabFrame>
  );
}
