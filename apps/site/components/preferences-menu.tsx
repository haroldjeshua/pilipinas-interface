"use client";

import {
  useCallback,
  useEffect,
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
import { spring } from "@/lib/springs";
import type {
  AccentPreference,
  Appearance,
  Density,
  DirectionPreference,
  ShapePreference,
  TextSize,
} from "@/lib/preferences";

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

/** A native radio dressed as a choice chip. Native input = arrow keys,
 *  screen reader semantics and form behaviour for free. */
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
  return (
    <label className="relative min-w-0 flex-1 cursor-pointer">
      <input
        type="radio"
        name={group}
        value={value}
        checked={current === value}
        onChange={() => onSelect(value)}
        className="peer sr-only"
      />
      <span
        className={`flex h-9 items-center rounded-[var(--radius,0.5rem)] border px-2 text-[12px] leading-4 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--focus-ring)] peer-focus-visible:ring-offset-1 ${
          align === "center" ? "justify-center text-center" : "justify-start gap-2"
        } ${
          current === value
            ? "border-neutral-900 bg-neutral-900 text-neutral-50 dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900"
            : "border-neutral-200 text-neutral-600 hover:border-neutral-300 hover:bg-[var(--hover)] dark:border-neutral-700 dark:text-neutral-400 dark:hover:border-neutral-600 dark:hover:text-neutral-200"
        }`}
      >
        {children}
      </span>
    </label>
  );
}

function Group({ legend, children }: { legend: string; children: ReactNode }) {
  return (
    <fieldset className="border-t border-neutral-200 py-3 first:border-t-0 first:pt-0 dark:border-neutral-800">
      <legend className="sr-only">{legend}</legend>
      <p
        aria-hidden
        className="mb-2 text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-400 dark:text-neutral-500"
      >
        {legend}
      </p>
      <div className="flex gap-1.5">{children}</div>
    </fieldset>
  );
}

/**
 * Replaces the old ThemeToggle. A single, detailed but compact panel for all
 * PH-INT interface preferences. Changes apply live through PreferencesContext;
 * nothing needs a reload. Rendered in a portal so the auto-hiding, transformed
 * header can never become its containing block.
 */
export function PreferencesMenu() {
  const icons = useIcons();
  const SlidersIcon = icons["sliders-horizontal"];
  const XIcon = icons.x;
  const RotateIcon = icons["rotate-ccw"];
  const { preferences, setPreference, reset } = usePreferences();
  const pathname = usePathname();
  const reduceMotion = useReducedMotion() ?? false;

  const [open, setOpen] = useState(false);
  const [mounted] = useState(() => typeof document !== "undefined");
  const [position, setPosition] = useState<CSSProperties>({});
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  const openPanel = useCallback(() => {
    const trigger = triggerRef.current;
    if (trigger) {
      const rect = trigger.getBoundingClientRect();
      const width = Math.min(360, window.innerWidth - 24);
      setPosition({
        top: rect.bottom + 8,
        right: Math.max(12, window.innerWidth - rect.right),
        width,
        maxHeight: Math.max(240, window.innerHeight - rect.bottom - 20),
      });
    }
    setOpen(true);
  }, []);

  // Close on route change (render-phase reset, like the main menu).
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        close();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        !panelRef.current?.contains(target) &&
        !triggerRef.current?.contains(target)
      ) {
        setOpen(false);
      }
    };
    const onScroll = () => setOpen(false);
    const onFocusOut = (event: FocusEvent) => {
      const next = event.relatedTarget as Node | null;
      if (
        next &&
        !panelRef.current?.contains(next) &&
        !triggerRef.current?.contains(next)
      ) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKey, true);
    document.addEventListener("pointerdown", onPointerDown, true);
    window.addEventListener("scroll", onScroll, true);
    const panel = panelRef.current;
    panel?.addEventListener("focusout", onFocusOut);
    return () => {
      window.removeEventListener("keydown", onKey, true);
      document.removeEventListener("pointerdown", onPointerDown, true);
      window.removeEventListener("scroll", onScroll, true);
      panel?.removeEventListener("focusout", onFocusOut);
    };
  }, [open, close]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={openPanel}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label="Appearance and interface preferences"
        title="Appearance and interface preferences"
        className="relative flex size-8 items-center justify-center rounded-md text-neutral-600 transition-colors hover:bg-[var(--hover)] hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:text-neutral-400 dark:hover:text-neutral-100"
      >
        <SlidersIcon size={16} strokeWidth={1.5} aria-hidden />
        <span
          aria-hidden
          className="absolute bottom-1 right-1 size-[5px] rounded-full ring-1 ring-[var(--surface-1)]"
          style={{ background: "var(--fluid-accent)" }}
        />
      </button>

      {mounted
        ? createPortal(
            <AnimatePresence>
              {open && (
                <motion.div
                  ref={panelRef}
                  id="pilipinas-preferences"
                  role="dialog"
                  aria-modal="false"
                  aria-label="Appearance and interface preferences"
                  initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
                  transition={spring.fast}
                  style={position}
                  className="not-typeset fixed z-[70] flex origin-top-right flex-col overflow-hidden rounded-xl border border-neutral-200 bg-[var(--popover)] text-neutral-900 shadow-[var(--shadow-6)] dark:border-neutral-800 dark:text-neutral-100"
                >
                  <div className="flex shrink-0 items-start justify-between gap-3 px-4 pb-3 pt-4">
                    <div>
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
                      onClick={close}
                      className="flex size-7 shrink-0 items-center justify-center rounded-md text-neutral-500 transition-colors hover:bg-[var(--hover)] hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:text-neutral-400 dark:hover:text-neutral-100"
                    >
                      <XIcon size={15} strokeWidth={1.5} aria-hidden />
                    </button>
                  </div>

                  <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-2">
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
                          <span
                            aria-hidden
                            className="font-display leading-none"
                            style={{ fontSize: option.sample }}
                          >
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
                          <span
                            aria-hidden
                            className="size-3.5 shrink-0 border border-current"
                            style={{ borderRadius: option.radius }}
                          />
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
                          <span
                            aria-hidden
                            className="size-3 shrink-0 rounded-full"
                            style={{ background: option.swatch }}
                          />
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
                            <span className="truncate text-[10px] opacity-60">
                              {option.hint}
                            </span>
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
                      className="inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-[11px] font-medium text-neutral-600 transition-colors hover:bg-[var(--hover)] hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:text-neutral-400 dark:hover:text-neutral-100"
                    >
                      <RotateIcon size={12} strokeWidth={1.5} aria-hidden />
                      Reset
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>,
            document.body
          )
        : null}
    </>
  );
}
