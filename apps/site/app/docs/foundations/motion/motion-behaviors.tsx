"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LabFrame, LabReadout, LabToolbar } from "@/components/docs-lab";
import { spring } from "@/lib/springs";
import { cn } from "@/lib/utils";

function DemoCard({
  name,
  rule,
  children,
}: {
  name: string;
  rule: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
      <div>
        <p className="m-0 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">{name}</p>
        <p className="m-0 mt-1 text-[11px] leading-4 text-neutral-500">{rule}</p>
      </div>
      <div className="mt-4 flex min-h-14 flex-1 items-center">{children}</div>
    </div>
  );
}

function PressCard() {
  const [count, setCount] = useState(0);

  return (
    <DemoCard name="Press feedback" rule="Compresses by one pixel. Layout never shifts.">
      <div className="flex w-full flex-wrap items-center gap-2">
        <Button size="compact" onClick={() => setCount((n) => n + 1)}>Press me</Button>
        <span className="font-mono text-[10px] text-neutral-400">clicks: {count} · shifts nothing</span>
      </div>
    </DemoCard>
  );
}

function RevealCard({ reduce }: { reduce: boolean }) {
  const [shown, setShown] = useState(true);

  return (
    <DemoCard name="Reveal" rule="Opacity and a short rise; spring.moderate.">
      <div className="w-full">
        {/* Reserved height: the bar fades in and out inside a fixed slot, so
            hiding, revealing and Replay all (which remounts this card) never
            move the toggle or anything below it. */}
        <div className="relative h-10 w-full">
          <AnimatePresence initial={false}>
            {shown ? (
              <motion.div
                key="reveal-bar"
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={reduce ? { duration: 0.12 } : spring.moderate}
                className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 rounded-lg bg-neutral-50 px-3 py-2 dark:bg-neutral-900/40"
              >
                <span className="text-[12px] text-neutral-700 dark:text-neutral-300">Documents received.</span>
                <Badge color="emerald" variant="dot">Done</Badge>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
        <button
          type="button"
          onClick={() => setShown((value) => !value)}
          className="mt-2 font-mono text-[10px] text-neutral-500 underline underline-offset-2"
        >
          {shown ? "Hide" : "Reveal"}
        </button>
      </div>
    </DemoCard>
  );
}

const CONTINUITY = ["Details", "Documents", "Status"] as const;

function ContinuityCard({ reduce }: { reduce: boolean }) {
  const [tab, setTab] = useState<(typeof CONTINUITY)[number]>("Details");

  return (
    <DemoCard name="Continuity" rule="A shared layout ID moves the same object.">
      <div className="w-full">
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduce ? { duration: 0.12 } : spring.moderate}
          className="relative flex w-fit gap-1 rounded-lg border border-neutral-200 p-1 dark:border-neutral-800"
        >
          {CONTINUITY.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={tab === item}
              onClick={() => setTab(item)}
              className="relative z-10 h-7 rounded-md px-2.5 text-[11px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            >
              {tab === item ? (
                <motion.span
                  layoutId="continuity-pill"
                  aria-hidden
                  className="absolute inset-0 rounded-md bg-neutral-900 dark:bg-neutral-100"
                  transition={reduce ? { duration: 0.12 } : spring.moderate}
                />
              ) : null}
              <span className={cn("relative", tab === item ? "text-neutral-50 dark:text-neutral-900" : "text-neutral-500")}>
                {item}
              </span>
            </button>
          ))}
        </motion.div>
        <p className="m-0 mt-3 text-[11px] text-neutral-500">The same pill moves between places.</p>
      </div>
    </DemoCard>
  );
}

function CrossfadeCard({ reduce }: { reduce: boolean }) {
  const [ready, setReady] = useState(false);
  const text = ready
    ? "Reference 2026-0271-8891 is ready to copy."
    : "Your documents are being checked.";

  return (
    <DemoCard name="Crossfade" rule="A 2px blur reads one change, not two objects.">
      <div className="w-full">
        <div className="flex h-10 items-center overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={String(ready)}
              initial={reduce ? { opacity: 0 } : { opacity: 0, filter: "blur(2px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, filter: "blur(2px)" }}
              transition={reduce ? { duration: 0.12 } : { duration: 0.16 }}
              className="text-[12px] text-neutral-700 dark:text-neutral-300"
            >
              {text}
            </motion.span>
          </AnimatePresence>
        </div>
        <button
          type="button"
          onClick={() => setReady((value) => !value)}
          className="mt-1 font-mono text-[10px] text-neutral-500 underline underline-offset-2"
        >
          Swap text
        </button>
      </div>
    </DemoCard>
  );
}

function StaggerCard({ reduce }: { reduce: boolean }) {
  const [run, setRun] = useState(true);

  return (
    <DemoCard name="Stagger" rule="30–80ms between related rows.">
      <div className="w-full">
        <div className="space-y-1">
          {["Submitted", "Documents checked", "Decision ready"].map((row, index) => (
            <motion.div
              key={`${run}-${row}`}
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={reduce ? { duration: 0.12 } : { ...spring.fast, delay: reduce ? 0 : index * 0.05 }}
              className="rounded-md border border-neutral-200 px-2 py-1 text-[11px] text-neutral-600 dark:border-neutral-800 dark:text-neutral-400"
            >
              {row}
            </motion.div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setRun((value) => !value)}
          className="mt-2 font-mono text-[10px] text-neutral-500 underline underline-offset-2"
        >
          Replay stagger
        </button>
      </div>
    </DemoCard>
  );
}

function CollapseCard({ reduce }: { reduce: boolean }) {
  const [open, setOpen] = useState(true);

  return (
    <DemoCard name="Collapse" rule="Height collapses on dismiss instead of snapping.">
      <div className="w-full overflow-hidden">
        <AnimatePresence initial={false}>
          {open ? (
            <motion.div
              key="collapse-body"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={reduce ? { duration: 0.12 } : { duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
              className="overflow-hidden"
            >
              <div className="rounded-lg border border-neutral-200 p-2 text-[11px] text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">
                Requirements updated. One valid ID now covers both steps.
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="mt-2 font-mono text-[10px] text-neutral-500 underline underline-offset-2"
        >
          {open ? "Dismiss" : "Restore"}
        </button>
      </div>
    </DemoCard>
  );
}

/** Behaviors are independent, so there is no per-card play control: Replay
 *  all remounts every card together, and each demo's own toggle drives its
 *  behavior in place. Reduced motion keeps the fades. */
export function MotionBehaviors() {
  const [allCycle, setAllCycle] = useState(0);
  const reduce = useReducedMotion() ?? false;

  return (
    <LabFrame>
      <LabToolbar>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">
          A job first, then a tier
        </span>
        <Button size="compact" variant="secondary" onClick={() => setAllCycle((n) => n + 1)}>
          Replay all
        </Button>
      </LabToolbar>
      <div className="grid gap-2.5 p-4 sm:p-5 md:grid-cols-2 lg:grid-cols-3">
        <PressCard key={`press-${allCycle}`} />
        <RevealCard key={`reveal-${allCycle}`} reduce={reduce} />
        <ContinuityCard key={`continuity-${allCycle}`} reduce={reduce} />
        <CrossfadeCard key={`crossfade-${allCycle}`} reduce={reduce} />
        <StaggerCard key={`stagger-${allCycle}`} reduce={reduce} />
        <CollapseCard key={`collapse-${allCycle}`} reduce={reduce} />
      </div>
      <LabReadout>
        <span>opacity cues remain under reduced motion</span>
        <span>reduced motion: {reduce ? "on" : "off"}</span>
      </LabReadout>
    </LabFrame>
  );
}
