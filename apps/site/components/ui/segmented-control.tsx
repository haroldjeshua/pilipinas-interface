"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { spring } from "@/lib/springs";
import { useFluidHover, useRegisterFluidHoverItem } from "@/hooks/use-fluid-hover";
import { FluidHoverHighlight } from "@/components/fluid-hover-highlight";

export interface SegmentOption {
  value: string;
  label: string;
  /** Render this instead of the text label; label still names the control
   *  for assistive technology. */
  icon?: ReactNode;
}

function SegmentButton({
  option,
  index,
  selected,
  active,
  registerItem,
  setRef,
  onSelect,
  onMove,
}: {
  option: SegmentOption;
  index: number;
  selected: boolean;
  active: boolean;
  registerItem: ((index: number, element: HTMLElement | null) => void) | undefined;
  setRef: (element: HTMLButtonElement | null) => void;
  onSelect: () => void;
  onMove: (delta: number) => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  useRegisterFluidHoverItem(registerItem, index, ref);
  return (
    <button
      ref={(el) => { ref.current = el; setRef(el); }}
      type="button"
      role="radio"
      tabIndex={selected ? 0 : -1}
      aria-checked={selected}
      aria-label={option.icon ? option.label : undefined}
      title={option.icon ? option.label : undefined}
      data-fluid-hover-active={active ? "" : undefined}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowDown") {
          event.preventDefault();
          onMove(1);
        }
        if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
          event.preventDefault();
          onMove(-1);
        }
      }}
      className={cn(
        "relative z-10 inline-flex h-8 min-w-0 items-center justify-center rounded-md text-[12px] font-medium transition-[color,transform] duration-150 ease-out active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]",
        option.icon ? "w-9 shrink-0 px-0" : "px-3",
        selected
          ? "text-neutral-50 dark:text-neutral-900"
          : "text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
      )}
    >
      {option.icon ?? <span className="truncate">{option.label}</span>}
    </button>
  );
}

/** A small set of mutually exclusive choices as one strip. The selected
 *  fill is a single absolutely positioned element, so it travels across
 *  the whole strip instead of being clipped inside one button. Hover uses
 *  the shared fluid hover highlight, which glides from item to item with
 *  the pointer. Arrow keys move and select, following the radiogroup
 *  pattern with roving tabindex: only the selected segment is a tab stop. */
export function SegmentedControl({
  options,
  value,
  onChange,
  label,
  className,
}: {
  options: readonly SegmentOption[];
  value: string;
  onChange: (value: string) => void;
  label: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const hover = useFluidHover<HTMLDivElement>(containerRef, { axis: "x", nearest: true });
  const [box, setBox] = useState({ x: 0, y: 0, width: 0, height: 0 });
  const [measured, setMeasured] = useState(false);

  const activeIndex = Math.max(0, options.findIndex((option) => option.value === value));

  const measure = useCallback(() => {
    const parent = containerRef.current;
    const item = itemRefs.current[activeIndex];
    if (!parent || !item) return;
    // Measure the item's own box, never the container's height: deriving
    // height from top/bottom insets stretches the fill over every wrapped
    // row on narrow screens.
    setBox({ x: item.offsetLeft, y: item.offsetTop, width: item.offsetWidth, height: item.offsetHeight });
    setMeasured(true);
  }, [activeIndex]);

  useEffect(() => {
    measure();
    const observer = new ResizeObserver(measure);
    if (containerRef.current) observer.observe(containerRef.current);
    for (const item of itemRefs.current) if (item) observer.observe(item);
    return () => observer.disconnect();
  }, [measure, options.length]);

  const move = (delta: number) => {
    const next = (activeIndex + delta + options.length) % options.length;
    onChange(options[next].value);
    itemRefs.current[next]?.focus();
  };

  return (
    <div
      ref={containerRef}
      role="radiogroup"
      aria-label={label}
      className={cn("relative inline-flex max-w-full gap-1 rounded-lg border border-neutral-200 p-1 dark:border-neutral-800", className)}
    >
      <FluidHoverHighlight hover={hover} className="rounded-md" transition={spring.fast} />
      {measured ? (
        <motion.span
          aria-hidden
          className="absolute left-0 top-0 rounded-md bg-neutral-900 dark:bg-neutral-100"
          initial={false}
          animate={{ x: box.x, y: box.y, width: box.width, height: box.height }}
          transition={spring.moderate}
        />
      ) : null}
      {options.map((option, index) => (
        <SegmentButton
          key={option.value}
          option={option}
          index={index}
          selected={index === activeIndex}
          active={index === hover.activeIndex}
          registerItem={hover.registerItem}
          setRef={(el) => { itemRefs.current[index] = el; }}
          onSelect={() => onChange(option.value)}
          onMove={move}
        />
      ))}
    </div>
  );
}
