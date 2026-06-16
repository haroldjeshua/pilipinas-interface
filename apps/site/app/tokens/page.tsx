"use client";

import { useEffect, useState } from "react";

const primitiveColorGroups = [
  {
    label: "Brand Blue",
    tokens: [
      { name: "--ph-blue-50", value: "var(--ph-blue-50)" },
      { name: "--ph-blue-100", value: "var(--ph-blue-100)" },
      { name: "--ph-blue-200", value: "var(--ph-blue-200)" },
      { name: "--ph-blue-300", value: "var(--ph-blue-300)" },
      { name: "--ph-blue-400", value: "var(--ph-blue-400)" },
      { name: "--ph-blue-500", value: "var(--ph-blue-500)" },
      { name: "--ph-blue-600", value: "var(--ph-blue-600)" },
      { name: "--ph-blue-700", value: "var(--ph-blue-700)" },
      { name: "--ph-blue-800", value: "var(--ph-blue-800)" },
      { name: "--ph-blue-900", value: "var(--ph-blue-900)" },
    ],
  },
  {
    label: "Neutral",
    tokens: [
      { name: "--ph-neutral-50", value: "var(--ph-neutral-50)" },
      { name: "--ph-neutral-100", value: "var(--ph-neutral-100)" },
      { name: "--ph-neutral-200", value: "var(--ph-neutral-200)" },
      { name: "--ph-neutral-300", value: "var(--ph-neutral-300)" },
      { name: "--ph-neutral-400", value: "var(--ph-neutral-400)" },
      { name: "--ph-neutral-500", value: "var(--ph-neutral-500)" },
      { name: "--ph-neutral-600", value: "var(--ph-neutral-600)" },
      { name: "--ph-neutral-700", value: "var(--ph-neutral-700)" },
      { name: "--ph-neutral-800", value: "var(--ph-neutral-800)" },
      { name: "--ph-neutral-900", value: "var(--ph-neutral-900)" },
    ],
  },
  {
    label: "Flag Accents",
    tokens: [
      { name: "--ph-red-500", value: "var(--ph-red-500)" },
      { name: "--ph-yellow-500", value: "var(--ph-yellow-500)" },
    ],
  },
  {
    label: "Status",
    tokens: [
      { name: "--ph-success", value: "var(--ph-success)" },
      { name: "--ph-warning", value: "var(--ph-warning)" },
      { name: "--ph-error", value: "var(--ph-error)" },
      { name: "--ph-info", value: "var(--ph-info)" },
    ],
  },
];

const semanticColorGroups = [
  {
    label: "Surface",
    tokens: [
      { name: "--ph-surface-page", value: "var(--ph-surface-page)" },
      { name: "--ph-surface-page-alt", value: "var(--ph-surface-page-alt)" },
      { name: "--ph-surface-card", value: "var(--ph-surface-card)" },
      { name: "--ph-surface-modal", value: "var(--ph-surface-modal)" },
      { name: "--ph-surface-elevated", value: "var(--ph-surface-elevated)" },
    ],
  },
  {
    label: "Text",
    tokens: [
      { name: "--ph-text-primary", value: "var(--ph-text-primary)" },
      { name: "--ph-text-secondary", value: "var(--ph-text-secondary)" },
      { name: "--ph-text-tertiary", value: "var(--ph-text-tertiary)" },
      { name: "--ph-text-disabled", value: "var(--ph-text-disabled)" },
      { name: "--ph-text-inverse", value: "var(--ph-text-inverse)" },
      { name: "--ph-text-link", value: "var(--ph-text-link)" },
    ],
  },
  {
    label: "Border",
    tokens: [
      { name: "--ph-border-default", value: "var(--ph-border-default)" },
      { name: "--ph-border-hover", value: "var(--ph-border-hover)" },
      { name: "--ph-border-focus", value: "var(--ph-border-focus)" },
      { name: "--ph-border-disabled", value: "var(--ph-border-disabled)" },
    ],
  },
  {
    label: "Status",
    tokens: [
      { name: "--ph-status-info", value: "var(--ph-status-info)" },
      { name: "--ph-status-success", value: "var(--ph-status-success)" },
      { name: "--ph-status-warning", value: "var(--ph-status-warning)" },
      { name: "--ph-status-error", value: "var(--ph-status-error)" },
    ],
  },
  {
    label: "Trust / Verification",
    tokens: [
      { name: "--ph-trust-verified", value: "var(--ph-trust-verified)" },
      { name: "--ph-trust-pending", value: "var(--ph-trust-pending)" },
      { name: "--ph-trust-unverified", value: "var(--ph-trust-unverified)" },
      { name: "--ph-trust-official", value: "var(--ph-trust-official)" },
    ],
  },
  {
    label: "Urgency / Alert",
    tokens: [
      { name: "--ph-urgent-critical", value: "var(--ph-urgent-critical)" },
      { name: "--ph-urgent-high", value: "var(--ph-urgent-high)" },
      { name: "--ph-urgent-medium", value: "var(--ph-urgent-medium)" },
      { name: "--ph-urgent-low", value: "var(--ph-urgent-low)" },
    ],
  },
];

const typeScale = [
  { token: "--ph-font-size-xs", label: "xs", size: "0.75rem" },
  { token: "--ph-font-size-sm", label: "sm", size: "0.875rem" },
  { token: "--ph-font-size-base", label: "base", size: "1rem" },
  { token: "--ph-font-size-lg", label: "lg", size: "1.125rem" },
  { token: "--ph-font-size-xl", label: "xl", size: "1.25rem" },
  { token: "--ph-font-size-2xl", label: "2xl", size: "1.5rem" },
  { token: "--ph-font-size-3xl", label: "3xl", size: "1.875rem" },
  { token: "--ph-font-size-4xl", label: "4xl", size: "2.25rem" },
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

export default function TokenExplorer() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    document.documentElement.setAttribute("data-ph-theme", theme);
  }, [theme]);

  return (
    <div className="min-h-dvh" style={{ backgroundColor: "var(--ph-surface-page)", color: "var(--ph-text-primary)" }}>
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="flex items-center justify-between mb-16">
          <div>
            <h1 className="text-3xl font-semibold mb-2">Token Explorer</h1>
            <p style={{ color: "var(--ph-text-secondary)" }} className="text-sm">
              @pilipinas/themes v0 — live visual proof of the token architecture
            </p>
          </div>
          <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150"
            style={{
              backgroundColor: "var(--ph-surface-elevated)",
              border: "1px solid var(--ph-border-default)",
              color: "var(--ph-text-primary)",
            }}
          >
            {theme === "light" ? "Dark" : "Light"} mode
          </button>
        </div>

        {/* Primitive Colors */}
        <section className="mb-16">
          <h2 className="text-xl font-semibold mb-2">Primitive Colors</h2>
          <p className="text-sm mb-6" style={{ color: "var(--ph-text-secondary)" }}>
            Raw color values — no semantic meaning attached yet. Reference: research/02-color-contrast-outdoor.
          </p>
          <div className="space-y-8">
            {primitiveColorGroups.map((group) => (
              <div key={group.label}>
                <h3 className="text-sm font-medium mb-3" style={{ color: "var(--ph-text-tertiary)" }}>
                  {group.label}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {group.tokens.map((t) => (
                    <Swatch key={t.name} name={t.name} value={t.value} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Type Scale */}
        <section className="mb-16">
          <h2 className="text-xl font-semibold mb-2">Type Scale</h2>
          <p className="text-sm mb-6" style={{ color: "var(--ph-text-secondary)" }}>
            1.25 modular scale (major third). Line heights adjusted for Filipino text. Reference: research/03-typography-filipino-english.
          </p>
          <div className="space-y-3" style={{ fontFamily: "var(--ph-font-family)" }}>
            {typeScale.map((t) => (
              <div key={t.token} className="flex items-baseline gap-4">
                <span
                  className="w-20 text-xs font-mono shrink-0"
                  style={{ color: "var(--ph-text-tertiary)" }}
                >
                  {t.label}
                </span>
                <span
                  style={{ fontSize: `var(${t.token})` }}
                  className="text-pretty"
                >
                  Ang mabilis na kayumangging soro ay tumatalon sa ibabaw ng tamad na aso.
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Spacing */}
        <section className="mb-16">
          <h2 className="text-xl font-semibold mb-2">Spacing</h2>
          <p className="text-sm mb-6" style={{ color: "var(--ph-text-secondary)" }}>
            4px base unit with 1.5 scale at larger sizes.
          </p>
          <div className="space-y-3">
            {spacingValues.map((s) => (
              <div key={s.token} className="flex items-center gap-4">
                <span
                  className="w-28 text-xs font-mono shrink-0"
                  style={{ color: "var(--ph-text-tertiary)" }}
                >
                  {s.label}
                </span>
                <div
                  className="h-6 rounded"
                  style={{
                    width: `var(${s.token})`,
                    backgroundColor: "var(--ph-blue-500)",
                    opacity: s.token === "--ph-space-0" ? 0 : 0.6,
                    minWidth: s.token === "--ph-space-0" ? "1px" : undefined,
                  }}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Semantic Colors */}
        <section className="mb-16">
          <h2 className="text-xl font-semibold mb-2">Semantic Colors</h2>
          <p className="text-sm mb-6" style={{ color: "var(--ph-text-secondary)" }}>
            Role-based mappings — these carry the Philippine-specific design thinking. Values change with light/dark mode.
          </p>
          <div className="space-y-8">
            {semanticColorGroups.map((group) => (
              <div key={group.label}>
                <h3 className="text-sm font-medium mb-3" style={{ color: "var(--ph-text-tertiary)" }}>
                  {group.label}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {group.tokens.map((t) => (
                    <Swatch key={t.name} name={t.name} value={t.value} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Radii */}
        <section className="mb-16">
          <h2 className="text-xl font-semibold mb-2">Border Radius</h2>
          <p className="text-sm mb-6" style={{ color: "var(--ph-text-secondary)" }}>
            Consistent corner radii used across components.
          </p>
          <div className="flex flex-wrap gap-4">
            {[
              { token: "--ph-radius-none", label: "none" },
              { token: "--ph-radius-sm", label: "sm" },
              { token: "--ph-radius-md", label: "md" },
              { token: "--ph-radius-lg", label: "lg" },
              { token: "--ph-radius-xl", label: "xl" },
              { token: "--ph-radius-full", label: "full" },
            ].map((r) => (
              <div key={r.token} className="flex flex-col items-center gap-2">
                <div
                  className="size-12"
                  style={{
                    borderRadius: `var(${r.token})`,
                    backgroundColor: "var(--ph-blue-500)",
                  }}
                />
                <span className="text-xs font-mono" style={{ color: "var(--ph-text-tertiary)" }}>
                  {r.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <div className="pt-8 border-t" style={{ borderColor: "var(--ph-border-default)" }}>
          <p className="text-xs" style={{ color: "var(--ph-text-tertiary)" }}>
            @pilipinas/themes v0 — token architecture. Switch to dark mode to see semantic tokens re-map.
          </p>
        </div>
      </div>
    </div>
  );
}

function Swatch({ name, value }: { name: string; value: string }) {
  return (
    <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg border text-xs font-mono"
      style={{
        backgroundColor: "var(--ph-surface-card)",
        borderColor: "var(--ph-border-default)",
      }}
    >
      <span
        className="size-5 rounded shrink-0 border"
        style={{
          backgroundColor: value,
          borderColor: "var(--ph-border-default)",
        }}
      />
      <div className="flex flex-col">
        <span style={{ color: "var(--ph-text-primary)" }}>{name}</span>
      </div>
    </div>
  );
}
