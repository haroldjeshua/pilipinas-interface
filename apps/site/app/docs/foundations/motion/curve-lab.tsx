"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { LabFrame, LabReadout, LabToolbar } from "@/components/docs-lab";
import { useIcons } from "@/lib/icon-context";
import { spring } from "@/lib/springs";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// Spring response simulation.
//
// Curves are traced from the same resolution Motion applies to a
// duration-based spring: bounce maps to a damping ratio (0 is critically
// damped), then a root search finds the undamped frequency that settles
// the spring at its duration. The response itself is the analytical
// solution for the underdamped and critically damped cases, which covers
// every tier in lib/springs. No overdamped tier ships, so that branch of
// the resolution is not reproduced here.
// ---------------------------------------------------------------------------

type TierKey = keyof typeof spring;

interface TierInfo {
  key: TierKey;
  label: string;
  use: string;
}

const TIERS: TierInfo[] = [
  { key: "fast", label: "Fast", use: "Highlights, selection, active pills" },
  { key: "moderate", label: "Moderate", use: "Popovers, panels, small reveals" },
  { key: "slow", label: "Slow", use: "Rare drag settles and deliberate accents" },
];

interface Sample {
  t: number;
  x: number;
}

function simulate(duration: number, bounce: number): Sample[] {
  const zeta = bounce < 0 ? 1 / Math.max(1 + bounce, 0.05) : Math.max(1 - bounce, 0.05);
  const safeMin = 0.001;

  let envelope: (w: number) => number;
  let derivative: (w: number) => number;
  if (zeta < 1) {
    const calcAngularFreq = (w: number) => w * Math.sqrt(Math.max(0, 1 - zeta * zeta));
    envelope = (w) => {
      const decay = w * zeta;
      const b = calcAngularFreq(w);
      return safeMin - (decay / b) * Math.exp(-decay * duration);
    };
    derivative = (w) => {
      const decay = w * zeta;
      const factor = -envelope(w) + safeMin > 0 ? -1 : 1;
      return (factor * -(zeta * zeta * w * w * duration) * Math.exp(-decay * duration)) / calcAngularFreq(w * w);
    };
  } else {
    envelope = (w) => -safeMin + Math.exp(-w * duration) * (w * duration + 1);
    derivative = (w) => Math.exp(-w * duration) * -w * duration * duration;
  }

  let omega = 5 / duration;
  for (let i = 1; i < 12; i++) omega = omega - envelope(omega) / derivative(omega);

  const response = (t: number): number => {
    if (zeta < 1) {
      const decay = zeta * omega;
      const angular = omega * Math.sqrt(1 - zeta * zeta);
      const a = decay / angular;
      return 1 - Math.exp(-decay * t) * (a * Math.sin(angular * t) + Math.cos(angular * t));
    }
    return 1 - Math.exp(-omega * t) * (1 + omega * t);
  };

  const samples: Sample[] = [];
  const steps = 120;
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * duration;
    samples.push({ t, x: i === steps ? 1 : response(t) });
  }
  return samples;
}

function sampleAt(samples: Sample[], t: number): number {
  if (t <= 0) return samples[0].x;
  const last = samples[samples.length - 1];
  if (t >= last.t) return last.x;
  const index = Math.min(samples.length - 2, Math.floor((t / last.t) * (samples.length - 1)));
  const a = samples[index];
  const b = samples[index + 1];
  const span = b.t - a.t;
  return span === 0 ? b.x : a.x + ((b.x - a.x) * (t - a.t)) / span;
}

const PLOT = { left: 6, right: 94, top: 8, bottom: 92 };
const plotX = (samples: Sample[], t: number) =>
  PLOT.left + ((t / samples[samples.length - 1].t) * (PLOT.right - PLOT.left));
const plotY = (x: number) => PLOT.bottom - x * (PLOT.bottom - PLOT.top);

function pathFor(samples: Sample[]): string {
  return samples
    .map((s, i) => `${i === 0 ? "M" : "L"}${plotX(samples, s.t).toFixed(2)},${plotY(s.x).toFixed(2)}`)
    .join(" ");
}

const DOT_BG =
  "radial-gradient(circle, color-mix(in oklab, currentColor 16%, transparent) 1px, transparent 1.6px)";

function CurveGraph({ samples, dot, large }: { samples: Sample[]; dot: { x: number; y: number; opacity: number } | null; large?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" className={cn("w-full", large ? "h-auto" : "aspect-square")} aria-hidden>
      <line x1={PLOT.left} y1={PLOT.bottom} x2={PLOT.right} y2={PLOT.bottom} stroke="currentColor" strokeOpacity="0.25" strokeWidth="0.6" />
      <line x1={PLOT.left} y1={PLOT.top} x2={PLOT.left} y2={PLOT.bottom} stroke="currentColor" strokeOpacity="0.25" strokeWidth="0.6" />
      <path d={pathFor(samples)} fill="none" stroke="currentColor" strokeWidth={large ? 1.4 : 1.8} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={PLOT.left} cy={PLOT.bottom} r="1.6" fill="currentColor" fillOpacity="0.5" />
      <circle cx={PLOT.right} cy={PLOT.top} r="1.6" fill="currentColor" fillOpacity="0.5" />
      {dot ? (
        <circle cx={dot.x} cy={dot.y} r={large ? 2.6 : 3.2} fill="var(--fluid-accent,#6B97FF)" opacity={dot.opacity} />
      ) : null}
    </svg>
  );
}

type DotState = { x: number; y: number; opacity: number } | null;

/** Runs the sampled response on a rAF clock. `loop` holds the end state
 *  briefly, then restarts, while the holder stays hovered or focused, the
 *  way easing.dev behaves. Under reduced motion the dot jumps to the end
 *  instead of travelling. `onProgress` mirrors the sampled value for
 *  anything that should move in step, like the position preview track. */
function useRunner(samples: Sample[], reduce: boolean, onProgress?: (x: number) => void) {
  const [dot, setDot] = useState<DotState>(null);
  const handleRef = useRef({ raf: null as number | null, alive: false });

  const stop = useCallback(() => {
    handleRef.current.alive = false;
    if (handleRef.current.raf !== null) cancelAnimationFrame(handleRef.current.raf);
    handleRef.current.raf = null;
  }, []);

  const play = useCallback(
    (loop: boolean) => {
      const handle = handleRef.current;
      const total = samples[samples.length - 1].t;
      if (reduce) {
        setDot({ x: PLOT.right, y: PLOT.top, opacity: 1 });
        onProgress?.(1);
        return;
      }
      stop();
      handle.alive = true;
      let start = performance.now();
      const tick = (now: number) => {
        if (!handle.alive) return;
        const elapsed = (now - start) / 1000;
        if (elapsed < total) {
          const x = sampleAt(samples, elapsed);
          setDot({ x: plotX(samples, elapsed), y: plotY(x), opacity: 1 });
          onProgress?.(x);
          handle.raf = requestAnimationFrame(tick);
          return;
        }
        setDot({ x: PLOT.right, y: PLOT.top, opacity: 1 });
        onProgress?.(1);
        if (!loop) {
          handle.alive = false;
          return;
        }
        // Hold at the end for a beat, then restart the clock.
        if (now - start >= total * 1000 + 350) start = now;
        handle.raf = requestAnimationFrame(tick);
      };
      handle.raf = requestAnimationFrame(tick);
    },
    [onProgress, reduce, samples, stop]
  );

  useEffect(() => stop, [stop]);

  return { dot, play, stop, setDot };
}

function CurveCard({
  tier,
  samples,
  selected,
  onSelect,
}: {
  tier: TierInfo;
  samples: Sample[];
  selected: boolean;
  onSelect: () => void;
}) {
  const reduce = useReducedMotion() ?? false;
  const { dot, play, stop, setDot } = useRunner(samples, reduce);
  const token = spring[tier.key];

  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-label={`${tier.label} curve, ${Math.round(token.duration * 1000)} milliseconds, bounce ${token.bounce}. Activate to play and inspect.`}
      onClick={() => {
        onSelect();
        play(false);
      }}
      onMouseEnter={() => {
        if (!reduce) play(true);
      }}
      onMouseLeave={() => {
        stop();
        setDot(null);
      }}
      onFocus={() => {
        if (!reduce) play(true);
      }}
      onBlur={() => {
        stop();
        setDot(null);
      }}
      className={cn(
        "group flex flex-col gap-2 rounded-xl border p-3 text-left text-neutral-900 transition-[border-color,background-color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:text-neutral-50",
        selected
          ? "border-neutral-900 bg-neutral-50 dark:border-neutral-100 dark:bg-neutral-900/40"
          : "border-neutral-200 hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-900/40"
      )}
      style={{ backgroundImage: DOT_BG, backgroundSize: "12px 12px" }}
    >
      <CurveGraph samples={samples} dot={dot} />
      <span className="flex items-baseline justify-between gap-2">
        <span className="text-[13px] font-semibold">{tier.label}</span>
        <span className="font-mono text-[10px] tabular-nums opacity-60">
          {Math.round(token.duration * 1000)}ms · bounce {token.bounce}
        </span>
      </span>
    </button>
  );
}

export function CurveLab() {
  const [selectedKey, setSelectedKey] = useState<TierKey>("moderate");
  const reduce = useReducedMotion() ?? false;
  const icons = useIcons();
  const PlayIcon = icons.play;

  const samplesByTier = useMemo(
    () => new Map(TIERS.map((tier) => [tier.key, simulate(spring[tier.key].duration, spring[tier.key].bounce)])),
    []
  );
  const selected = TIERS.find((tier) => tier.key === selectedKey) ?? TIERS[1];
  const selectedSamples = samplesByTier.get(selected.key) ?? [];
  const token = spring[selected.key];

  const [trackX, setTrackX] = useState(0);
  // The detail graph dot and the position track share one clock: the track
  // reads the same sampled progress the curve plots.
  const { dot: detailDot, play: playDetailRunner } = useRunner(selectedSamples, reduce, setTrackX);
  const playDetail = () => playDetailRunner(false);

  const selectTier = (tier: TierInfo) => {
    setSelectedKey(tier.key);
  };

  // Replay the detail whenever the selection changes. The first mount is
  // skipped so the graph rests empty until the reader plays it.
  const firstSelectionRef = useRef(true);
  useEffect(() => {
    if (firstSelectionRef.current) {
      firstSelectionRef.current = false;
      return;
    }
    playDetailRunner(false);
  }, [selectedKey, playDetailRunner]);

  return (
    <LabFrame>
      <LabToolbar>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">
          Spring curves · hover or focus to travel
        </span>
        <span className="font-mono text-[11px] text-neutral-400">{TIERS.length} tiers</span>
      </LabToolbar>

      <div className="grid gap-2.5 p-4 sm:grid-cols-3 sm:p-5">
        {TIERS.map((tier) => (
          <CurveCard
            key={tier.key}
            tier={tier}
            samples={samplesByTier.get(tier.key) ?? []}
            selected={tier.key === selectedKey}
            onSelect={() => selectTier(tier)}
          />
        ))}
      </div>

      <div className="grid gap-4 border-t border-neutral-200 p-4 sm:p-5 md:grid-cols-[1fr_240px] dark:border-neutral-800">
        <div
          className="rounded-xl border border-neutral-200 p-3 text-neutral-900 dark:border-neutral-800 dark:text-neutral-50"
          style={{ backgroundImage: DOT_BG, backgroundSize: "12px 12px" }}
        >
          <CurveGraph samples={selectedSamples} dot={detailDot} large />
        </div>
        <div className="flex flex-col gap-3">
          <div>
            <p className="m-0 text-[15px] font-semibold text-neutral-900 dark:text-neutral-100">
              spring.{selected.key}
            </p>
            <p className="m-0 mt-1 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">{selected.use}</p>
          </div>
          <p className="m-0 rounded-lg bg-neutral-50 px-3 py-2 font-mono text-[10px] leading-5 text-neutral-600 dark:bg-neutral-900/40 dark:text-neutral-400">
            duration {Math.round(token.duration * 1000)}ms · bounce {token.bounce}
            <br />
            exit {Math.round(token.exit.duration * 1000)}ms
          </p>
          <div>
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-[11px] text-neutral-500 dark:text-neutral-400">Position preview</span>
              <Button size="compact" variant="tertiary" onClick={playDetail}>
                <span aria-hidden className="inline-flex">
                  <PlayIcon size={12} />
                </span>
                Play
              </Button>
            </div>
            <div aria-hidden className="relative h-8 overflow-hidden rounded-lg border border-neutral-200 dark:border-neutral-800">
              <span className="absolute inset-x-3 top-1/2 border-t border-dashed border-neutral-300 dark:border-neutral-700" />
              <span
                className="absolute top-1/2 size-3.5 rounded-full bg-neutral-900 dark:bg-neutral-100"
                style={{ left: `calc(12px + ${trackX} * (100% - 38px))`, transform: "translateY(-50%)" }}
              />
            </div>
          </div>
        </div>
      </div>

      <LabReadout>
        <span>selected: spring.{selected.key}</span>
        <span>traced from duration + bounce, Motion resolution</span>
        <span>reduced motion: {reduce ? "on" : "off"}</span>
      </LabReadout>
    </LabFrame>
  );
}
