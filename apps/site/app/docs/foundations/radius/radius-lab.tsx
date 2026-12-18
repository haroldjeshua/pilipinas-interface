"use client";

import { useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { LabChip, LabFrame, LabReadout, LabToolbar } from "@/components/docs-lab";
import { Slider } from "@/components/ui/slider";
import { nestedRadius, shapeMap, type ShapeVariant } from "@/lib/shape-context";
import { cn } from "@/lib/utils";

const VARIANTS: { value: ShapeVariant; label: string }[] = [
  { value: "sharp", label: "Sharp" },
  { value: "rounded", label: "Rounded" },
  { value: "pill", label: "Pill" },
];

// Focus rings sit 2px outside their part, so each ring radius is the part
// radius plus 2. Mirrors shape-context.
const FOCUS_RING_RADIUS: Record<ShapeVariant, number> = { pill: 22, rounded: 10, sharp: 3 };

function Specimens({ variant }: { variant: ShapeVariant }) {
  const shape = shapeMap[variant];
  const popup = variant === "sharp" ? shapeMap.sharp : shapeMap.rounded;
  return (
    <div aria-hidden className="flex flex-wrap items-start gap-4 p-4 sm:p-5">
      <span
        className={cn(
          "inline-flex h-9 items-center bg-neutral-900 px-4 text-[13px] font-medium text-white dark:bg-neutral-100 dark:text-neutral-900",
          shape.button
        )}
      >
        Button
      </span>
      <span
        className={cn(
          "inline-flex h-9 items-center border border-neutral-300 px-3 text-[13px] text-neutral-500 dark:border-neutral-700 dark:text-neutral-400",
          shape.input
        )}
      >
        Reference number
      </span>
      <span
        className={cn(
          "inline-flex items-center gap-2 bg-[var(--selected)] px-2.5 py-1.5 text-[12px] font-medium text-neutral-800 dark:text-neutral-200",
          shape.item
        )}
      >
        <span className="size-1.5 rounded-full bg-[var(--fluid-accent)]" />
        Selected row
      </span>
      <div className={cn("w-44 border border-neutral-200 bg-white p-1 dark:border-neutral-800 dark:bg-neutral-900", popup.container)}>
        <p className={cn("bg-neutral-100 px-2 py-1.5 text-[12px] font-medium text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200", popup.item)}>
          Popup menu
        </p>
        <p className={cn("px-2 py-1.5 text-[12px] text-neutral-500 dark:text-neutral-400", popup.item)}>Second item</p>
      </div>
      <div className={cn("w-56 border border-neutral-200 bg-white p-3 dark:border-neutral-800 dark:bg-neutral-900", shape.container)}>
        <p className="m-0 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">Container card</p>
        <p className={cn("mt-2 bg-neutral-100 px-2 py-1.5 text-[12px] text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300", shape.item)}>
          Nested item
        </p>
      </div>
    </div>
  );
}

const SCALE_ROWS: { role: string; note: string; value: (v: ShapeVariant) => number }[] = [
  { role: "Button · Input", note: "Controls and fields", value: (v) => shapeMap[v].bgRadius },
  { role: "Item · Row", note: "Rows, badges, segments", value: (v) => shapeMap[v].bgRadius },
  { role: "Merged", note: "Joined wells that move as one", value: (v) => shapeMap[v].mergedRadius },
  { role: "Container", note: "Cards, panels, popup shells", value: (v) => shapeMap[v].containerRadius },
  { role: "Focus ring", note: "Part radius plus the 2px ring offset", value: (v) => FOCUS_RING_RADIUS[v] },
];

/** The three shape variants applied to the same parts. Radius is chosen by
 *  role from the variant, never per part, so switching variant restyles
 *  every corner in the specimen at once. */
export function RadiusLab() {
  const [variant, setVariant] = useState<ShapeVariant>("rounded");
  const shape = shapeMap[variant];

  return (
    <LabFrame>
      <LabToolbar>
        <SegmentedControl
          label="Shape variant"
          options={VARIANTS}
          value={variant}
          onChange={(value) => setVariant(value as ShapeVariant)}
        />
        <span className="font-mono text-[11px] text-neutral-400">
          {variant === "pill" ? "popups stay rounded" : variant === "sharp" ? "1px, not 0" : "site default"}
        </span>
      </LabToolbar>

      <Specimens variant={variant} />

      <div className="border-t border-neutral-200 dark:border-neutral-800">
        <div className="grid grid-cols-[1fr_repeat(3,64px)] gap-2 border-b border-neutral-200 bg-neutral-50 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.12em] text-neutral-400 sm:px-5 dark:border-neutral-800 dark:bg-neutral-900/40">
          <span>Role</span>
          <span className="text-right">Sharp</span>
          <span className="text-right">Rounded</span>
          <span className="text-right">Pill</span>
        </div>
        {SCALE_ROWS.map((row) => (
          <div
            key={row.role}
            className="grid grid-cols-[1fr_repeat(3,64px)] items-baseline gap-2 border-b border-neutral-200 px-4 py-2.5 text-[11px] last:border-b-0 sm:px-5 dark:border-neutral-800"
          >
            <span>
              <span className="font-medium text-neutral-800 dark:text-neutral-200">{row.role}</span>
              <span className="ml-2 text-neutral-500 dark:text-neutral-400">{row.note}</span>
            </span>
            <span className="text-right font-mono tabular-nums text-neutral-500 dark:text-neutral-400">{row.value("sharp")}px</span>
            <span className="text-right font-mono tabular-nums text-neutral-500 dark:text-neutral-400">{row.value("rounded")}px</span>
            <span className="text-right font-mono tabular-nums text-neutral-500 dark:text-neutral-400">{row.value("pill")}px</span>
          </div>
        ))}
      </div>

      <LabReadout>
        <span>variant: {variant}</span>
        <span>item {shape.bgRadius}px · container {shape.containerRadius}px · merged {shape.mergedRadius}px</span>
      </LabReadout>
    </LabFrame>
  );
}

const INNER_STEPS = [0, 4, 8, 12, 16, 20, 24];
const GAP_STEPS = [4, 8, 12, 16, 24];

/**
 * The nesting law, drawn at the corner. With R = r + d both arcs share a
 * centre and the gap is d everywhere. With equal radii the centres split
 * and the gap along the corner diagonal grows to d√2. This is the
 * relation nestedRadius() rearranges (r = R − d − border) and the one
 * radius-proof checks in Lean: R = r + d is the only uniform option.
 */
export function NestingLab() {
  const [mode, setMode] = useState<"concentric" | "equal">("concentric");
  const [inner, setInner] = useState(20);
  const [gap, setGap] = useState(8);

  const outer = mode === "concentric" ? inner + gap : inner;
  const correct = mode === "concentric";
  const diagonalGap = gap * Math.SQRT2;

  // Corner zoom geometry. Values are drawn at 3x so the arcs read clearly;
  // every label states the real pixel value.
  const S = 3;
  const ox = 56;
  const oy = 56;
  const ix = ox + gap * S;
  const iy = oy + gap * S;
  const R = outer * S;
  const r = inner * S;
  const outerCentre = { x: ox + R, y: oy + R };
  const innerCentre = { x: ix + r, y: iy + r };
  const diag = Math.SQRT1_2;
  const outerArcEnd = { x: ox + R * (1 - diag), y: oy + R * (1 - diag) };

  const rectPath = (x: number, y: number, rad: number) =>
    rad > 0
      ? `M${x},270 V${y + rad} A${rad},${rad} 0 0 1 ${x + rad},${y} H360 V270 Z`
      : `M${x},270 V${y} H360 V270 Z`;
  const arcPath = (x: number, y: number, rad: number) =>
    rad > 0 ? `M${x},${y + rad} A${rad},${rad} 0 0 1 ${x + rad},${y}` : `M${x},${y} L${x + rad},${y}`;

  return (
    <LabFrame>
      <LabToolbar>
        <SegmentedControl
          label="Radius relation"
          options={[
            { value: "concentric", label: "R = r + d" },
            { value: "equal", label: "R = r" },
          ]}
          value={mode}
          onChange={(value) => setMode(value as "concentric" | "equal")}
        />
        <span className="font-mono text-[11px] text-neutral-400">
          {mode === "concentric" ? `R = ${inner} + ${gap} = ${outer}px` : `R = r = ${outer}px`}
        </span>
      </LabToolbar>

      <div className="grid gap-4 px-4 pt-4 sm:grid-cols-2 sm:px-5">
        <Slider
          size="compact"
          label="Inner r"
          value={inner}
          onChange={(value) => setInner(value as number)}
          steps={INNER_STEPS}
          showSteps
          formatValue={(value) => `${value}px`}
          valuePosition="left"
        />
        <Slider
          size="compact"
          label="Gap d"
          value={gap}
          onChange={(value) => setGap(value as number)}
          steps={GAP_STEPS}
          showSteps
          formatValue={(value) => `${value}px`}
          valuePosition="left"
        />
      </div>

      <div className="p-4 sm:p-5">
        <svg
          viewBox="0 0 360 270"
          className="w-full text-neutral-500 dark:text-neutral-400"
          aria-hidden
        >
          <path d={rectPath(ox, oy, R)} fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
          <path
            d={rectPath(ix, iy, r)}
            fill="color-mix(in oklab, var(--fluid-accent) 14%, transparent)"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <path d={arcPath(ix, iy, r)} fill="none" stroke="currentColor" strokeOpacity="0.85" strokeWidth="3" strokeLinecap="round" />
          <path
            d={arcPath(ox, oy, R)}
            fill="none"
            stroke={correct ? "var(--success)" : "var(--destructive)"}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line
            x1={outerCentre.x}
            y1={outerCentre.y}
            x2={outerArcEnd.x}
            y2={outerArcEnd.y}
            stroke="currentColor"
            strokeOpacity="0.5"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          {!correct ? (
            <line
              x1={outerCentre.x}
              y1={outerCentre.y}
              x2={innerCentre.x}
              y2={innerCentre.y}
              stroke="var(--destructive)"
              strokeWidth="1.5"
            />
          ) : null}
          <circle cx={outerCentre.x} cy={outerCentre.y} r="3" fill={correct ? "var(--success)" : "var(--destructive)"} />
          {!correct ? <circle cx={innerCentre.x} cy={innerCentre.y} r="3" fill="currentColor" /> : null}
          <text x={14} y={oy + R * 0.4} fill="var(--success)" fillOpacity={correct ? 1 : 0.45} fontSize="13" fontWeight="600" fontFamily="var(--font-geist-mono)">
            {outer}px
          </text>
          <text x={ix + r * 0.55} y={iy + r + 26} fill="currentColor" fillOpacity="0.85" fontSize="13" fontWeight="600" fontFamily="var(--font-geist-mono)">
            {inner}px
          </text>
          <text x={322} y={oy + gap * S / 2 + 4} fill="currentColor" fillOpacity="0.7" fontSize="12" fontFamily="var(--font-geist-mono)">
            d {gap}px
          </text>
          {!correct ? (
            <text x={Math.max(8, outerCentre.x - 92)} y={outerCentre.y - 14} fill="var(--destructive)" fontSize="12" fontWeight="600" fontFamily="var(--font-geist-mono)">
              gap {diagonalGap.toFixed(1)}px
            </text>
          ) : null}
        </svg>
        <p className="m-0 mt-2 max-w-[62ch] text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
          {correct
            ? "One shared centre. The gap measures d along the top, down the side, and on the corner diagonal."
            : `Two centres, split by the gap. Along the diagonal the parts sit ${diagonalGap.toFixed(1)}px apart, not ${gap}px. The eye reads that bulge as a sloppy corner.`}
        </p>
      </div>

      <LabReadout>
        <span>
          {correct
            ? `R = r + d = ${inner} + ${gap} = ${outer}px`
            : `R = r = ${outer}px · diagonal gap ${gap} × √2 ≈ ${diagonalGap.toFixed(1)}px`}
        </span>
        <span>r = nestedRadius(R, d)</span>
      </LabReadout>
    </LabFrame>
  );
}

const SPECIMEN_INSETS = [0, 4, 8, 12, 16, 24];

/** The same law inside a part tree. The container takes the variant's
 *  container radius, the nested panel takes nestedRadius() for the chosen
 *  inset, and every part inside it keeps its shape role. Change the
 *  variant or the inset and every corner in the specimen follows. */
export function NestingSpecimenLab() {
  const [variant, setVariant] = useState<ShapeVariant>("rounded");
  const [inset, setInset] = useState(8);
  const shape = shapeMap[variant];
  const innerRadius = nestedRadius(shape.containerRadius, inset, 1);

  return (
    <LabFrame>
      <LabToolbar>
        <SegmentedControl
          label="Shape variant"
          options={VARIANTS}
          value={variant}
          onChange={(value) => setVariant(value as ShapeVariant)}
        />
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[11px] text-neutral-500 dark:text-neutral-400">Inset</span>
          {SPECIMEN_INSETS.map((value) => (
            <LabChip key={value} selected={inset === value} onClick={() => setInset(value)}>
              {value}px
            </LabChip>
          ))}
        </div>
      </LabToolbar>

      <div className="flex items-center justify-center p-4 sm:p-5">
        <div
          aria-hidden
          className={cn("w-full max-w-md border border-neutral-300 bg-white dark:border-neutral-700 dark:bg-neutral-900", shape.container)}
          style={{ padding: inset }}
        >
          <div
            className="bg-[var(--selected)] p-3"
            style={{ borderRadius: innerRadius }}
          >
            <p className="m-0 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">Nested panel</p>
            <div
              className={cn(
                "mt-2 flex h-8 items-center border border-neutral-300 bg-white px-2.5 text-[12px] text-neutral-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-400",
                shape.input
              )}
            >
              Reference number
            </div>
            <div className="mt-2 flex items-center gap-2">
              <span
                className={cn(
                  "inline-flex h-7 items-center bg-neutral-900 px-3 text-[12px] font-medium text-white dark:bg-neutral-100 dark:text-neutral-900",
                  shape.button
                )}
              >
                Check status
              </span>
              <span
                className={cn(
                  "inline-flex h-7 items-center bg-neutral-200 px-3 text-[12px] font-medium text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300",
                  shape.item
                )}
              >
                Copy
              </span>
            </div>
          </div>
        </div>
      </div>

      <LabReadout>
        <span>variant: {variant}</span>
        <span>
          inner = max(0, {shape.containerRadius} − {inset} − 1) = {innerRadius}px
        </span>
        <span>nestedRadius()</span>
      </LabReadout>
    </LabFrame>
  );
}
