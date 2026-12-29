"use client";

import {
  forwardRef,
  useMemo,
  useRef,
  useState,
  useEffect,
  useCallback,
  useId,
  type HTMLAttributes,
} from "react";
import { motion, useMotionValue, animate, type Transition } from "motion/react";
import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cn } from "@/lib/utils";
import { fontWeights } from "@/lib/font-weight";
import { spring } from "@/lib/springs";
import { omit } from "@/lib/omit";
import { useSize, type SizeVariant } from "@/lib/size-context";
import { nestedRadius, useShape } from "@/lib/shape-context";

// ---------------------------------------------------------------------------
// Switch is a whole labeled row: a click anywhere on it toggles, and the thumb
// can be dragged across the track. The thumb's x lives in a motion value that
// the pointer writes directly during a drag and that springs to its resting
// spot otherwise. Hover stretches the thumb into a pill; press stretches it
// further and squashes it. `checked` is always owned by the parent: the
// switch never flips itself, it only calls onToggle.
//
// Presentations, all one primitive: bare (aria-label only), with the setting
// label, with leading or trailing state words ("No / Yes"), and with a
// description under the label. A settings row (words left, switch right) is
// consumer composition around the bare form. No layout prop.
// ---------------------------------------------------------------------------

interface SwitchProps extends HTMLAttributes<HTMLDivElement> {
  /** The setting's name, rendered beside the switch and announced with it.
   *  Optional: a bare switch (compact controls, another element carries the
   *  words) names itself with `aria-label` instead. */
  label?: string;
  /** Secondary explanatory text under the label, linked to the switch with
   *  `aria-describedby`. Never replaces the label as the accessible name. */
  description?: string;
  /** State word shown before the track (e.g. "No", "Off"). Visual only:
   *  `aria-checked` carries the state, so these spans are aria-hidden.
   *  The side matching `checked` takes foreground + semibold weight. */
  leadingLabel?: string;
  /** State word shown after the track (e.g. "Yes", "On"). Same treatment
   *  as `leadingLabel`. */
  trailingLabel?: string;
  checked: boolean;
  /** Called by a click, the keyboard, or a drag released past the
   *  midpoint. Update `checked` here. */
  onToggle: () => void;
  disabled?: boolean;
  /** Blocks interaction without dimming: the switch still reads as a
   *  setting, it just cannot be changed here. */
  readOnly?: boolean;
  /** Form field name, passed to the primitive's hidden input. */
  name?: string;
  /** Value submitted when on. Defaults to the primitive's ("on"). */
  value?: string;
  /** Must be on before the surrounding form submits. */
  required?: boolean;
  /** Track treatment, mirroring Slider's vocabulary. "pill" (default) is
   *  the Fluid track with the elongating thumb. "bar" is the thicker fused
   *  track (28px, 24px compact) with a pill grip thumb; pressing scales the
   *  thumb down instead of stretching it. Same primitive, springs, and
   *  drag commit either way. */
  track?: "pill" | "bar";
  /** Overrides the thumb's spring (spring.moderate by default). */
  thumbTransition?: Transition;
  /** Pins the switch to one step of the size ladder.
   *  Omitted, it follows the surrounding SizeProvider. */
  size?: SizeVariant;
}

// Track/thumb geometry per ladder step. The hover pill-extend is the same 2px
// at both steps; only the press extend/squash scales down with the thumb, so the
// compact switch keeps the same feel.
const METRICS = {
  default: {
    trackWidth: 34,
    trackHeight: 20,
    thumbSize: 16,
    pillExtend: 2,
    pressExtend: 4,
    pressShrink: 4,
  },
  compact: {
    trackWidth: 28,
    trackHeight: 16,
    thumbSize: 12,
    pillExtend: 2,
    pressExtend: 3,
    pressShrink: 3,
  },
} as const;

// 2px between a resting thumb and every track edge: each track is its thumb
// plus 4 (20 = 16 + 4, 16 = 12 + 4), so the thumb sits centered.
const THUMB_OFFSET = 2;

// Bar geometry, scaled from Slider's bar track (28px fused track, pill grip
// thumb inset 3px, concentric radii): the thumb is a 26×22 grip pill in a
// 46×28 track (22×18 in 40×24 compact), so travel stays a readable 14px/12px.
const BAR_METRICS = {
  default: { trackWidth: 46, trackHeight: 28, thumbWidth: 26, thumbHeight: 22, gripHeight: 10 },
  compact: { trackWidth: 40, trackHeight: 24, thumbWidth: 22, thumbHeight: 18, gripHeight: 8 },
} as const;
const BAR_OFFSET = 3;
// Bar press microinteraction: the grip thumb scales down while held
// (no elongation, unlike the pill thumb). Scale is a transform, so the
// root MotionConfig reduced-motion setting stills it for free.
const BAR_PRESS_SCALE = 0.85;
// Pointer travel (px) before a press turns into a drag. Under it the
// gesture stays a click, so a tap that wobbles a pixel still toggles.
const DRAG_DEAD_ZONE = 2;

const Switch = forwardRef<HTMLDivElement, SwitchProps>(
  (
    {
      label,
      description,
      leadingLabel,
      trailingLabel,
      checked,
      onToggle,
      disabled = false,
      readOnly = false,
      name,
      value,
      required,
      track = "pill",
      thumbTransition,
      size,
      className,
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledBy,
      "aria-describedby": ariaDescribedBy,
      ...props
    },
    ref,
  ) => {
    const labelId = useId();
    const descriptionId = useId();
    // Disabled and read-only both stand the whole row down: no drag, no
    // click, no Enter. The primitive enforces the same on its own input.
    const interactive = !disabled && !readOnly;
    const hasMounted = useRef(false);
    const [hovered, setHovered] = useState(false);
    const [pressed, setPressed] = useState(false);
    const sizeClasses = useSize(size);
    // Sharp squares the track and thumb; rounded and pill keep the pill.
    const shape = useShape();
    const sharp = shape.variant === "sharp";
    const bar = track === "bar";
    const barMetrics = BAR_METRICS[sizeClasses.variant];
    // One metrics shape for the drag math below: bar folds its thumb width
    // into thumbSize and zeroes the pill stretches, so clamps and midpoints
    // read identically in both variants. Memoized: the drag callbacks close
    // over it and must not churn every render.
    const sizeVariant = sizeClasses.variant;
    const m = useMemo(
      () =>
        bar
          ? {
              trackWidth: barMetrics.trackWidth,
              trackHeight: barMetrics.trackHeight,
              thumbSize: barMetrics.thumbWidth,
              pillExtend: 0,
              pressExtend: 0,
              pressShrink: 0,
            }
          : METRICS[sizeVariant],
      // eslint-disable-next-line react-hooks/exhaustive-deps -- barMetrics derives from sizeVariant
      [bar, sizeVariant],
    );
    const thumbOffset = bar ? BAR_OFFSET : THUMB_OFFSET;
    const thumbTravel = m.trackWidth - m.thumbSize - thumbOffset * 2;
    // Bar radii follow Slider's bar: track takes the container role's
    // radius; thumb takes that minus the 3px inset and 1px border.
    const barTrackRadius = shape.containerRadius;
    const barThumbRadius = nestedRadius(barTrackRadius, BAR_OFFSET, 1);

    // Drag refs (not state to avoid re-renders during drag)
    const dragging = useRef(false);
    // didDrag outlives the pointerup by one frame so the click fired by
    // the same release can be swallowed.
    const didDrag = useRef(false);
    // Non-null only while a press is in progress; move, up and cancel
    // ignore events without it.
    const pointerStart = useRef<{
      clientX: number;
      originX: number;
    } | null>(null);

    // The thumb's x is a motion value, not state: a drag writes it on every
    // pointermove without re-rendering, and springs pick up from wherever it
    // was left. It starts at the resting spot for `checked`, so a switch that
    // mounts on doesn't slide across.
    const motionX = useMotionValue(
      checked ? thumbOffset + thumbTravel : thumbOffset
    );

    useEffect(() => {
      hasMounted.current = true;
    }, []);

    // Thumb shape (pill): press wins over hover: +pillExtend wide on hover,
    // +pressExtend wide and pressShrink shorter on press, y moved down by
    // half the shrink so it squashes toward its center line. Bar keeps a
    // fixed layout box and scales instead (see the thumb render), so its
    // extends are 0 and thumbY is just the inset.
    const thumbWidth = pressed
      ? m.thumbSize + m.pressExtend
      : hovered
        ? m.thumbSize + m.pillExtend
        : m.thumbSize;
    const thumbHeight = bar
      ? barMetrics.thumbHeight
      : pressed
        ? m.thumbSize - m.pressShrink
        : m.thumbSize;
    const thumbY = bar
      ? BAR_OFFSET
      : pressed
        ? THUMB_OFFSET + m.pressShrink / 2
        : THUMB_OFFSET;
    // When checked, the extra width grows leftward (x backs off by extraWidth),
    // so the outer edge stays pinned at the inset from the track end instead
    // of poking past it.
    const extraWidth = thumbWidth - m.thumbSize;
    const thumbX = checked
      ? thumbOffset + thumbTravel - extraWidth
      : thumbOffset;

    // Sync motionX when thumbX changes (hover, press, checked). Mid-drag the
    // pointer owns x, so this stands down; otherwise x springs on
    // thumbTransition, or spring.moderate by default.
    useEffect(() => {
      if (dragging.current) return;
      if (!hasMounted.current) {
        motionX.set(thumbX);
      } else {
        animate(motionX, thumbX, thumbTransition ?? spring.moderate);
      }
    }, [thumbX, motionX, thumbTransition]);

    // --- Pointer handlers ---

    const handlePointerDown = useCallback(
      (e: React.PointerEvent<HTMLDivElement>) => {
        if (!interactive) return;
        if (e.pointerType === "mouse" && e.button !== 0) return;
        setPressed(true);
        dragging.current = false;
        didDrag.current = false;
        pointerStart.current = {
          clientX: e.clientX,
          // Start from where the thumb is now (even mid-spring), so the
          // first drag frame doesn't jump.
          originX: motionX.get(),
        };
        // Capture keeps move and up events on the row after the pointer
        // leaves it, so a drag can overshoot the track and still release.
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      },
      [interactive, motionX]
    );

    const handlePointerMove = useCallback(
      (e: React.PointerEvent<HTMLDivElement>) => {
        if (!pointerStart.current) return;
        const delta = e.clientX - pointerStart.current.clientX;

        // Under the 2px dead zone this is still a click; past it, the thumb
        // follows the pointer 1:1.
        if (!dragging.current) {
          if (Math.abs(delta) < DRAG_DEAD_ZONE) return;
          dragging.current = true;
        }

        // Clamp with the pressed width (the thumb stays stretched for the
        // whole drag), so it never pokes past either end of the track.
        const dragMin = thumbOffset;
        const pressedThumbWidth = m.thumbSize + m.pressExtend;
        const dragMax = m.trackWidth - thumbOffset - pressedThumbWidth;
        const rawX = pointerStart.current.originX + delta;
        motionX.set(Math.max(dragMin, Math.min(dragMax, rawX)));
      },
      [motionX, m, thumbOffset]
    );

    const handlePointerUp = useCallback(
      () => {
        if (!pointerStart.current) return;
        setPressed(false);

        if (dragging.current) {
          // The release that ends a drag still fires a click; the row's
          // onClick and the primitive's onCheckedChange both check didDrag,
          // so a drag never toggles twice.
          didDrag.current = true;
          dragging.current = false;

          const currentX = motionX.get();
          const dragMin = thumbOffset;
          const pressedThumbWidth = m.thumbSize + m.pressExtend;
          const dragMax = m.trackWidth - thumbOffset - pressedThumbWidth;
          const midpoint = (dragMin + dragMax) / 2;

          // Past the midpoint of the drag range means on, short of it means
          // off, whichever side the drag started from.
          const shouldBeOn = currentX > midpoint;

          // A side change toggles, and the parent's new `checked` moves
          // thumbX, so the sync effect springs on from where the drag let go.
          // On the same side thumbX may not change at all, so spring home here.
          if (shouldBeOn !== checked) {
            onToggle();
          } else {
            // Snap back to current resting position (un-pressed)
            const snapTarget = checked
              ? thumbOffset + thumbTravel
              : thumbOffset;
            animate(motionX, snapTarget, thumbTransition ?? spring.moderate);
          }

          requestAnimationFrame(() => {
            didDrag.current = false;
          });
        }

        pointerStart.current = null;
      },
      [checked, onToggle, motionX, thumbOffset, thumbTransition, m, thumbTravel]
    );

    const handlePointerCancel = useCallback(
      () => {
        if (!pointerStart.current) return;
        setPressed(false);

        if (dragging.current) {
          dragging.current = false;
          // Gesture cancelled by the system: snap back without toggling
          const snapTarget = checked
            ? thumbOffset + thumbTravel
            : thumbOffset;
          animate(motionX, snapTarget, thumbTransition ?? spring.moderate);
        }

        pointerStart.current = null;
      },
      [checked, motionX, thumbOffset, thumbTransition, thumbTravel]
    );

    return (
      <div
        ref={ref}
        className={cn(
          // The whole row is the pointer target. touch-none stops the browser
          // from claiming a horizontal drag as a scroll (which would cancel
          // it); select-none keeps a drag from selecting the label.
          "relative z-10 flex items-center select-none touch-none",
          interactive ? "cursor-pointer" : "cursor-default",
          sizeClasses.gap,
          sizeClasses.px,
          sizeClasses.variant === "compact" ? "py-1" : "py-2",
          disabled && "opacity-50 pointer-events-none",
          className
        )}
        // Hover is mouse-only: a finger has no hover, so on touch the thumb
        // only ever takes the press shape.
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setHovered(true);
        }}
        onPointerLeave={() => setHovered(false)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        // Enter activates like a native button. Space is left to the
        // primitive, which toggles on keyup and prevents the default.
        onKeyDown={(e) => {
          if (!interactive || e.defaultPrevented) return;
          if (e.key === "Enter") {
            e.preventDefault();
            onToggle();
          }
        }}
        // A click anywhere on the row, label included, toggles, unless it is
        // the click that ends a drag.
        onClick={() => {
          if (!interactive || didDrag.current) return;
          onToggle();
        }}
        {...props}
      >
        {/* Leading state word (variant: labels on both sides). aria-hidden:
            aria-checked already announces the state; the active side reads
            by weight + foreground, not color alone. */}
        {leadingLabel ? (
          <span
            aria-hidden
            className={cn(
              sizeClasses.text,
              "[text-box:trim-both_cap_alphabetic]",
              checked ? "text-muted-foreground" : "text-foreground",
            )}
            style={{
              fontVariationSettings: checked ? fontWeights.normal : fontWeights.semibold,
            }}
          >
            {leadingLabel}
          </span>
        ) : null}

        {/* Switch */}
        <SwitchPrimitive.Root
          checked={checked}
          name={name}
          value={value}
          required={required}
          readOnly={readOnly}
          // The visible label names the switch when there is one; a bare
          // switch takes the consumer's aria-label / aria-labelledby. The
          // description joins any caller-supplied describedby.
          aria-labelledby={label ? labelId : ariaLabelledBy}
          aria-label={label ? undefined : ariaLabel}
          aria-describedby={
            description
              ? [ariaDescribedBy, descriptionId].filter(Boolean).join(" ")
              : ariaDescribedBy
          }
          // Base UI passes (checked, eventDetails); narrow to () => void for our onToggle.
          onCheckedChange={() => {
            if (didDrag.current) return;
            onToggle();
          }}
          disabled={disabled}
          tabIndex={0}
          className={cn(
            "relative shrink-0 outline-none cursor-pointer",
            sharp ? "rounded-none" : bar ? undefined : "rounded-full",
            "transition-colors duration-80",
            // Only on :focus-visible, so a click leaves no ring. The 2px
            // offset is filled with the background to part it from the track.
            "focus-visible:ring-1 focus-visible:ring-[color:var(--focus-ring,#6B97FF)] focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          )}
          style={{
            width: m.trackWidth,
            height: m.trackHeight,
            // Bar track radius is the container role's, concentric with the
            // grip thumb inside it (Slider's bar law).
            borderRadius: bar && !sharp ? barTrackRadius : undefined,
            // On: the accent (--fluid-accent, #6B97FF without the token),
            // mixing in 8% black on hover. Off: --accent, mixing in 10% of the
            // overlay color on hover (darker in light mode, lighter in dark),
            // crossfaded by transition-colors over 80ms.
            backgroundColor: checked
              ? hovered
                ? "color-mix(in oklab, var(--fluid-accent, #6B97FF), black 8%)"
                : "var(--fluid-accent, #6B97FF)"
              : hovered
                ? "color-mix(in oklab, var(--accent), rgb(var(--overlay)) 10%)"
                : "var(--accent)",
          }}
          // The primitive toggles through onCheckedChange; stopping the click
          // here keeps the row's onClick from toggling a second time.
          onClick={(e) => e.stopPropagation()}
        >
          <SwitchPrimitive.Thumb
            // Renders Base UI's thumb as the motion.span. Motion claims
            // onDrag* and onAnimationStart for its own callbacks, so the DOM drag
            // and animation handlers are dropped before spreading the rest; Base
            // UI's style is kept and x is layered on top.
            render={(props) => {
              const { style: baseStyle, ...baseProps } =
                props as React.HTMLAttributes<HTMLSpanElement>;
              const rest = omit(baseProps, [
                "onDrag",
                "onDragStart",
                "onDragEnd",
                "onAnimationStart",
                "onAnimationEnd",
                "onAnimationIteration",
              ]);
              return (
                <motion.span
                  {...rest}
                  // Pinned to the top-left and placed only by the x and y transforms;
                  // width and height carry the pill hover/press shapes. Bar
                  // keeps a fixed grip box (flex centers the grip line) and
                  // scales on press instead of elongating.
                  className={cn(
                    "absolute top-0 left-0 bg-white shadow-sm",
                    bar ? "flex items-center justify-center" : "block",
                    sharp ? "rounded-none" : bar ? undefined : "rounded-full",
                  )}
                  initial={false}
                  style={{
                    ...(baseStyle as React.CSSProperties | undefined),
                    x: motionX,
                    borderRadius: bar && !sharp ? barThumbRadius : undefined,
                  }}
                  animate={{
                    y: thumbY,
                    width: thumbWidth,
                    height: thumbHeight,
                    scale: bar ? (pressed ? BAR_PRESS_SCALE : 1) : 1,
                  }}
                  // Duration 0 on the first render (initial={false} already skips the
                  // entrance), then shape changes ride the same spring as x.
                  transition={hasMounted.current ? (thumbTransition ?? spring.moderate) : { duration: 0 }}
                >
                  {bar ? (
                    <span
                      aria-hidden
                      className="block w-[2px] shrink-0 rounded-full bg-muted-foreground/50"
                      style={{ height: barMetrics.gripHeight }}
                    />
                  ) : null}
                </motion.span>
              );
            }}
          />
        </SwitchPrimitive.Root>

        {/* Trailing state word (variant: labels on both sides, or a single
            state label after the track). Same aria-hidden + weight rule as
            the leading word. */}
        {trailingLabel ? (
          <span
            aria-hidden
            className={cn(
              sizeClasses.text,
              "[text-box:trim-both_cap_alphabetic]",
              checked ? "text-foreground" : "text-muted-foreground",
            )}
            style={{
              fontVariationSettings: checked ? fontWeights.semibold : fontWeights.normal,
            }}
          >
            {trailingLabel}
          </span>
        ) : null}

        {/* Label + description stack. The label is the accessible name
            (aria-labelledby above); the description is linked by
            aria-describedby and wraps in the remaining row width. */}
        {label || description ? (
          <span className="flex min-w-0 flex-col gap-0.5">
            {label ? (
              <span
                id={labelId}
                className={cn(
                  // No text-box trim here (unlike the single-line state
                  // words above): the label wraps, and trim strips the
                  // half-leading off the first/last lines, collapsing the
                  // rhythm of a two-line label. The body role's leading
                  // (20px on 13px) carries every line evenly; items-center
                  // on the row keeps a one-line label centered on the track.
                  // text-pretty avoids a lone orphan word on the last line.
                  "text-pretty transition-[color] duration-80",
                  sizeClasses.text,
                  // Brightens when on (muted → foreground over 80ms), so
                  // on/off reads in the label as well as the track color.
                  checked ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {label}
              </span>
            ) : null}
            {description ? (
              <span
                id={descriptionId}
                className={cn(sizeClasses.type.caption, "text-pretty text-muted-foreground")}
                style={{ fontVariationSettings: fontWeights.normal }}
              >
                {description}
              </span>
            ) : null}
          </span>
        ) : null}
      </div>
    );
  }
);

Switch.displayName = "Switch";

export { Switch };
export type { SwitchProps };
