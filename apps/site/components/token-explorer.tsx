"use client";

import { useTheme } from "next-themes";

const primitiveColorGroups = [
  {
    label: "Brand Blue (Bughaw)",
    tokens: [
      "--ph-blue-50",
      "--ph-blue-100",
      "--ph-blue-200",
      "--ph-blue-300",
      "--ph-blue-400",
      "--ph-blue-500",
      "--ph-blue-600",
      "--ph-blue-700",
      "--ph-blue-800",
      "--ph-blue-900",
    ],
  },
  {
    label: "Neutral (Cool Gray)",
    tokens: [
      "--ph-neutral-0",
      "--ph-neutral-50",
      "--ph-neutral-100",
      "--ph-neutral-200",
      "--ph-neutral-300",
      "--ph-neutral-400",
      "--ph-neutral-500",
      "--ph-neutral-600",
      "--ph-neutral-700",
      "--ph-neutral-800",
      "--ph-neutral-900",
      "--ph-neutral-950",
    ],
  },
  {
    label: "Red (Pula)",
    tokens: [
      "--ph-red-50",
      "--ph-red-100",
      "--ph-red-300",
      "--ph-red-500",
      "--ph-red-600",
      "--ph-red-700",
      "--ph-red-900",
    ],
  },
  {
    label: "Gold (Ginto)",
    tokens: [
      "--ph-gold-50",
      "--ph-gold-100",
      "--ph-gold-300",
      "--ph-gold-500",
      "--ph-gold-600",
      "--ph-gold-700",
    ],
  },
  {
    label: "Green",
    tokens: [
      "--ph-green-50",
      "--ph-green-100",
      "--ph-green-300",
      "--ph-green-500",
      "--ph-green-700",
      "--ph-green-900",
    ],
  },
  {
    label: "Legacy aliases",
    tokens: [
      "--ph-yellow-500",
      "--ph-success",
      "--ph-warning",
      "--ph-error",
      "--ph-info",
    ],
  },
];

const semanticColorGroups = [
  {
    label: "Surface (4-tier)",
    tokens: [
      "--ph-surface-base",
      "--ph-surface-subtle",
      "--ph-surface-muted",
      "--ph-surface-overlay",
    ],
  },
  {
    label: "Surface (legacy)",
    tokens: [
      "--ph-surface-page",
      "--ph-surface-card",
      "--ph-surface-elevated",
      "--ph-surface-modal",
      "--ph-surface-page-alt",
      "--ph-surface-tooltip",
    ],
  },
  {
    label: "Text",
    tokens: [
      "--ph-text-primary",
      "--ph-text-secondary",
      "--ph-text-tertiary",
      "--ph-text-disabled",
      "--ph-text-inverse",
      "--ph-text-link",
    ],
  },
  {
    label: "Border",
    tokens: [
      "--ph-border-subtle",
      "--ph-border-default",
      "--ph-border-strong",
      "--ph-border-hover",
      "--ph-border-focus",
      "--ph-border-disabled",
    ],
  },
  {
    label: "Brand",
    tokens: [
      "--ph-brand-default",
      "--ph-brand-hover",
      "--ph-brand-muted",
      "--ph-brand-text",
    ],
  },
  {
    label: "Status",
    tokens: [
      "--ph-status-info",
      "--ph-status-info-muted",
      "--ph-status-info-text",
      "--ph-status-success",
      "--ph-status-success-muted",
      "--ph-status-success-text",
      "--ph-status-warning",
      "--ph-status-warning-muted",
      "--ph-status-warning-text",
      "--ph-status-error",
      "--ph-status-error-muted",
      "--ph-status-error-text",
    ],
  },
  {
    label: "Alert (PH urgency)",
    tokens: [
      "--ph-alert-advisory",
      "--ph-alert-advisory-text",
      "--ph-alert-watch",
      "--ph-alert-watch-text",
      "--ph-alert-warning",
      "--ph-alert-warning-text",
      "--ph-alert-danger",
      "--ph-alert-danger-text",
    ],
  },
  {
    label: "Trust / Verification",
    tokens: [
      "--ph-trust-official",
      "--ph-trust-verified",
      "--ph-trust-pending",
      "--ph-trust-unverified",
    ],
  },
  {
    label: "Urgency (legacy)",
    tokens: [
      "--ph-urgent-critical",
      "--ph-urgent-high",
      "--ph-urgent-medium",
      "--ph-urgent-low",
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

export default function TokenExplorer() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <div className="space-y-12">
      <div className="flex items-center justify-end">
        <span
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border"
          style={{
            backgroundColor: "var(--ph-surface-subtle)",
            borderColor: "var(--ph-border-subtle)",
            color: "var(--ph-text-secondary)",
          }}
        >
          <span
            className="size-1.5 rounded-full"
            style={{
              backgroundColor: isDark
                ? "var(--ph-blue-400)"
                : "var(--ph-blue-600)",
            }}
          />
          {isDark ? "Viewing in dark mode" : "Viewing in light mode"}
        </span>
      </div>

      <Section
        title="Primitive Colors"
        description="Raw color values — no semantic meaning attached yet."
      >
        <div className="space-y-8">
          {primitiveColorGroups.map((group) => (
            <div key={group.label}>
              <h3 className="text-xs font-medium uppercase tracking-widest mb-3 text-pretty"
                style={{ color: "var(--ph-text-tertiary)" }}
              >
                {group.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.tokens.map((name) => (
                  <Swatch key={name} name={name} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Semantic Colors"
        description="Role-based mappings — these carry the Philippine-specific design thinking. Values change with theme."
      >
        <div className="space-y-8">
          {semanticColorGroups.map((group) => (
            <div key={group.label}>
              <h3 className="text-xs font-medium uppercase tracking-widest mb-3 text-pretty"
                style={{ color: "var(--ph-text-tertiary)" }}
              >
                {group.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.tokens.map((name) => (
                  <Swatch key={name} name={name} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Type Scale"
        description="1.25 modular scale (major third). Line heights calibrated for Filipino text."
      >
        <div className="space-y-2.5" style={{ fontFamily: "var(--ph-font-family)" }}>
          {typeScale.map((t) => (
            <div key={t.token} className="flex items-baseline gap-4">
              <span
                className="w-20 text-xs font-mono tabular-nums shrink-0"
                style={{ color: "var(--ph-text-tertiary)" }}
              >
                {t.label} {t.size}
              </span>
              <span
                className="text-pretty"
                style={{ fontSize: `var(${t.token})` }}
              >
                Ang mabilis na kayumangging soro ay tumatalon sa ibabaw ng tamad na aso.
              </span>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Spacing"
        description="4px base unit with 1.5 scale at larger sizes."
      >
        <div className="space-y-2.5">
          {spacingValues.map((s) => (
            <div key={s.token} className="flex items-center gap-4">
              <span
                className="w-28 text-xs font-mono tabular-nums shrink-0"
                style={{ color: "var(--ph-text-tertiary)" }}
              >
                {s.label}
              </span>
              <div
                className="h-6 rounded-sm shadow-sm"
                style={{
                  width: `var(${s.token})`,
                  backgroundColor: "var(--ph-blue-500)",
                  opacity: s.token === "--ph-space-0" ? 0 : 0.5,
                  minWidth: s.token === "--ph-space-0" ? "1px" : undefined,
                }}
              />
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Border Radius"
        description="Consistent corner radii used across components."
      >
        <div className="flex flex-wrap gap-4">
          {radiusValues.map((r) => (
            <div key={r.token} className="flex flex-col items-center gap-2">
              <div
                className="size-12 shadow-sm"
                style={{
                  borderRadius: `var(${r.token})`,
                  backgroundColor: "var(--ph-blue-500)",
                }}
              />
              <span
                className="text-xs font-mono tabular-nums"
                style={{ color: "var(--ph-text-tertiary)" }}
              >
                {r.label}
              </span>
            </div>
          ))}
        </div>
      </Section>

      <div
        className="pt-6 border-t text-xs"
        style={{
          borderColor: "var(--ph-border-default)",
          color: "var(--ph-text-tertiary)",
        }}
      >
        @pilipinas/themes v0 — three-layer token architecture
      </div>
    </div>
  );
}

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
      <h2 className="text-xl font-semibold mb-1 text-balance">{title}</h2>
      <p
        className="text-sm mb-6 text-pretty"
        style={{ color: "var(--ph-text-secondary)" }}
      >
        {description}
      </p>
      {children}
    </section>
  );
}

function Swatch({ name }: { name: string }) {
  return (
    <div
      className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs font-mono shadow-sm"
      style={{
        backgroundColor: "var(--ph-surface-subtle)",
        border: "1px solid var(--ph-border-subtle)",
      }}
    >
      <span
        className="size-4 rounded-sm shrink-0"
        style={{
          backgroundColor: `var(${name})`,
          border: "1px solid var(--ph-border-default)",
        }}
      />
      <span style={{ color: "var(--ph-text-primary)" }}>{name}</span>
    </div>
  );
}
