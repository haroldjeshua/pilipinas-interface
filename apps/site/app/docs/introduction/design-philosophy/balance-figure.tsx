"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

type Region = "overlap" | "useful" | "refined" | "accessible";

const READOUT: Record<Region, { title: string; body: string }> = {
  overlap: {
    title: "The overlap is the standard",
    body: "Where practical, aesthetic, and accessible meet is the antidote to zombie UI. Screens that look alive in a demo and die in daily use. Animated counters nobody reads. Glass panels over typos. Motion on every scroll. If a thing is practical, considered aesthetically, and usable by everyone, it earns its place. Everything else is decoration on a dead screen.",
  },
  useful: {
    title: "Useful",
    body: "Practical first. Does the person's job on a bad connection, on a five-year-old phone, one-handed. A form that saves its progress. An error that says how to fix it. A button that says what happens next. Principle 1 guards this circle, and familiarity lives here too. People move fast on patterns they already recognize.",
  },
  refined: {
    title: "Refined",
    body: "Aesthetics, with discipline. Not decoration. Alignment, rhythm, and type that let a person scan a screen without thinking. Beauty that slows nobody down, and never costs the practical job anything. Principles 2 and 3 guard this circle. When a layer earns nothing, it comes out.",
  },
  accessible: {
    title: "Accessible",
    body: "Readable in sunlight. Reachable by keyboard, all the way to the submit button. Motion that can be refused. Error copy in the language the reader chose. Principle 5. A screen part of its audience cannot use is not finished, however beautiful it looks in a screenshot.",
  },
};

const CIRCLES: { id: Region; label: string; cx: number; cy: number; lx: number; ly: number; fill: string }[] = [
  { id: "useful", label: "Useful", cx: 208, cy: 158, lx: 158, ly: 128, fill: "var(--ph-cobalt-500)" },
  { id: "refined", label: "Refined", cx: 392, cy: 158, lx: 442, ly: 128, fill: "var(--ph-crimson-500)" },
  { id: "accessible", label: "Accessible", cx: 300, cy: 288, lx: 300, ly: 352, fill: "var(--ph-sun-500)" },
];

const RADIUS = 128;

/** Interactive balance figure: three overlapping concerns, with the overlap as the standard. */
export function BalanceFigure() {
  const [region, setRegion] = useState<Region>("overlap");

  return (
    <figure className="not-typeset my-6 overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
      <div className="px-4 pt-4 sm:px-8">
        <svg
          viewBox="0 0 600 440"
          role="img"
          aria-label="Venn diagram of three overlapping circles named Useful, Refined, and Accessible. Their center overlap is marked as the standard."
          className="mx-auto h-auto w-full max-w-[560px]"
        >
          {CIRCLES.map((circle) => (
            // Pointer affordance only: the pills below are the accessible
            // controls, so hovering here never changes state and the
            // overlapping hit areas cannot flicker between circles.
            <g key={circle.id} className="cursor-pointer" onClick={() => setRegion(circle.id)}>
              <circle
                cx={circle.cx}
                cy={circle.cy}
                r={RADIUS}
                fill={circle.fill}
                fillOpacity={region === circle.id ? 0.32 : 0.18}
                stroke={circle.fill}
                strokeOpacity={region === circle.id ? 0.95 : 0.55}
                strokeWidth={region === circle.id ? 2 : 1.25}
                className="transition-[fill-opacity,stroke-opacity,stroke-width] duration-150 ease-out"
              />
              <text
                x={circle.lx}
                y={circle.ly}
                textAnchor="middle"
                className="pointer-events-none fill-neutral-900 text-[19px] font-semibold dark:fill-neutral-100"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {circle.label}
              </text>
            </g>
          ))}
          <g className="cursor-pointer" onClick={() => setRegion("overlap")}>
            <circle cx={300} cy={204} r={13} fill="var(--foreground)" className="dark:fill-neutral-100" />
            <text
              x={300}
              y={234}
              textAnchor="middle"
              className="fill-neutral-500 text-[12px] font-medium dark:fill-neutral-400"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              considered
            </text>
          </g>
        </svg>
      </div>

      <div className="flex flex-wrap items-center gap-2 px-5 pt-2" role="group" aria-label="Highlight a concern">
        {(
          [
            { id: "useful", label: "Useful", color: "var(--ph-cobalt-500)", activeText: "#ffffff" },
            { id: "refined", label: "Refined", color: "var(--ph-crimson-500)", activeText: "#ffffff" },
            { id: "accessible", label: "Accessible", color: "var(--ph-sun-500)", activeText: "#171717" },
            { id: "overlap", label: "The overlap", color: null, activeText: null },
          ] as const
        ).map(({ id, label, color, activeText }) => {
          const active = region === id;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              onClick={() => setRegion(id)}
              style={
                color
                  ? active
                    ? { backgroundColor: color, color: activeText ?? undefined }
                    : { backgroundColor: `color-mix(in srgb, ${color} 16%, transparent)` }
                  : undefined
              }
              className={cn(
                "min-h-11 rounded-full px-4 text-[13px] font-medium transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] motion-reduce:active:scale-100 sm:min-h-10",
                color
                  ? active
                    ? ""
                    : "text-neutral-700 hover:text-neutral-900 dark:text-neutral-200 dark:hover:text-neutral-50"
                  : active
                    ? "bg-neutral-900 text-neutral-50 dark:bg-neutral-100 dark:text-neutral-900"
                    : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200 hover:text-neutral-900 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700 dark:hover:text-neutral-50"
              )}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="px-5 pb-5 pt-3">
        <p className="m-0 text-[14px] font-semibold text-neutral-900 dark:text-neutral-100">{READOUT[region].title}</p>
        {/* Reserved height for the tallest readout at each width band, so
            switching regions never shifts the layout below the figure. */}
        <p className="m-0 mt-1 min-h-[12rem] max-w-[62ch] text-[13px] leading-6 text-neutral-600 sm:min-h-[7.5rem] dark:text-neutral-400">
          {READOUT[region].body}
        </p>
      </div>
    </figure>
  );
}
