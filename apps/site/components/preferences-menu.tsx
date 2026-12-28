"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useIcons, type IconComponent } from "@/lib/icon-context";
import { usePreferences } from "@/lib/preferences-context";
import { cn } from "@/lib/utils";
import type {
  AccentPreference,
  Appearance,
  Density,
  DirectionPreference,
  ShapePreference,
  TextSize,
  TypeSetPreference,
} from "@/lib/preferences";

// ---------------------------------------------------------------------------
// One panel, many entry points. The nav icon, the docs sidebar and the mobile
// menu all open the same portalled surface through PreferencesUIProvider, so
// there is only ever one dialog and focus always returns to the trigger used.
// ---------------------------------------------------------------------------

interface PreferencesUIValue {
  open: boolean;
  /** True when opened from inside the mobile menu: the menu stays mounted
   *  behind this surface, like a nested drawer. */
  nested: boolean;
  style: CSSProperties;
  anchor: HTMLElement | null;
  openPreferences: (anchor: HTMLElement | null, nested?: boolean) => void;
  closePreferences: () => void;
}

const PreferencesUIContext = createContext<PreferencesUIValue | null>(null);

export function usePreferencesUI(): PreferencesUIValue {
  const ctx = useContext(PreferencesUIContext);
  if (!ctx) throw new Error("Preferences control must be used within PreferencesUIProvider");
  return ctx;
}

const APPEARANCE: { value: Appearance; label: string; icon: "sun" | "moon" | "monitor" }[] = [
  { value: "light", label: "Light", icon: "sun" },
  { value: "dark", label: "Dark", icon: "moon" },
  { value: "system", label: "System", icon: "monitor" },
];

const DENSITY: { value: Density; label: string }[] = [
  { value: "compact", label: "Compact" },
  { value: "default", label: "Default" },
  { value: "spacious", label: "Spacious" },
];

const SHAPE: { value: ShapePreference; label: string; radius: string }[] = [
  { value: "sharp", label: "Sharp", radius: "1px" },
  // 4px on a 14px box reads as a rounded square. 7px would render a circle,
  // indistinguishable from pill.
  { value: "rounded", label: "Rounded", radius: "4px" },
  { value: "pill", label: "Pill", radius: "999px" },
];

const TEXT_SIZE: { value: TextSize; label: string; sample: number }[] = [
  { value: "default", label: "Default", sample: 13 },
  { value: "larger", label: "Larger", sample: 16 },
  { value: "largest", label: "Largest", sample: 19 },
];

const ACCENT: { value: AccentPreference; label: string; swatch: string }[] = [
  { value: "neutral", label: "Neutral", swatch: "#6B97FF" },
  { value: "kahel", label: "Kahel", swatch: "#ff5800" },
  { value: "cobalt", label: "Cobalt", swatch: "#1746C7" },
  { value: "crimson", label: "Crimson", swatch: "#B91F45" },
  { value: "sun", label: "Sun", swatch: "oklch(0.859 0.153 92.4)" },
];

// Internal value stays "civic" for stored-preference compatibility; the label
// visitors see is "Paper" — "Direction" alone reads as RTL/layout direction.
const DIRECTION: { value: DirectionPreference; label: string; hint: string }[] = [
  { value: "default", label: "Default", hint: "Baseline interface" },
  { value: "civic", label: "Paper", hint: "Warm paper surfaces, ink-navy actions" },
];

const TYPE_SET: { value: TypeSetPreference; label: string }[] = [
  { value: "editorial", label: "Editorial" },
  { value: "interface", label: "Interface" },
  { value: "geist", label: "Geist" },
  { value: "document", label: "Document" },
];

/** One compact setting row: a short label and a small icon segmented control.
 *  Native radios keep arrow keys and screen-reader labels without custom JS. */
function OptionRow<T extends string, O extends { value: T; label: string }>({
  legend,
  group,
  value,
  options,
  onSelect,
  render,
}: {
  legend: string;
  group: string;
  value: T;
  options: readonly O[];
  onSelect: (value: T) => void;
  render: (option: O) => ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-t border-neutral-200 py-2 first:border-t-0 first:pt-0 dark:border-neutral-800">
      <span className="text-[12px] text-neutral-600 dark:text-neutral-300">{legend}</span>
      <div
        role="radiogroup"
        aria-label={legend}
        className="inline-flex shrink-0 items-center gap-0.5 rounded-lg bg-[var(--selected)] p-0.5"
      >
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <label key={option.value} className="relative cursor-pointer">
              <input
                type="radio"
                name={group}
                value={option.value}
                checked={selected}
                onChange={() => onSelect(option.value)}
                className="peer sr-only"
              />
              <span
                aria-hidden
                className={cn(
                  "flex h-7 min-w-7 items-center justify-center rounded-md px-1.5 text-[11px] transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.96]",
                  "peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--focus-ring)]",
                  selected
                    ? "bg-[var(--surface-1)] text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {render(option)}
              </span>
              <span className="sr-only">{option.label}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

/** Type set is a text-only segmented row (no icons): the set names are
 *  the labels, stacked full-width so all four fit the panel. */
function TypeSetRow() {
  const { preferences, setPreference } = usePreferences();
  return (
    <div className="border-t border-neutral-200 py-2.5 dark:border-neutral-800">
      <span className="mb-1.5 block text-[12px] text-neutral-600 dark:text-neutral-300">Type set</span>
      <div
        role="radiogroup"
        aria-label="Type set"
        className="flex w-full items-stretch gap-0.5 rounded-lg bg-[var(--selected)] p-0.5"
      >
        {TYPE_SET.map((option) => {
          const selected = option.value === preferences.typeSet;
          return (
            <label key={option.value} className="relative min-w-0 flex-1 cursor-pointer">
              <input
                type="radio"
                name="type-set"
                value={option.value}
                checked={selected}
                onChange={() => setPreference("typeSet", option.value)}
                className="peer sr-only"
              />
              <span
                className={cn(
                  "flex h-8 w-full items-center justify-center rounded-md px-2 text-[11px] font-medium transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.96]",
                  "peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--focus-ring)]",
                  selected
                    ? "bg-[var(--surface-1)] text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {option.label}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

function PreferencesPanel() {
  const icons = useIcons();
  const XIcon = icons.x;
  const RotateIcon = icons["rotate-ccw"];
  const { preferences, setPreference, reset } = usePreferences();
  const { open, nested, style, anchor, closePreferences } = usePreferencesUI();
  const reduceMotion = useReducedMotion() ?? false;

  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // The provider measures the anchor before opening, so the panel can grow
  // from the trigger and clamp itself inside the viewport.
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        closePreferences();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!panelRef.current?.contains(target) && !anchor?.contains(target)) {
        closePreferences();
      }
    };
    const onFocusOut = (event: FocusEvent) => {
      const next = event.relatedTarget as Node | null;
      if (next && !panelRef.current?.contains(next) && !anchor?.contains(next)) {
        closePreferences();
      }
    };
    window.addEventListener("keydown", onKey, true);
    document.addEventListener("pointerdown", onPointerDown, true);
    window.addEventListener("scroll", closePreferences, true);
    const panel = panelRef.current;
    panel?.addEventListener("focusout", onFocusOut);
    return () => {
      window.removeEventListener("keydown", onKey, true);
      document.removeEventListener("pointerdown", onPointerDown, true);
      window.removeEventListener("scroll", closePreferences, true);
      panel?.removeEventListener("focusout", onFocusOut);
    };
  }, [open, anchor, closePreferences]);

  const enter = reduceMotion
    ? { opacity: 0 }
    : { opacity: 0, transform: "translateY(-4px) scale(0.97)" };
  const rest = { opacity: 1, transform: "translateY(0px) scale(1)" };
  const exit = reduceMotion
    ? { opacity: 0 }
    : { opacity: 0, transform: "translateY(-2px) scale(0.99)" };

  return (
    <AnimatePresence initial={false}>
      {open && nested ? (
        <motion.div
          key="nested-backdrop"
          aria-hidden
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
          onClick={closePreferences}
          className="fixed inset-0 z-[65] bg-black/30"
        />
      ) : null}
      {open && (
        <motion.div
          key="preferences-panel"
          ref={panelRef}
          id="pilipinas-preferences"
          role="dialog"
          aria-modal="false"
          aria-label="Appearance and interface preferences"
          initial={enter}
          animate={rest}
          exit={exit}
          transition={{ duration: reduceMotion ? 0.12 : 0.16, ease: [0.23, 1, 0.32, 1] }}
          style={style}
          className="not-typeset fixed z-[70] flex max-h-[calc(100vh-24px)] flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-[var(--popover)] text-neutral-900 shadow-[var(--shadow-6)] dark:border-neutral-800 dark:text-neutral-100"
        >
          <div className="flex shrink-0 items-center justify-between gap-2 px-4 pb-2 pt-3">
            <p className="text-[12px] font-semibold leading-4 text-foreground">
              Interface preferences
            </p>
            <button
              ref={closeRef}
              type="button"
              aria-label="Close preferences"
              onClick={closePreferences}
              className="flex size-7 shrink-0 items-center justify-center rounded-md text-neutral-500 transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.96] hover:bg-[var(--hover)] hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:text-neutral-400 dark:hover:text-neutral-100"
            >
              <XIcon size={15} strokeWidth={2} aria-hidden />
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-1">
            <OptionRow
              legend="Theme"
              group="appearance"
              value={preferences.appearance}
              options={APPEARANCE}
              onSelect={(value) => setPreference("appearance", value)}
              render={(option) => {
                const Icon: IconComponent = icons[option.icon];
                return <Icon size={14} strokeWidth={2} aria-hidden />;
              }}
            />
            <TypeSetRow />
            <OptionRow
              legend="Text size"
              group="text-size"
              value={preferences.textSize}
              options={TEXT_SIZE}
              onSelect={(value) => setPreference("textSize", value)}
              render={(option) => (
                <span className="font-display leading-none" style={{ fontSize: option.sample }}>Aa</span>
              )}
            />
            <OptionRow
              legend="Density"
              group="density"
              value={preferences.density}
              options={DENSITY}
              onSelect={(value) => setPreference("density", value)}
              render={(option) => (
                <span className="flex flex-col gap-[3px]">
                  {[0, 1, 2].map((row) => (
                    <span
                      key={row}
                      className="block h-[2px] w-3 rounded-full bg-current"
                      style={{ marginBottom: option.value === "compact" ? 0 : option.value === "spacious" ? 3 : 1 }}
                    />
                  ))}
                </span>
              )}
            />
            <OptionRow
              legend="Shape"
              group="shape"
              value={preferences.shape}
              options={SHAPE}
              onSelect={(value) => setPreference("shape", value)}
              render={(option) =>
                option.value === "pill" ? (
                  <span className="h-3.5 w-5 rounded-full border border-current" aria-hidden />
                ) : (
                  <span className="size-3.5 border border-current" style={{ borderRadius: option.radius }} aria-hidden />
                )
              }
            />
            <OptionRow
              legend="Accent"
              group="accent"
              value={preferences.accent}
              options={ACCENT}
              onSelect={(value) => setPreference("accent", value)}
              render={(option) => (
                <span className="size-3 rounded-full" style={{ background: option.swatch }} />
              )}
            />
            <OptionRow
              legend="Surface direction"
              group="direction"
              value={preferences.direction}
              options={DIRECTION}
              onSelect={(value) => setPreference("direction", value)}
              render={(option) => (
                <span
                  className={cn(
                    "size-3.5 border border-current",
                    option.value === "civic" ? "rounded-sm bg-[#F5F2EA]" : "rounded-[3px] bg-[var(--surface-1)]"
                  )}
                />
              )}
            />
          </div>

          <div className="flex shrink-0 items-center justify-between gap-2 border-t border-neutral-200 px-4 py-3 dark:border-neutral-800">
            <p className="text-[10px] leading-4 text-neutral-400 dark:text-neutral-500">
              Saved on this device.
            </p>
            <button
              type="button"
              onClick={reset}
              className="inline-flex h-8 items-center gap-1.5 rounded-md px-2 text-[11px] font-medium text-neutral-600 transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.96] hover:bg-[var(--hover)] hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:text-neutral-400 dark:hover:text-neutral-100"
            >
              <RotateIcon size={12} strokeWidth={2} aria-hidden />
              Reset
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function PreferencesUIProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [nested, setNested] = useState(false);
  const [style, setStyle] = useState<CSSProperties>({});
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const [mounted] = useState(() => typeof document !== "undefined");
  const pathname = usePathname();

  const closePreferences = useCallback(() => {
    setOpen(false);
    const trigger = returnFocusRef.current;
    if (trigger?.isConnected) trigger.focus();
  }, []);

  const openPreferences = useCallback((element: HTMLElement | null, isNested = false) => {
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const width = Math.min(300, window.innerWidth - 24);
    const alignLeft = rect.left < window.innerWidth / 2;
    let left = alignLeft ? rect.left : rect.right - width;
    left = Math.max(12, Math.min(left, window.innerWidth - width - 12));

    // Prefer above the trigger. Anchoring the bottom edge means the panel can
    // be any height without ever overlapping the trigger or overflowing it.
    const spaceAbove = rect.top - 12;
    const spaceBelow = window.innerHeight - rect.bottom - 12;
    const above = spaceAbove >= 320 || spaceAbove >= spaceBelow;

    const next: CSSProperties = {
      left,
      width,
      transformOrigin: `${above ? "bottom" : "top"} ${alignLeft ? "left" : "right"}`,
      ...(above
        ? { bottom: window.innerHeight - rect.top + 8, maxHeight: Math.max(240, spaceAbove - 8) }
        : { top: rect.bottom + 8, maxHeight: Math.max(240, spaceBelow - 8) }),
    };

    setStyle(next);
    returnFocusRef.current = element;
    setAnchor(element);
    setNested(isNested);
    setOpen(true);
  }, []);

  // Close on navigation — render-phase reset, the sanctioned alternative.
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    if (open) setOpen(false);
  }

  const value = useMemo(
    () => ({ open, nested, style, anchor, openPreferences, closePreferences }),
    [open, nested, style, anchor, openPreferences, closePreferences]
  );

  return (
    <PreferencesUIContext.Provider value={value}>
      {children}
      {mounted ? createPortal(<PreferencesPanel />, document.body) : null}
    </PreferencesUIContext.Provider>
  );
}

/** Icon-only trigger. Used in the nav, the docs sidebar and the mobile menu. */
export function PreferencesIconButton({
  className,
  nested = false,
}: {
  className?: string;
  /** True inside the mobile menu: the menu stays mounted behind the panel. */
  nested?: boolean;
}) {
  const { open, openPreferences, closePreferences } = usePreferencesUI();
  const icons = useIcons();
  const SlidersIcon = icons["sliders-horizontal"];
  const ref = useRef<HTMLButtonElement>(null);

  return (
    <button
      ref={ref}
      type="button"
      onClick={() =>
        open ? closePreferences() : openPreferences(ref.current, nested)
      }
      aria-haspopup="dialog"
      aria-expanded={open}
      aria-label="Appearance and interface preferences"
      title="Appearance and interface preferences"
      className={cn(
        "relative flex size-8 items-center justify-center rounded-md text-neutral-600 transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.96] hover:bg-[var(--hover)] hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:text-neutral-400 dark:hover:text-neutral-100",
        className
      )}
    >
      <SlidersIcon size={16} strokeWidth={2} aria-hidden />
      <span
        aria-hidden
        className="absolute bottom-1 right-1 size-[5px] rounded-full ring-1 ring-[var(--surface-1)]"
        style={{ background: "var(--fluid-accent)" }}
      />
    </button>
  );
}

