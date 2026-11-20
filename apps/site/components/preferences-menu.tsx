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
} from "@/lib/preferences";

// ---------------------------------------------------------------------------
// One panel, many entry points. The nav icon, the docs sidebar and the mobile
// menu all open the same portalled surface through PreferencesUIProvider, so
// there is only ever one dialog and focus always returns to the trigger used.
// ---------------------------------------------------------------------------

interface PreferencesUIValue {
  open: boolean;
  style: CSSProperties;
  anchor: HTMLElement | null;
  openPreferences: (anchor: HTMLElement | null) => void;
  closePreferences: () => void;
}

const PreferencesUIContext = createContext<PreferencesUIValue | null>(null);

function usePreferencesUI(): PreferencesUIValue {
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
  { value: "rounded", label: "Rounded", radius: "7px" },
  { value: "pill", label: "Pill", radius: "999px" },
];

const TEXT_SIZE: { value: TextSize; label: string; sample: number }[] = [
  { value: "default", label: "Default", sample: 13 },
  { value: "larger", label: "Larger", sample: 16 },
  { value: "largest", label: "Largest", sample: 19 },
];

const ACCENT: { value: AccentPreference; label: string; swatch: string }[] = [
  { value: "neutral", label: "Neutral", swatch: "#6B97FF" },
  { value: "pilipinas", label: "Pilipinas", swatch: "#B15B3A" },
];

const DIRECTION: { value: DirectionPreference; label: string; hint: string }[] = [
  { value: "default", label: "Default", hint: "Baseline interface" },
  { value: "civic", label: "Civic", hint: "Paper and ink" },
];

/** Native radio behind a choice chip: arrow keys, labels and AT for free. */
function Chip<T extends string>({
  group,
  value,
  current,
  onSelect,
  children,
  align = "center",
}: {
  group: string;
  value: T;
  current: T;
  onSelect: (value: T) => void;
  children: ReactNode;
  align?: "center" | "start";
}) {
  const selected = current === value;
  return (
    <label className="relative min-w-0 flex-1 cursor-pointer">
      <input
        type="radio"
        name={group}
        value={value}
        checked={selected}
        onChange={() => onSelect(value)}
        className="peer sr-only"
      />
      <span
        className={cn(
          "flex h-10 items-center rounded-lg border px-2.5 text-[12px] font-medium leading-4",
          "transition-[transform,background-color,border-color,color] duration-150 ease-out active:scale-[0.96]",
          "peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--focus-ring)] peer-focus-visible:ring-offset-1",
          align === "center" ? "justify-center gap-2 text-center" : "justify-start gap-2",
          selected
            ? "border-neutral-900 bg-neutral-900 text-neutral-50 dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900"
            : "border-neutral-200 text-neutral-600 hover:border-neutral-300 hover:bg-[var(--hover)] dark:border-neutral-700 dark:text-neutral-400 dark:hover:border-neutral-600 dark:hover:text-neutral-200"
        )}
      >
        {children}
      </span>
    </label>
  );
}

function Group({ legend, children }: { legend: string; children: ReactNode }) {
  return (
    <fieldset className="border-t border-neutral-200 py-3.5 first:border-t-0 first:pt-0 dark:border-neutral-800">
      <legend className="sr-only">{legend}</legend>
      <p
        aria-hidden
        className="mb-2 text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-400 dark:text-neutral-500"
      >
        {legend}
      </p>
      <div className="flex gap-2">{children}</div>
    </fieldset>
  );
}

function PreferencesPanel() {
  const icons = useIcons();
  const XIcon = icons.x;
  const RotateIcon = icons["rotate-ccw"];
  const { preferences, setPreference, reset } = usePreferences();
  const { open, style, anchor, closePreferences } = usePreferencesUI();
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
      {open && (
        <motion.div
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
          <div className="flex shrink-0 items-start justify-between gap-3 px-4 pb-3.5 pt-4">
            <div className="min-w-0">
              <p className="font-display text-[15px] font-medium leading-5 tracking-tight">
                Interface preferences
              </p>
              <p className="mt-0.5 text-[11px] leading-4 text-neutral-500 dark:text-neutral-400">
                Appearance and accessibility, across the whole site.
              </p>
            </div>
            <button
              ref={closeRef}
              type="button"
              aria-label="Close preferences"
              onClick={closePreferences}
              className="flex size-7 shrink-0 items-center justify-center rounded-md text-neutral-500 transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.96] hover:bg-[var(--hover)] hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:text-neutral-400 dark:hover:text-neutral-100"
            >
              <XIcon size={15} strokeWidth={1.5} aria-hidden />
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-1">
            <Group legend="Appearance">
              {APPEARANCE.map((option) => {
                const Icon: IconComponent = icons[option.icon];
                return (
                  <Chip
                    key={option.value}
                    group="appearance"
                    value={option.value}
                    current={preferences.appearance}
                    onSelect={(value) => setPreference("appearance", value)}
                  >
                    <Icon size={14} strokeWidth={1.5} aria-hidden />
                    {option.label}
                  </Chip>
                );
              })}
            </Group>

            <Group legend="Text size">
              {TEXT_SIZE.map((option) => (
                <Chip
                  key={option.value}
                  group="text-size"
                  value={option.value}
                  current={preferences.textSize}
                  onSelect={(value) => setPreference("textSize", value)}
                >
                  <span aria-hidden className="font-display leading-none" style={{ fontSize: option.sample }}>
                    Aa
                  </span>
                  <span>{option.label}</span>
                </Chip>
              ))}
            </Group>

            <Group legend="Density">
              {DENSITY.map((option) => (
                <Chip
                  key={option.value}
                  group="density"
                  value={option.value}
                  current={preferences.density}
                  onSelect={(value) => setPreference("density", value)}
                >
                  {option.label}
                </Chip>
              ))}
            </Group>

            <Group legend="Shape">
              {SHAPE.map((option) => (
                <Chip
                  key={option.value}
                  group="shape"
                  value={option.value}
                  current={preferences.shape}
                  onSelect={(value) => setPreference("shape", value)}
                >
                  <span aria-hidden className="size-3.5 shrink-0 border border-current" style={{ borderRadius: option.radius }} />
                  {option.label}
                </Chip>
              ))}
            </Group>

            <Group legend="Accent">
              {ACCENT.map((option) => (
                <Chip
                  key={option.value}
                  group="accent"
                  value={option.value}
                  current={preferences.accent}
                  onSelect={(value) => setPreference("accent", value)}
                  align="start"
                >
                  <span aria-hidden className="size-3 shrink-0 rounded-full" style={{ background: option.swatch }} />
                  <span className="truncate">{option.label}</span>
                </Chip>
              ))}
            </Group>

            <Group legend="Visual direction">
              {DIRECTION.map((option) => (
                <Chip
                  key={option.value}
                  group="direction"
                  value={option.value}
                  current={preferences.direction}
                  onSelect={(value) => setPreference("direction", value)}
                  align="start"
                >
                  <span className="flex min-w-0 flex-col">
                    <span className="truncate">{option.label}</span>
                    <span className="truncate text-[10px] opacity-60">{option.hint}</span>
                  </span>
                </Chip>
              ))}
            </Group>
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
              <RotateIcon size={12} strokeWidth={1.5} aria-hidden />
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

  const openPreferences = useCallback((anchor: HTMLElement | null) => {
    if (!anchor) return;
    const rect = anchor.getBoundingClientRect();
    const width = Math.min(372, window.innerWidth - 24);
    const estimatedHeight = 520;
    const alignLeft = rect.left < window.innerWidth / 2;

    let left = alignLeft ? rect.left : rect.right - width;
    left = Math.max(12, Math.min(left, window.innerWidth - width - 12));

    let top = rect.bottom + 8;
    let vertical = "top";
    if (top + estimatedHeight > window.innerHeight - 12 && rect.top - 8 - estimatedHeight > 12) {
      top = Math.max(12, rect.top - 8 - estimatedHeight);
      vertical = "bottom";
    }
    const maxHeight =
      vertical === "top"
        ? Math.max(240, window.innerHeight - top - 12)
        : Math.max(240, rect.top - 20);

    setStyle({
      left,
      top,
      width,
      maxHeight,
      transformOrigin: `${vertical} ${alignLeft ? "left" : "right"}`,
    });
    returnFocusRef.current = anchor;
    setAnchor(anchor);
    setOpen(true);
  }, []);

  // Close on navigation — render-phase reset, the sanctioned alternative.
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    if (open) setOpen(false);
  }

  const value = useMemo(
    () => ({ open, style, anchor, openPreferences, closePreferences }),
    [open, style, anchor, openPreferences, closePreferences]
  );

  return (
    <PreferencesUIContext.Provider value={value}>
      {children}
      {mounted ? createPortal(<PreferencesPanel />, document.body) : null}
    </PreferencesUIContext.Provider>
  );
}

/** Icon trigger for the site nav. */
export function PreferencesIconTrigger() {
  const { open, openPreferences, closePreferences } = usePreferencesUI();
  const icons = useIcons();
  const SlidersIcon = icons["sliders-horizontal"];
  const ref = useRef<HTMLButtonElement>(null);

  return (
    <button
      ref={ref}
      type="button"
      onClick={() => (open ? closePreferences() : openPreferences(ref.current))}
      aria-haspopup="dialog"
      aria-expanded={open}
      aria-label="Appearance and interface preferences"
      title="Appearance and interface preferences"
      className="relative flex size-8 items-center justify-center rounded-md text-neutral-600 transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.96] hover:bg-[var(--hover)] hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:text-neutral-400 dark:hover:text-neutral-100"
    >
      <SlidersIcon size={16} strokeWidth={1.5} aria-hidden />
      <span
        aria-hidden
        className="absolute bottom-1 right-1 size-[5px] rounded-full ring-1 ring-[var(--surface-1)]"
        style={{ background: "var(--fluid-accent)" }}
      />
    </button>
  );
}

/** Command-menu-like row for the docs sidebar and the mobile menu. */
export function PreferencesRowTrigger({
  onBeforeOpen,
  className,
}: {
  onBeforeOpen?: () => void;
  className?: string;
}) {
  const { open, openPreferences, closePreferences } = usePreferencesUI();
  const icons = useIcons();
  const SlidersIcon = icons["sliders-horizontal"];
  const ChevronIcon = icons["chevron-right"];
  const ref = useRef<HTMLButtonElement>(null);

  return (
    <button
      ref={ref}
      type="button"
      onClick={() => {
        if (open) {
          closePreferences();
          return;
        }
        onBeforeOpen?.();
        openPreferences(ref.current);
      }}
      aria-haspopup="dialog"
      aria-expanded={open}
      className={cn(
        "flex h-8 min-w-0 flex-1 items-center justify-between gap-2 rounded-md border border-neutral-200 bg-neutral-50 px-2 text-[12px] text-neutral-500 transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.96] hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-400 dark:hover:bg-neutral-800",
        className
      )}
    >
      <span className="flex min-w-0 items-center gap-2">
        <SlidersIcon size={14} strokeWidth={1.5} aria-hidden className="shrink-0" />
        <span className="truncate">Interface preferences</span>
      </span>
      <ChevronIcon size={13} strokeWidth={1.5} aria-hidden className="shrink-0 opacity-50" />
    </button>
  );
}
