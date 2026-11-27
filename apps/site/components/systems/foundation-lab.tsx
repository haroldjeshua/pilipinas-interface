"use client";

import { useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { useIcons, type IconName } from "@/lib/icon-context";
import { usePreferences } from "@/lib/preferences-context";
import { typeStyles, typeClass } from "@/lib/size-context";
import { cn } from "@/lib/utils";
import {
  PHILSYS_FOUNDATIONS,
  type FoundationKey,
} from "@/lib/systems/philsys-foundations";

// ---------------------------------------------------------------------------
// Foundation specimens. Each page gets one live, manipulable example built
// from the same registry components the site ships — no parallel demo kit.
// ---------------------------------------------------------------------------

function Lab({
  label,
  help,
  children,
}: {
  label: string;
  help: string;
  children: ReactNode;
}) {
  return (
    <div className="not-typeset rounded-xl border border-neutral-200 bg-[var(--surface-3)] dark:border-neutral-800">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-neutral-200 px-4 py-3 dark:border-neutral-800">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500">
          {label}
        </p>
        <p className="text-[11px] leading-4 text-neutral-500 dark:text-neutral-400">{help}</p>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

function copy(text: string) {
  try {
    void navigator.clipboard?.writeText(text);
  } catch {
    // clipboard unavailable — the value is still visible on screen
  }
}

function luminance(hex: string): number {
  const clean = hex.replace("#", "");
  const channel = (offset: number) => {
    const value = parseInt(clean.slice(offset, offset + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(0) + 0.7152 * channel(2) + 0.0722 * channel(4);
}

function contrastRatio(a: string, b: string): number {
  const first = luminance(a);
  const second = luminance(b);
  const lighter = Math.max(first, second);
  const darker = Math.min(first, second);
  return (lighter + 0.05) / (darker + 0.05);
}

function rowHex(value: string): string {
  return /^#[0-9a-f]{6}$/i.test(value) ? value : "#6B97FF";
}

function ColorLab() {
  const icons = useIcons();
  const rows = PHILSYS_FOUNDATIONS.color.rows;
  const [index, setIndex] = useState(0);
  const selected = rows[index];
  const hex = rowHex(selected.value);
  const onPaper = contrastRatio(hex, "#DCE6F2");
  const onInk = contrastRatio(hex, "#1B3A5F");

  return (
    <Lab label="Token inspector" help="Select a swatch to see its role and live contrast.">
      <div className="flex flex-wrap gap-2">
        {rows.map((row, i) => (
          <button
            key={row.name}
            type="button"
            aria-label={`Inspect ${row.name}`}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className={cn(
              "size-9 rounded-md border transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]",
              i === index ? "border-neutral-900 ring-2 ring-neutral-900 ring-offset-2 dark:border-neutral-100 dark:ring-neutral-100" : "border-black/10 dark:border-white/15"
            )}
            style={{ background: rowHex(row.value) }}
          />
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-neutral-200 pt-3 dark:border-neutral-800">
        <p className="text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">
          {selected.name}
          <span className="ml-2 font-mono text-[11px] font-normal text-neutral-500">{hex}</span>
        </p>
        <Button
          variant="tertiary"
          size="compact"
          leadingIcon={icons.copy}
          onClick={() => copy(hex)}
        >
          Copy hex
        </Button>
      </div>
      <p className="mt-1 max-w-[60ch] text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
        {selected.rationale}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-3 rounded-lg border border-neutral-200 p-3 dark:border-neutral-800" style={{ "--fluid-accent": hex } as CSSProperties}>
        <span className="text-[14px] font-medium" style={{ color: hex }}>
          Halimbawa
        </span>
        <Button leadingIcon={icons["arrow-right"]}>Continue</Button>
        <Badge color="gray" variant="dot">Sample</Badge>
      </div>

      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[11px] text-neutral-600 dark:text-neutral-400">
        <span>
          On card stock <strong className="font-mono tabular-nums text-neutral-900 dark:text-neutral-100">{onPaper.toFixed(2)}:1</strong>{" "}
          {onPaper >= 4.5 ? "AA text" : onPaper >= 3 ? "AA large only" : "decorative only"}
        </span>
        <span>
          On seal ink <strong className="font-mono tabular-nums text-neutral-900 dark:text-neutral-100">{onInk.toFixed(2)}:1</strong>{" "}
          {onInk >= 4.5 ? "AA text" : onInk >= 3 ? "AA large only" : "decorative only"}
        </span>
      </div>
    </Lab>
  );
}

const TYPE_ROLES = ["display", "title", "subtitle", "body", "caption", "micro"] as const;

function TypographyLab() {
  const [text, setText] = useState("Identity, in your hands.");
  const [role, setRole] = useState<(typeof TYPE_ROLES)[number] | "mono">("display");
  const [constrained, setConstrained] = useState(true);
  const sample = text.trim() || "Type specimen";

  return (
    <Lab label="Type specimen" help="Edit the sentence, switch roles, test the measure.">
      <Input
        aria-label="Specimen text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Type something…"
      />

      <div className="mt-3 flex flex-wrap gap-1.5">
        {TYPE_ROLES.map((item) => (
          <Button
            key={item}
            size="compact"
            variant={role === item ? "primary" : "tertiary"}
            onClick={() => setRole(item)}
          >
            {item}
          </Button>
        ))}
        <Button
          size="compact"
          variant={role === "mono" ? "primary" : "tertiary"}
          onClick={() => setRole("mono")}
        >
          mono
        </Button>
      </div>

      <div className="mt-4 rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
        <p
          lang="fil"
          className={cn(
            "text-neutral-900 dark:text-neutral-50",
            role === "mono" ? "font-mono text-[13px] leading-5 tabular-nums" : typeClass(role)
          )}
          style={{ maxWidth: constrained ? "68ch" : undefined }}
        >
          {sample}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 pt-3 dark:border-neutral-800">
        <p className="font-mono text-[11px] text-neutral-500">
          {role === "mono"
            ? "13 / 20 px · tabular"
            : `${typeStyles[role].default.size} / ${typeStyles[role].default.leading} px`}
          {constrained ? " · max 68ch" : ""}
        </p>
        <Switch
          label="Constrain measure to 68ch"
          checked={constrained}
          onToggle={() => setConstrained((value) => !value)}
        />
      </div>
    </Lab>
  );
}

const DENSITIES = ["compact", "default", "spacious"] as const;

function SpaceLab() {
  const { preferences, setPreference } = usePreferences();
  return (
    <Lab label="Spacing ladder" help="Density is spacing as much as size.">
      <div className="flex flex-wrap gap-1.5">
        {DENSITIES.map((value) => (
          <Button
            key={value}
            size="compact"
            variant={preferences.density === value ? "primary" : "tertiary"}
            onClick={() => setPreference("density", value)}
          >
            {value}
          </Button>
        ))}
      </div>

      <div className="mt-4 flex flex-col gap-3 rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
        {["Question", "Reference", "Confirmation"].map((label, i) => (
          <div key={label} className="flex items-center justify-between gap-3 border-t border-neutral-200 pt-3 first:border-0 first:pt-0 dark:border-neutral-800">
            <span className="text-[13px] text-neutral-800 dark:text-neutral-200">{label}</span>
            <span className="font-mono text-[11px] text-neutral-400">0{i + 1}</span>
          </div>
        ))}
      </div>

      <p className="mt-3 font-mono text-[11px] text-neutral-500">
        --spacing: 0.25rem × {preferences.density} · rows use gap-3
      </p>
    </Lab>
  );
}

const SHAPES = ["sharp", "rounded", "pill"] as const;

function RadiusLab() {
  const { preferences, setPreference } = usePreferences();
  const radius = preferences.shape === "sharp" ? 1 : preferences.shape === "pill" ? 20 : 8;
  return (
    <Lab label="Radius hierarchy" help="One hierarchy, not one radius everywhere.">
      <div className="flex flex-wrap gap-1.5">
        {SHAPES.map((value) => (
          <Button
            key={value}
            size="compact"
            variant={preferences.shape === value ? "primary" : "tertiary"}
            onClick={() => setPreference("shape", value)}
          >
            {value}
          </Button>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
        <Input aria-label="Shape sample input" placeholder="PSN or reference" className="max-w-48" />
        <Button>Continue</Button>
        <Badge color="gray" variant="solid">Verified</Badge>
      </div>

      <p className="mt-3 font-mono text-[11px] text-neutral-500">
        --shape-input-radius: {radius}px · containers stay one step looser
      </p>
    </Lab>
  );
}

function ElevationLab() {
  const [raised, setRaised] = useState(false);
  const icons = useIcons();
  const PipetteIcon = icons.pipette;
  return (
    <Lab label="Depth" help="Paper is flat. A dialog is the exception.">
      <Switch label="Overlay depth" checked={raised} onToggle={() => setRaised((value) => !value)} />
      <div
        className="mt-4 rounded-lg border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900"
        style={{ boxShadow: raised ? "var(--shadow-3)" : "none" }}
      >
        <div className="flex items-center justify-between gap-3">
          <span className="text-[13px] font-medium text-neutral-900 dark:text-neutral-100">
            {raised ? "Dialog surface" : "Printed form"}
          </span>
          <Badge color={raised ? "amber" : "gray"} variant="solid">
            {raised ? "shadow-3" : "flat"}
          </Badge>
        </div>
        <p className="mt-1 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
          {raised
            ? "Depth separates a decision from its context, and only for a moment."
            : "Nothing here floats. The form is the whole world."}
        </p>
      </div>
      <p className="mt-3 flex items-center gap-1.5 text-[11px] text-neutral-500">
        <PipetteIcon size={13} strokeWidth={1.5} aria-hidden />
        Elevation never signals urgency.
      </p>
    </Lab>
  );
}

function MotionLab() {
  const [cycle, setCycle] = useState(0);
  const reduceMotion = useReducedMotion() ?? false;
  const icons = useIcons();
  return (
    <Lab label="Reveal" help="Motion confirms. It does not dazzle.">
      <Button leadingIcon={icons.play} onClick={() => setCycle((value) => value + 1)}>
        Replay reveal
      </Button>
      <div className="mt-4 overflow-hidden rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={cycle}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 12 }}
            transition={reduceMotion ? { duration: 0.12 } : { duration: 0.22, ease: "easeOut" }}
            className="flex items-center justify-between gap-3"
          >
            <span className="text-[13px] text-neutral-800 dark:text-neutral-200">
              We&rsquo;re reading your documents.
            </span>
            <Badge color="blue" variant="dot">In review</Badge>
          </motion.div>
        </AnimatePresence>
      </div>
      <p className="mt-3 font-mono text-[11px] text-neutral-500">
        220ms ease-out · status changes stay at 0ms
      </p>
    </Lab>
  );
}

const ICON_SLOTS: IconName[] = [
  "star", "shield", "mail", "globe", "user", "lock", "bell", "palette",
  "lightbulb", "rocket", "heart", "paintbrush", "brain", "home", "message-circle",
  "inbox", "calendar", "folder", "tag", "filter", "search", "settings", "info", "check",
];

function IconLab() {
  const icons = useIcons();
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState<string | null>(null);
  const results = useMemo(
    () => ICON_SLOTS.filter((name) => name.includes(query.trim().toLowerCase())),
    [query]
  );

  return (
    <Lab label="Icon slots" help="Components never import an icon directly.">
      <Input
        aria-label="Filter icon slots"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Filter slots…"
      />
      <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
        {results.map((name) => {
          const Icon = icons[name];
          return (
            <Button
              key={name}
              variant="tertiary"
              size="compact"
              leadingIcon={Icon}
              onClick={() => {
                copy(`icons.${name}`);
                setCopied(name);
              }}
              className="justify-start"
            >
              <span className="font-mono text-[11px]">{name}</span>
            </Button>
          );
        })}
      </div>
      <p className="mt-3 font-mono text-[11px] text-neutral-500" aria-live="polite">
        {copied ? `Copied icons.${copied}` : `${results.length} slots · 24px grid · 1.5px stroke`}
      </p>
    </Lab>
  );
}

export function FoundationLab({ foundation }: { foundation: FoundationKey }) {
  switch (foundation) {
    case "color":
      return <ColorLab />;
    case "typography":
      return <TypographyLab />;
    case "space":
      return <SpaceLab />;
    case "radius":
      return <RadiusLab />;
    case "elevation":
      return <ElevationLab />;
    case "motion":
      return <MotionLab />;
    case "iconography":
      return <IconLab />;
  }
}
