"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { LabChip, LabFrame, LabReadout, LabToolbar } from "@/components/docs-lab";
import { useIcons } from "@/lib/icon-context";
import { spring } from "@/lib/springs";
import { cn } from "@/lib/utils";

const TIERS = [
  { key: "fast", label: "Fast", enter: 80, exit: 60, bounce: 0, use: "Highlights, selection, active pills" },
  { key: "moderate", label: "Moderate", enter: 160, exit: 120, bounce: 0, use: "Popovers, panels, small reveals" },
  { key: "slow", label: "Slow", enter: 240, exit: 160, bounce: 0.12, use: "Rare drag settles and deliberate accents" },
] as const;

type Tier = (typeof TIERS)[number]["key"];

/** The three tiers as a timing scale. Each track plays independently from its
 *  own play button and reads the shared spring object, so the numbers in the
 *  table are the numbers on screen. Reduced motion can be previewed from the
 *  readout toggle, over the system preference. */
export function MotionTokens() {
  const [selected, setSelected] = useState<Tier>("moderate");
  const [cycles, setCycles] = useState<Record<Tier, number>>({ fast: 0, moderate: 0, slow: 0 });
  const [travel, setTravel] = useState(200);
  const [reduceOverride, setReduceOverride] = useState<boolean | null>(null);
  const trackRefs = useRef<(HTMLDivElement | null)[]>([]);
  const systemReduce = useReducedMotion() ?? false;
  const reduce = reduceOverride ?? systemReduce;
  const icons = useIcons();
  const PlayIcon = icons.play;

  const playTier = (key: Tier) => {
    setSelected(key);
    setCycles((prev) => ({ ...prev, [key]: prev[key] + 1 }));
  };
  const replayAll = () =>
    setCycles((prev) => ({ fast: prev.fast + 1, moderate: prev.moderate + 1, slow: prev.slow + 1 }));

  useEffect(() => {
    const measure = () => {
      const width = trackRefs.current[0]?.clientWidth ?? 200;
      setTravel(Math.max(0, width - 20));
    };
    measure();
    const observer = new ResizeObserver(measure);
    for (const el of trackRefs.current) if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <LabFrame>
      <LabToolbar>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">
          Spring tiers · shared by every Motion component
        </span>
        <Button size="compact" variant="tertiary" onClick={replayAll}>
          Replay all
        </Button>
      </LabToolbar>

      <div className="grid gap-2.5 p-4 sm:p-5 md:grid-cols-3">
        {TIERS.map((tier) => {
          const active = selected === tier.key;
          return (
            <div
              key={tier.key}
              className={cn(
                "flex flex-col gap-3 rounded-xl border p-4 transition-[background-color,border-color] duration-150 ease-out",
                active
                  ? "border-neutral-900 bg-neutral-50 dark:border-neutral-100 dark:bg-neutral-900/40"
                  : "border-neutral-200 dark:border-neutral-800"
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelected(tier.key)}
                  className="min-w-0 rounded-sm text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                >
                  <span className="block text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">
                    {tier.label}
                  </span>
                  <span className="block font-mono text-[10px] text-neutral-400">spring.{tier.key}</span>
                </button>
                <button
                  type="button"
                  aria-label={`Play ${tier.label} timing`}
                  onClick={() => playTier(tier.key)}
                  className="inline-flex size-7 shrink-0 items-center justify-center rounded-md border border-neutral-200 text-neutral-600 transition-[background-color,transform,color] duration-150 ease-out hover:bg-[var(--hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] active:scale-[0.96] dark:border-neutral-700 dark:text-neutral-300"
                >
                  <PlayIcon size={14} />
                </button>
              </div>

              <div
                ref={(el) => { trackRefs.current[TIERS.indexOf(tier)] = el; }}
                className="relative h-5 overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800"
              >
                <motion.span
                  key={`${tier.key}-${cycles[tier.key]}`}
                  aria-hidden
                  className="absolute inset-y-1 left-1 size-3 rounded-full bg-neutral-900 dark:bg-neutral-100"
                  initial={reduce ? { opacity: 0, x: 0 } : { x: 0 }}
                  animate={reduce ? { opacity: 1 } : { x: travel }}
                  transition={reduce ? { duration: 0.12 } : spring[tier.key]}
                />
              </div>

              <div className="flex items-end gap-3">
                {[
                  { label: "enter", px: tier.enter, value: `${tier.enter}ms` },
                  { label: "exit", px: tier.exit, value: `${tier.exit}ms` },
                ].map((bar) => (
                  <div key={bar.label} className="min-w-0 flex-1">
                    <div className="flex h-10 items-end">
                      <span
                        aria-hidden
                        className="block w-full rounded-t-sm bg-neutral-300 dark:bg-neutral-600"
                        style={{ height: `${(bar.px / 240) * 100}%` }}
                      />
                    </div>
                    <p className="m-0 mt-1 font-mono text-[9px] uppercase tracking-[0.1em] text-neutral-400">
                      {bar.label} · {bar.value}
                    </p>
                  </div>
                ))}
              </div>

              <p className="m-0 font-mono text-[10px] text-neutral-500 dark:text-neutral-400">
                bounce {tier.bounce}
              </p>
              <p className="m-0 text-[11px] leading-4 text-neutral-600 dark:text-neutral-400">
                {tier.use}
              </p>
            </div>
          );
        })}
      </div>

      <LabReadout>
        <span>selected: spring.{selected}</span>
        <span>CSS shape transitions: 180ms guard</span>
        <LabChip selected={reduce} onClick={() => setReduceOverride(!reduce)}>
          reduced motion: {reduce ? "on" : "off"}
        </LabChip>
      </LabReadout>
    </LabFrame>
  );
}
