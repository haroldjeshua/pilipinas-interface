"use client";

import { useTheme } from "next-themes";
import { useCallback, useEffect, useRef, useState } from "react";

type PrimitiveToken = {
  name: string;
  oklch: string;
};

type SemanticToken = {
  name: string;
  lightOklch: string;
  darkOklch: string;
  mapsToLight?: string;
  mapsToDark?: string;
};

/* ---- Primitive color data (from packages/themes/src/tokens/primitives.css) ---- */

const primitiveColorGroups: { label: string; tokens: PrimitiveToken[] }[] = [
  {
    label: "Brand Blue (Bughaw)",
    tokens: [
      { name: "--ph-blue-50", oklch: "oklch(0.945 0.012 260)" },
      { name: "--ph-blue-100", oklch: "oklch(0.859 0.035 264)" },
      { name: "--ph-blue-200", oklch: "oklch(0.758 0.063 266)" },
      { name: "--ph-blue-300", oklch: "oklch(0.649 0.091 262)" },
      { name: "--ph-blue-400", oklch: "oklch(0.560 0.116 262)" },
      { name: "--ph-blue-500", oklch: "oklch(0.376 0.183 263)" },
      { name: "--ph-blue-600", oklch: "oklch(0.335 0.160 262)" },
      { name: "--ph-blue-700", oklch: "oklch(0.292 0.137 262)" },
      { name: "--ph-blue-800", oklch: "oklch(0.246 0.110 262)" },
      { name: "--ph-blue-900", oklch: "oklch(0.196 0.084 261)" },
    ],
  },
  {
    label: "Neutral (Cool Gray)",
    tokens: [
      { name: "--ph-neutral-0", oklch: "oklch(1.000 0.000 90)" },
      { name: "--ph-neutral-50", oklch: "oklch(0.976 0.000 90)" },
      { name: "--ph-neutral-100", oklch: "oklch(0.922 0.000 90)" },
      { name: "--ph-neutral-200", oklch: "oklch(0.870 0.000 90)" },
      { name: "--ph-neutral-300", oklch: "oklch(0.715 0.000 90)" },
      { name: "--ph-neutral-400", oklch: "oklch(0.580 0.000 90)" },
      { name: "--ph-neutral-500", oklch: "oklch(0.475 0.000 90)" },
      { name: "--ph-neutral-600", oklch: "oklch(0.409 0.000 90)" },
      { name: "--ph-neutral-700", oklch: "oklch(0.360 0.000 90)" },
      { name: "--ph-neutral-800", oklch: "oklch(0.301 0.000 90)" },
      { name: "--ph-neutral-900", oklch: "oklch(0.218 0.000 90)" },
      { name: "--ph-neutral-950", oklch: "oklch(0.159 0.000 90)" },
    ],
  },
  {
    label: "Red (Pula) — urgency / error / danger",
    tokens: [
      { name: "--ph-red-50", oklch: "oklch(0.969 0.015 12)" },
      { name: "--ph-red-100", oklch: "oklch(0.941 0.030 13)" },
      { name: "--ph-red-300", oklch: "oklch(0.808 0.103 20)" },
      { name: "--ph-red-500", oklch: "oklch(0.515 0.201 16)" },
      { name: "--ph-red-600", oklch: "oklch(0.577 0.215 27)" },
      { name: "--ph-red-700", oklch: "oklch(0.505 0.190 28)" },
      { name: "--ph-red-900", oklch: "oklch(0.396 0.133 26)" },
    ],
  },
  {
    label: "Gold (Ginto) — warning / attention",
    tokens: [
      { name: "--ph-gold-50", oklch: "oklch(0.987 0.021 95)" },
      { name: "--ph-gold-100", oklch: "oklch(0.962 0.058 96)" },
      { name: "--ph-gold-300", oklch: "oklch(0.879 0.153 92)" },
      { name: "--ph-gold-500", oklch: "oklch(0.769 0.165 70)" },
      { name: "--ph-gold-600", oklch: "oklch(0.666 0.157 58)" },
      { name: "--ph-gold-700", oklch: "oklch(0.555 0.146 49)" },
    ],
  },
  {
    label: "Green — success / positive status",
    tokens: [
      { name: "--ph-green-50", oklch: "oklch(0.982 0.018 156)" },
      { name: "--ph-green-100", oklch: "oklch(0.962 0.043 157)" },
      { name: "--ph-green-300", oklch: "oklch(0.871 0.136 154)" },
      { name: "--ph-green-500", oklch: "oklch(0.723 0.192 150)" },
      { name: "--ph-green-700", oklch: "oklch(0.527 0.137 150)" },
      { name: "--ph-green-900", oklch: "oklch(0.393 0.090 153)" },
    ],
  },
  {
    label: "Legacy Aliases (backward compat)",
    tokens: [
      { name: "--ph-yellow-500", oklch: "oklch(0.876 0.160 91)" },
      { name: "--ph-success", oklch: "oklch(0.519 0.135 149)" },
      { name: "--ph-warning", oklch: "oklch(0.628 0.133 74)" },
      { name: "--ph-error", oklch: "oklch(0.506 0.188 22)" },
      { name: "--ph-info", oklch: "oklch(0.469 0.172 258)" },
    ],
  },
];

/* ---- Semantic color data (light from semantic.css, dark from dark.css) ---- */

const semanticColorGroups: { label: string; tokens: SemanticToken[] }[] = [
  {
    label: "Surface (4-tier)",
    tokens: [
      {
        name: "--ph-surface-base",
        lightOklch: "oklch(1.000 0.000 90)",
        darkOklch: "oklch(0.159 0.000 90)",
        mapsToLight: "--ph-neutral-0",
        mapsToDark: "--ph-neutral-950",
      },
      {
        name: "--ph-surface-subtle",
        lightOklch: "oklch(0.976 0.000 90)",
        darkOklch: "oklch(0.218 0.000 90)",
        mapsToLight: "--ph-neutral-50",
        mapsToDark: "--ph-neutral-900",
      },
      {
        name: "--ph-surface-muted",
        lightOklch: "oklch(0.922 0.000 90)",
        darkOklch: "oklch(0.301 0.000 90)",
        mapsToLight: "--ph-neutral-100",
        mapsToDark: "--ph-neutral-800",
      },
      {
        name: "--ph-surface-overlay",
        lightOklch: "oklch(0.870 0.000 90)",
        darkOklch: "oklch(0.360 0.000 90)",
        mapsToLight: "--ph-neutral-200",
        mapsToDark: "--ph-neutral-700",
      },
    ],
  },
  {
    label: "Text",
    tokens: [
      {
        name: "--ph-text-primary",
        lightOklch: "oklch(0.218 0.000 90)",
        darkOklch: "oklch(0.976 0.000 90)",
        mapsToLight: "--ph-neutral-900",
        mapsToDark: "--ph-neutral-50",
      },
      {
        name: "--ph-text-secondary",
        lightOklch: "oklch(0.409 0.000 90)",
        darkOklch: "oklch(0.580 0.000 90)",
        mapsToLight: "--ph-neutral-600",
        mapsToDark: "--ph-neutral-400",
      },
      {
        name: "--ph-text-tertiary",
        lightOklch: "oklch(0.580 0.000 90)",
        darkOklch: "oklch(0.475 0.000 90)",
        mapsToLight: "--ph-neutral-400",
        mapsToDark: "--ph-neutral-500",
      },
      {
        name: "--ph-text-disabled",
        lightOklch: "oklch(0.715 0.000 90)",
        darkOklch: "oklch(0.360 0.000 90)",
        mapsToLight: "--ph-neutral-300",
        mapsToDark: "--ph-neutral-700",
      },
      {
        name: "--ph-text-inverse",
        lightOklch: "oklch(1.000 0.000 90)",
        darkOklch: "oklch(0.218 0.000 90)",
        mapsToLight: "--ph-neutral-0",
        mapsToDark: "--ph-neutral-900",
      },
    ],
  },
  {
    label: "Border (3-tier)",
    tokens: [
      {
        name: "--ph-border-subtle",
        lightOklch: "oklch(0.922 0.000 90)",
        darkOklch: "oklch(0.301 0.000 90)",
        mapsToLight: "--ph-neutral-100",
        mapsToDark: "--ph-neutral-800",
      },
      {
        name: "--ph-border-default",
        lightOklch: "oklch(0.870 0.000 90)",
        darkOklch: "oklch(0.360 0.000 90)",
        mapsToLight: "--ph-neutral-200",
        mapsToDark: "--ph-neutral-700",
      },
      {
        name: "--ph-border-strong",
        lightOklch: "oklch(0.580 0.000 90)",
        darkOklch: "oklch(0.475 0.000 90)",
        mapsToLight: "--ph-neutral-400",
        mapsToDark: "--ph-neutral-500",
      },
    ],
  },
  {
    label: "Brand",
    tokens: [
      {
        name: "--ph-brand-default",
        lightOklch: "oklch(0.335 0.160 262)",
        darkOklch: "oklch(0.335 0.160 262)",
        mapsToLight: "--ph-blue-600",
        mapsToDark: "--ph-blue-600",
      },
      {
        name: "--ph-brand-hover",
        lightOklch: "oklch(0.292 0.137 262)",
        darkOklch: "oklch(0.292 0.137 262)",
        mapsToLight: "--ph-blue-700",
        mapsToDark: "--ph-blue-700",
      },
      {
        name: "--ph-brand-muted",
        lightOklch: "oklch(0.945 0.012 260)",
        darkOklch: "oklch(0.196 0.084 261)",
        mapsToLight: "--ph-blue-50",
        mapsToDark: "--ph-blue-900",
      },
      {
        name: "--ph-brand-text",
        lightOklch: "oklch(0.292 0.137 262)",
        darkOklch: "oklch(0.292 0.137 262)",
        mapsToLight: "--ph-blue-700",
        mapsToDark: "--ph-blue-700",
      },
    ],
  },
  {
    label: "Status",
    tokens: [
      {
        name: "--ph-status-info",
        lightOklch: "oklch(0.376 0.183 263)",
        darkOklch: "oklch(0.376 0.183 263)",
        mapsToLight: "--ph-blue-500",
        mapsToDark: "--ph-blue-500",
      },
      {
        name: "--ph-status-info-muted",
        lightOklch: "oklch(0.945 0.012 260)",
        darkOklch: "color-mix(in srgb, var(--ph-blue-700) 20%, transparent)",
        mapsToLight: "--ph-blue-50",
      },
      {
        name: "--ph-status-info-text",
        lightOklch: "oklch(0.292 0.137 262)",
        darkOklch: "oklch(0.649 0.091 262)",
        mapsToLight: "--ph-blue-700",
        mapsToDark: "--ph-blue-300",
      },
      {
        name: "--ph-status-success",
        lightOklch: "oklch(0.723 0.192 150)",
        darkOklch: "oklch(0.723 0.192 150)",
        mapsToLight: "--ph-green-500",
        mapsToDark: "--ph-green-500",
      },
      {
        name: "--ph-status-success-muted",
        lightOklch: "oklch(0.982 0.018 156)",
        darkOklch: "color-mix(in srgb, var(--ph-green-700) 20%, transparent)",
        mapsToLight: "--ph-green-50",
      },
      {
        name: "--ph-status-success-text",
        lightOklch: "oklch(0.527 0.137 150)",
        darkOklch: "oklch(0.871 0.136 154)",
        mapsToLight: "--ph-green-700",
        mapsToDark: "--ph-green-300",
      },
      {
        name: "--ph-status-warning",
        lightOklch: "oklch(0.769 0.165 70)",
        darkOklch: "oklch(0.769 0.165 70)",
        mapsToLight: "--ph-gold-500",
        mapsToDark: "--ph-gold-500",
      },
      {
        name: "--ph-status-warning-muted",
        lightOklch: "oklch(0.987 0.021 95)",
        darkOklch: "color-mix(in srgb, var(--ph-gold-700) 20%, transparent)",
        mapsToLight: "--ph-gold-50",
      },
      {
        name: "--ph-status-warning-text",
        lightOklch: "oklch(0.555 0.146 49)",
        darkOklch: "oklch(0.879 0.153 92)",
        mapsToLight: "--ph-gold-700",
        mapsToDark: "--ph-gold-300",
      },
      {
        name: "--ph-status-error",
        lightOklch: "oklch(0.515 0.201 16)",
        darkOklch: "oklch(0.515 0.201 16)",
        mapsToLight: "--ph-red-500",
        mapsToDark: "--ph-red-500",
      },
      {
        name: "--ph-status-error-muted",
        lightOklch: "oklch(0.969 0.015 12)",
        darkOklch: "color-mix(in srgb, var(--ph-red-700) 20%, transparent)",
        mapsToLight: "--ph-red-50",
      },
      {
        name: "--ph-status-error-text",
        lightOklch: "oklch(0.505 0.190 28)",
        darkOklch: "oklch(0.808 0.103 20)",
        mapsToLight: "--ph-red-700",
        mapsToDark: "--ph-red-300",
      },
    ],
  },
  {
    label: "Alert (PH urgency scale)",
    tokens: [
      {
        name: "--ph-alert-advisory",
        lightOklch: "oklch(0.879 0.153 92)",
        darkOklch: "oklch(0.879 0.153 92)",
        mapsToLight: "--ph-gold-300",
        mapsToDark: "--ph-gold-300",
      },
      {
        name: "--ph-alert-advisory-text",
        lightOklch: "oklch(0.555 0.146 49)",
        darkOklch: "oklch(0.962 0.058 96)",
        mapsToLight: "--ph-gold-700",
        mapsToDark: "--ph-gold-100",
      },
      {
        name: "--ph-alert-watch",
        lightOklch: "oklch(0.769 0.165 70)",
        darkOklch: "oklch(0.769 0.165 70)",
        mapsToLight: "--ph-gold-500",
        mapsToDark: "--ph-gold-500",
      },
      {
        name: "--ph-alert-watch-text",
        lightOklch: "oklch(0.555 0.146 49)",
        darkOklch: "oklch(0.962 0.058 96)",
        mapsToLight: "--ph-gold-700",
        mapsToDark: "--ph-gold-100",
      },
      {
        name: "--ph-alert-warning",
        lightOklch: "oklch(0.515 0.201 16)",
        darkOklch: "oklch(0.515 0.201 16)",
        mapsToLight: "--ph-red-500",
        mapsToDark: "--ph-red-500",
      },
      {
        name: "--ph-alert-warning-text",
        lightOklch: "oklch(0.505 0.190 28)",
        darkOklch: "oklch(0.941 0.030 13)",
        mapsToLight: "--ph-red-700",
        mapsToDark: "--ph-red-100",
      },
      {
        name: "--ph-alert-danger",
        lightOklch: "oklch(0.505 0.190 28)",
        darkOklch: "oklch(0.505 0.190 28)",
        mapsToLight: "--ph-red-700",
        mapsToDark: "--ph-red-700",
      },
      {
        name: "--ph-alert-danger-text",
        lightOklch: "oklch(1.000 0.000 90)",
        darkOklch: "oklch(1.000 0.000 90)",
        mapsToLight: "--ph-neutral-0",
        mapsToDark: "--ph-neutral-0",
      },
    ],
  },
  {
    label: "Trust (civic verification)",
    tokens: [
      {
        name: "--ph-trust-official",
        lightOklch: "oklch(0.292 0.137 262)",
        darkOklch: "oklch(0.376 0.183 263)",
        mapsToLight: "--ph-blue-700",
        mapsToDark: "--ph-blue-500",
      },
      {
        name: "--ph-trust-verified",
        lightOklch: "oklch(0.527 0.137 150)",
        darkOklch: "oklch(0.723 0.192 150)",
        mapsToLight: "--ph-green-700",
        mapsToDark: "--ph-green-500",
      },
      {
        name: "--ph-trust-pending",
        lightOklch: "oklch(0.666 0.157 58)",
        darkOklch: "oklch(0.769 0.165 70)",
        mapsToLight: "--ph-gold-600",
        mapsToDark: "--ph-gold-500",
      },
      {
        name: "--ph-trust-unverified",
        lightOklch: "oklch(0.580 0.000 90)",
        darkOklch: "oklch(0.475 0.000 90)",
        mapsToLight: "--ph-neutral-400",
        mapsToDark: "--ph-neutral-500",
      },
    ],
  },
];

const typeScale = [
  { token: "--ph-text-xs", label: "xs", size: "0.75rem" },
  { token: "--ph-text-sm", label: "sm", size: "0.875rem" },
  { token: "--ph-text-base", label: "base", size: "1rem" },
  { token: "--ph-text-lg", label: "lg", size: "1.125rem" },
  { token: "--ph-text-xl", label: "xl", size: "1.25rem" },
  { token: "--ph-text-2xl", label: "2xl", size: "1.5rem" },
  { token: "--ph-text-3xl", label: "3xl", size: "1.875rem" },
  { token: "--ph-text-4xl", label: "4xl", size: "2.25rem" },
];

const spacingValues = [
  { token: "--ph-space-0", label: "0" },
  { token: "--ph-space-1", label: "1 (4px)" },
  { token: "--ph-space-2", label: "2 (8px)" },
  { token: "--ph-space-3", label: "3 (12px)" },
  { token: "--ph-space-4", label: "4 (16px)" },
  { token: "--ph-space-5", label: "5 (20px)" },
  { token: "--ph-space-6", label: "6 (24px)" },
  { token: "--ph-space-8", label: "8 (32px)" },
  { token: "--ph-space-10", label: "10 (40px)" },
  { token: "--ph-space-12", label: "12 (48px)" },
  { token: "--ph-space-16", label: "16 (64px)" },
];

const radiusValues = [
  { token: "--ph-radius-none", label: "none" },
  { token: "--ph-radius-sm", label: "sm" },
  { token: "--ph-radius-md", label: "md" },
  { token: "--ph-radius-lg", label: "lg" },
  { token: "--ph-radius-xl", label: "xl" },
  { token: "--ph-radius-full", label: "full" },
];

const motionDurations = [
  { token: "--ph-duration-fast", label: "fast", value: "150ms" },
  { token: "--ph-duration-base", label: "base", value: "200ms" },
  { token: "--ph-duration-slow", label: "slow", value: "300ms" },
];

const motionEasings = [
  { token: "--ph-easing-default", label: "default", desc: "cubic-bezier(0.4, 0, 0.2, 1)" },
  { token: "--ph-easing-enter", label: "enter", desc: "cubic-bezier(0, 0, 0.2, 1)" },
  { token: "--ph-easing-exit", label: "exit", desc: "cubic-bezier(0.4, 0, 1, 1)" },
];

/* ---- Runtime computed value reader ---- */

function TokenValue({ token }: { token: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState("");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const computed = getComputedStyle(el).getPropertyValue(token).trim();
    if (computed) setValue(computed);
  }, [token]);

  return (
    <span ref={ref} className="truncate text-text-tertiary">
      {value || "—"}
    </span>
  );
}

export default function TokenExplorer() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <div className="space-y-20">
      <div className="flex items-center justify-end">
        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border border-border-default bg-surface-subtle text-text-secondary">
          <span
            className="size-2 rounded-full"
            style={{
              backgroundColor: isDark ? "var(--ph-blue-400)" : "var(--ph-blue-600)",
            }}
          />
          {isDark ? "Viewing in dark mode" : "Viewing in light mode"}
        </span>
      </div>

      <Section
        title="Primitive Colors"
        description="Raw color values — the full palette in oklch, before any semantic meaning is attached."
      >
        <div className="space-y-16">
          {primitiveColorGroups.map((group) => (
            <PaletteGroup key={group.label} label={group.label} tokens={group.tokens} />
          ))}
        </div>
      </Section>

      <Section
        title="Semantic Colors"
        description="Role-based mappings — these carry the Philippine-specific design thinking. Each token shows its light and dark resolved values."
      >
        <div className="grid grid-cols-1 gap-6">
          {semanticColorGroups.map((group) => (
            <SemanticGroup key={group.label} label={group.label} tokens={group.tokens} />
          ))}
        </div>
      </Section>

      <Section
        title="Type Scale"
        description="1.25 modular scale (major third). Line heights calibrated for Filipino text."
      >
        <div className="space-y-4" style={{ fontFamily: "var(--ph-font-family)" }}>
          {typeScale.map((t) => (
            <div key={t.token} className="flex items-baseline gap-6">
              <span className="w-24 text-xs font-mono tabular-nums shrink-0 text-text-tertiary">
                {t.label} {t.size}
              </span>
              <span className="text-pretty" style={{ fontSize: `var(${t.token})` }}>
                Ang mabilis na kayumangging soro ay tumatalon sa ibabaw ng tamad na aso.
              </span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Spacing" description="4px base unit with 1.5 scale at larger sizes.">
        <div className="space-y-4">
          {spacingValues.map((s) => (
            <div key={s.token} className="flex items-center gap-6">
              <span className="w-32 text-xs font-mono tabular-nums shrink-0 text-text-tertiary">
                {s.label}
              </span>
              <div
                className="h-8 rounded-sm shadow-sm"
                style={{
                  width: `var(${s.token})`,
                  backgroundColor: "var(--ph-blue-500)",
                  opacity: s.token === "--ph-space-0" ? 0 : 0.4,
                  minWidth: s.token === "--ph-space-0" ? "1px" : undefined,
                }}
              />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Border Radius" description="Consistent corner radii used across components.">
        <div className="flex flex-wrap gap-8">
          {radiusValues.map((r) => (
            <div key={r.token} className="flex flex-col items-center gap-3">
              <div
                className="size-16 shadow-sm"
                style={{
                  borderRadius: `var(${r.token})`,
                  backgroundColor: "var(--ph-blue-500)",
                }}
              />
              <span className="text-xs font-mono tabular-nums text-text-tertiary">{r.label}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Motion"
        description="Duration and easing tokens. Hover the buttons below to feel each timing."
      >
        <div className="space-y-10">
          <div>
            <h3 className="text-xs font-medium uppercase tracking-widest mb-4 text-text-tertiary">
              Duration
            </h3>
            <div className="flex flex-wrap gap-4">
              {motionDurations.map((d) => (
                <button
                  key={d.token}
                  className="px-5 py-2.5 rounded-md text-sm font-medium border border-border-default bg-surface-base text-text-primary transition-all"
                  style={{
                    transitionDuration: `var(${d.token})`,
                    transitionProperty: "transform, box-shadow, background-color",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget;
                    el.style.transform = "scale(1.08)";
                    el.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget;
                    el.style.transform = "scale(1)";
                    el.style.boxShadow = "none";
                  }}
                >
                  <span className="font-mono text-xs text-text-tertiary">{d.label}</span>
                  <span className="ml-2 text-xs text-text-disabled">{d.value}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-widest mb-4 text-text-tertiary">
              Easing
            </h3>
            <div className="flex flex-wrap gap-4">
              {motionEasings.map((e) => (
                <div
                  key={e.token}
                  className="px-4 py-2.5 rounded-md text-xs font-mono border border-border-subtle bg-surface-subtle text-text-tertiary"
                >
                  {e.label}: {e.desc}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <div className="pt-8 border-t border-border-default text-xs text-text-tertiary">
        @pilipinas/themes v0 — three-layer token architecture
      </div>
    </div>
  );
}

/* ---- Sub-components ---- */

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="text-2xl font-semibold mb-2 text-balance text-text-primary">{title}</h2>
      <p className="text-sm mb-8 text-pretty max-w-prose text-text-secondary">{description}</p>
      {children}
    </section>
  );
}

function PaletteGroup({ label, tokens }: { label: string; tokens: PrimitiveToken[] }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xs font-medium uppercase tracking-widest py-1 text-text-tertiary">
          {label}
        </h3>
        <CopyMenu
          onCopyCSS={() => copyToClipboard(tokens.map((t) => `${t.name}: ${t.oklch};`).join("\n"))}
          onCopyTailwind={() =>
            copyToClipboard(
              tokens
                .map((t) => {
                  const step = t.name.replace("--ph-", "").replace(/-(\d+)$/, "-$1");
                  return `--color-${step}: ${t.oklch};`;
                })
                .join("\n")
            )
          }
        />
      </div>

      <div className="flex rounded-sm overflow-hidden border border-border-subtle mb-6">
        {tokens.map((t) => (
          <button
            key={t.name}
            className="flex-1 h-12 md:h-16 relative cursor-pointer transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--ph-border-focus)]"
            style={{ backgroundColor: `var(${t.name})` }}
            title={`Click to copy ${t.name}`}
            onClick={() => copyToClipboard(t.name)}
          />
        ))}
      </div>

      <div className="rounded-lg border border-border-subtle overflow-hidden">
        {tokens.map((t, i) => (
          <button
            key={t.name}
            className="grid grid-cols-[2.5rem_1fr_1fr] items-center gap-3 px-4 py-2.5 text-xs font-mono transition-colors w-full text-left cursor-pointer hover:bg-fd-accent/50"
            style={{
              borderBottom: i < tokens.length - 1 ? "1px solid var(--ph-border-subtle)" : undefined,
              color: "var(--ph-text-primary)",
            }}
            onClick={() => copyToClipboard(t.name)}
          >
            <div
              className="size-5 rounded-sm shrink-0"
              style={{
                backgroundColor: `var(${t.name})`,
                border: "1px solid var(--ph-border-subtle)",
              }}
              aria-hidden="true"
            />
            <span className="truncate">{t.name}</span>
            <TokenValue token={t.name} />
          </button>
        ))}
      </div>
    </div>
  );
}

function SemanticGroup({ label, tokens }: { label: string; tokens: SemanticToken[] }) {
  return (
    <div className="rounded-lg border border-border-subtle p-5 bg-surface-subtle">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xs font-medium uppercase tracking-widest py-1 text-text-tertiary">
          {label}
        </h3>
        <CopyMenu
          onCopyCSS={() =>
            copyToClipboard(
              tokens.map((t) => `${t.name}: var(--ph-${t.name.replace("--ph-", "")});`).join("\n")
            )
          }
          onCopyTailwind={() =>
            copyToClipboard(
              tokens
                .map((t) => {
                  const name = t.name.replace("--ph-", "").replace(/-/g, "-");
                  return `${name}: var(--ph-${t.name.replace("--ph-", "")});`;
                })
                .join("\n")
            )
          }
        />
      </div>
      <div className="space-y-2.5">
        {tokens.map((t) => (
          <button
            key={t.name}
            className="flex flex-col gap-1.5 px-3 py-2 rounded-md text-xs font-mono transition-colors w-full text-left cursor-pointer hover:bg-fd-accent/50 bg-surface-base"
            style={{ color: "var(--ph-text-primary)" }}
            onClick={() => copyToClipboard(t.name)}
          >
            <span className="truncate font-medium">{t.name}</span>
            <div className="flex items-center gap-4 flex-wrap">
              <span className="flex items-center gap-2 text-text-tertiary">
                <span
                  className="size-4 rounded-sm shrink-0"
                  style={{
                    backgroundColor: t.lightOklch,
                    border: "1px solid var(--ph-border-subtle)",
                  }}
                  aria-hidden="true"
                />
                <span className="truncate max-w-36" title={t.lightOklch}>
                  {t.lightOklch}
                </span>
                {t.mapsToLight && (
                  <span
                    className="text-text-disabled text-[10px]"
                    title={`maps to ${t.mapsToLight}`}
                  >
                    ← {t.mapsToLight.replace("--ph-", "")}
                  </span>
                )}
              </span>
              <span className="flex items-center gap-2 text-text-tertiary">
                <span
                  className="size-4 rounded-sm shrink-0"
                  style={{
                    backgroundColor: t.darkOklch,
                    border: "1px solid var(--ph-border-subtle)",
                  }}
                  aria-hidden="true"
                />
                <span className="truncate max-w-36" title={t.darkOklch}>
                  {t.darkOklch}
                </span>
                {t.mapsToDark && (
                  <span
                    className="text-text-disabled text-[10px]"
                    title={`maps to ${t.mapsToDark}`}
                  >
                    ← {t.mapsToDark.replace("--ph-", "")}
                  </span>
                )}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function CopyMenu({
  onCopyCSS,
  onCopyTailwind,
}: {
  onCopyCSS: () => void;
  onCopyTailwind: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const copy = useCallback((label: string, fn: () => void) => {
    fn();
    setFeedback(label);
    setOpen(false);
    setTimeout(() => setFeedback(null), 1500);
  }, []);

  return (
    <div className="relative">
      <button
        className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-mono transition-colors hover:bg-fd-accent/50 text-text-tertiary"
        onClick={() => setOpen(!open)}
        aria-label="Copy palette"
      >
        {feedback ?? "Copy"}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
          <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
        </svg>
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-1 z-20 rounded-lg border border-border-default shadow-lg overflow-hidden min-w-36 bg-surface-base">
            <button
              className="block w-full text-left px-3 py-2 text-xs font-mono transition-colors hover:bg-fd-accent/50 text-text-primary"
              onClick={() => copy("Copied CSS", onCopyCSS)}
            >
              Vanilla CSS
            </button>
            <button
              className="block w-full text-left px-3 py-2 text-xs font-mono transition-colors hover:bg-fd-accent/50 text-text-primary"
              onClick={() => copy("Copied Tailwind", onCopyTailwind)}
            >
              Tailwind
            </button>
          </div>
        </>
      )}
    </div>
  );
}

async function copyToClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
  }
}
