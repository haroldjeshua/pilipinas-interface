"use client";

import { useTheme } from "next-themes";
import { useCallback, useState } from "react";

type PrimitiveToken = {
  name: string;
  hex: string;
};

const primitiveColorGroups: { label: string; tokens: PrimitiveToken[] }[] = [
  {
    label: "Brand Blue (Bughaw)",
    tokens: [
      { name: "--ph-blue-50", hex: "#e8edf5" },
      { name: "--ph-blue-100", hex: "#c5d1e8" },
      { name: "--ph-blue-200", hex: "#9eb0d9" },
      { name: "--ph-blue-300", hex: "#708fc7" },
      { name: "--ph-blue-400", hex: "#4d73b8" },
      { name: "--ph-blue-500", hex: "#0032a0" },
      { name: "--ph-blue-600", hex: "#002a87" },
      { name: "--ph-blue-700", hex: "#00226e" },
      { name: "--ph-blue-800", hex: "#001a54" },
      { name: "--ph-blue-900", hex: "#00113a" },
    ],
  },
  {
    label: "Neutral (Cool Gray)",
    tokens: [
      { name: "--ph-neutral-0", hex: "#ffffff" },
      { name: "--ph-neutral-50", hex: "#f7f7f7" },
      { name: "--ph-neutral-100", hex: "#e5e5e5" },
      { name: "--ph-neutral-200", hex: "#d4d4d4" },
      { name: "--ph-neutral-300", hex: "#a3a3a3" },
      { name: "--ph-neutral-400", hex: "#7a7a7a" },
      { name: "--ph-neutral-500", hex: "#5c5c5c" },
      { name: "--ph-neutral-600", hex: "#4a4a4a" },
      { name: "--ph-neutral-700", hex: "#3d3d3d" },
      { name: "--ph-neutral-800", hex: "#2e2e2e" },
      { name: "--ph-neutral-900", hex: "#1a1a1a" },
      { name: "--ph-neutral-950", hex: "#0d0d0d" },
    ],
  },
  {
    label: "Red (Pula)",
    tokens: [
      { name: "--ph-red-50", hex: "#fff1f2" },
      { name: "--ph-red-100", hex: "#ffe4e6" },
      { name: "--ph-red-300", hex: "#fca5a5" },
      { name: "--ph-red-500", hex: "#bf0d3e" },
      { name: "--ph-red-600", hex: "#dc2626" },
      { name: "--ph-red-700", hex: "#b91c1c" },
      { name: "--ph-red-900", hex: "#7f1d1d" },
    ],
  },
  {
    label: "Gold (Ginto)",
    tokens: [
      { name: "--ph-gold-50", hex: "#fffbeb" },
      { name: "--ph-gold-100", hex: "#fef3c7" },
      { name: "--ph-gold-300", hex: "#fcd34d" },
      { name: "--ph-gold-500", hex: "#f59e0b" },
      { name: "--ph-gold-600", hex: "#d97706" },
      { name: "--ph-gold-700", hex: "#b45309" },
    ],
  },
  {
    label: "Green",
    tokens: [
      { name: "--ph-green-50", hex: "#f0fdf4" },
      { name: "--ph-green-100", hex: "#dcfce7" },
      { name: "--ph-green-300", hex: "#86efac" },
      { name: "--ph-green-500", hex: "#22c55e" },
      { name: "--ph-green-700", hex: "#15803d" },
      { name: "--ph-green-900", hex: "#14532d" },
    ],
  },
  {
    label: "Legacy aliases",
    tokens: [
      { name: "--ph-yellow-500", hex: "#fed141" },
      { name: "--ph-success", hex: "#1a7d3a" },
      { name: "--ph-warning", hex: "#b87a00" },
      { name: "--ph-error", hex: "#b81c2e" },
      { name: "--ph-info", hex: "#0055b8" },
    ],
  },
];

type SemanticToken = {
  name: string;
  value: string;
};

const semanticColorGroups: { label: string; tokens: SemanticToken[] }[] = [
  {
    label: "Surface (4-tier)",
    tokens: [
      { name: "--ph-surface-base", value: "var(--ph-neutral-0)" },
      { name: "--ph-surface-subtle", value: "var(--ph-neutral-50)" },
      { name: "--ph-surface-muted", value: "var(--ph-neutral-100)" },
      { name: "--ph-surface-overlay", value: "var(--ph-neutral-200)" },
    ],
  },
  {
    label: "Surface (legacy)",
    tokens: [
      { name: "--ph-surface-page", value: "var(--ph-surface-base)" },
      { name: "--ph-surface-card", value: "var(--ph-surface-base)" },
      { name: "--ph-surface-elevated", value: "var(--ph-surface-base)" },
      { name: "--ph-surface-modal", value: "var(--ph-surface-base)" },
      { name: "--ph-surface-page-alt", value: "var(--ph-surface-subtle)" },
      { name: "--ph-surface-tooltip", value: "var(--ph-neutral-900)" },
    ],
  },
  {
    label: "Text",
    tokens: [
      { name: "--ph-text-primary", value: "var(--ph-neutral-900)" },
      { name: "--ph-text-secondary", value: "var(--ph-neutral-600)" },
      { name: "--ph-text-tertiary", value: "var(--ph-neutral-400)" },
      { name: "--ph-text-disabled", value: "var(--ph-neutral-300)" },
      { name: "--ph-text-inverse", value: "var(--ph-neutral-0)" },
      { name: "--ph-text-link", value: "var(--ph-brand-default)" },
    ],
  },
  {
    label: "Border",
    tokens: [
      { name: "--ph-border-subtle", value: "var(--ph-neutral-100)" },
      { name: "--ph-border-default", value: "var(--ph-neutral-200)" },
      { name: "--ph-border-strong", value: "var(--ph-neutral-400)" },
      { name: "--ph-border-hover", value: "var(--ph-border-strong)" },
      { name: "--ph-border-focus", value: "var(--ph-brand-default)" },
      { name: "--ph-border-disabled", value: "var(--ph-border-subtle)" },
    ],
  },
  {
    label: "Brand",
    tokens: [
      { name: "--ph-brand-default", value: "var(--ph-blue-600)" },
      { name: "--ph-brand-hover", value: "var(--ph-blue-700)" },
      { name: "--ph-brand-muted", value: "var(--ph-blue-50)" },
      { name: "--ph-brand-text", value: "var(--ph-blue-700)" },
    ],
  },
  {
    label: "Status",
    tokens: [
      { name: "--ph-status-info", value: "var(--ph-blue-500)" },
      { name: "--ph-status-info-muted", value: "var(--ph-blue-50)" },
      { name: "--ph-status-info-text", value: "var(--ph-blue-700)" },
      { name: "--ph-status-success", value: "var(--ph-green-500)" },
      { name: "--ph-status-success-muted", value: "var(--ph-green-50)" },
      { name: "--ph-status-success-text", value: "var(--ph-green-700)" },
      { name: "--ph-status-warning", value: "var(--ph-gold-500)" },
      { name: "--ph-status-warning-muted", value: "var(--ph-gold-50)" },
      { name: "--ph-status-warning-text", value: "var(--ph-gold-700)" },
      { name: "--ph-status-error", value: "var(--ph-red-500)" },
      { name: "--ph-status-error-muted", value: "var(--ph-red-50)" },
      { name: "--ph-status-error-text", value: "var(--ph-red-700)" },
    ],
  },
  {
    label: "Alert (PH urgency)",
    tokens: [
      { name: "--ph-alert-advisory", value: "var(--ph-gold-300)" },
      { name: "--ph-alert-advisory-text", value: "var(--ph-gold-700)" },
      { name: "--ph-alert-watch", value: "var(--ph-gold-500)" },
      { name: "--ph-alert-watch-text", value: "var(--ph-gold-700)" },
      { name: "--ph-alert-warning", value: "var(--ph-red-500)" },
      { name: "--ph-alert-warning-text", value: "var(--ph-red-700)" },
      { name: "--ph-alert-danger", value: "var(--ph-red-700)" },
      { name: "--ph-alert-danger-text", value: "var(--ph-neutral-0)" },
    ],
  },
  {
    label: "Trust / Verification",
    tokens: [
      { name: "--ph-trust-official", value: "var(--ph-blue-700)" },
      { name: "--ph-trust-verified", value: "var(--ph-green-700)" },
      { name: "--ph-trust-pending", value: "var(--ph-gold-600)" },
      { name: "--ph-trust-unverified", value: "var(--ph-neutral-400)" },
    ],
  },
  {
    label: "Urgency (legacy)",
    tokens: [
      { name: "--ph-urgent-critical", value: "var(--ph-alert-danger)" },
      { name: "--ph-urgent-high", value: "var(--ph-alert-warning)" },
      { name: "--ph-urgent-medium", value: "var(--ph-alert-watch)" },
      { name: "--ph-urgent-low", value: "var(--ph-alert-advisory)" },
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
    <div className="space-y-20">
      <div className="flex items-center justify-end">
        <span
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border"
          style={{
            backgroundColor: "var(--ph-surface-subtle)",
            borderColor: "var(--ph-border-subtle)",
            color: "var(--ph-text-secondary)",
          }}
        >
          <span
            className="size-2 rounded-full"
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
        description="Raw color values — the full palette before any semantic meaning is attached."
      >
        <div className="space-y-16">
          {primitiveColorGroups.map((group) => (
            <PaletteGroup key={group.label} label={group.label} tokens={group.tokens} />
          ))}
        </div>
      </Section>

      <Section
        title="Semantic Colors"
        description="Role-based mappings — these carry the Philippine-specific design thinking. Values change with theme."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
              <span
                className="w-24 text-xs font-mono tabular-nums shrink-0"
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
        <div className="space-y-4">
          {spacingValues.map((s) => (
            <div key={s.token} className="flex items-center gap-6">
              <span
                className="w-32 text-xs font-mono tabular-nums shrink-0"
                style={{ color: "var(--ph-text-tertiary)" }}
              >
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

      <Section
        title="Border Radius"
        description="Consistent corner radii used across components."
      >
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
        className="pt-8 border-t text-xs"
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
      <h2
        className="text-2xl font-semibold mb-2 text-balance"
        style={{ color: "var(--ph-text-primary)" }}
      >
        {title}
      </h2>
      <p
        className="text-sm mb-8 text-pretty max-w-prose"
        style={{ color: "var(--ph-text-secondary)" }}
      >
        {description}
      </p>
      {children}
    </section>
  );
}

function PaletteGroup({ label, tokens }: { label: string; tokens: PrimitiveToken[] }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3
          className="text-xs font-medium uppercase tracking-widest py-1"
          style={{ color: "var(--ph-text-tertiary)" }}
        >
          {label}
        </h3>
        <CopyMenu
          onCopyCSS={() => copyToClipboard(tokens.map((t) => `${t.name}: ${t.hex};`).join("\n"))}
          onCopyTailwind={() => copyToClipboard(tokens.map((t) => {
            const step = t.name.replace("--ph-", "").replace(/-(\d+)$/, "-$1");
            return `--color-${step}: ${t.hex};`;
          }).join("\n"))}
        />
      </div>

      <div className="flex rounded-sm overflow-hidden border mb-6"
        style={{ borderColor: "var(--ph-border-subtle)" }}
      >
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

      <div
        className="rounded-lg border overflow-hidden"
        style={{ borderColor: "var(--ph-border-subtle)" }}
      >
        {tokens.map((t, i) => (
          <button
            key={t.name}
            className="grid grid-cols-[2.5rem_1fr] items-center gap-3 px-4 py-2.5 text-xs font-mono transition-colors w-full text-left cursor-pointer hover:bg-fd-accent/50"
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
            />
            <span className="truncate">{t.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function SemanticGroup({ label, tokens }: { label: string; tokens: SemanticToken[] }) {
  return (
    <div
      className="rounded-lg border p-5"
      style={{
        borderColor: "var(--ph-border-subtle)",
        backgroundColor: "var(--ph-surface-subtle)",
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3
          className="text-xs font-medium uppercase tracking-widest py-1"
          style={{ color: "var(--ph-text-tertiary)" }}
        >
          {label}
        </h3>
        <CopyMenu
          onCopyCSS={() => copyToClipboard(tokens.map((t) => `${t.name}: ${t.value};`).join("\n"))}
          onCopyTailwind={() => copyToClipboard(tokens.map((t) => {
            const name = t.name.replace("--ph-", "").replace(/-/g, "-");
            return `${name}: ${t.value};`;
          }).join("\n"))}
        />
      </div>
      <div className="space-y-2.5">
        {tokens.map((t) => (
          <button
            key={t.name}
            className="flex items-center gap-3 px-3 py-2 rounded-md text-xs font-mono transition-colors w-full text-left cursor-pointer hover:bg-fd-accent/50"
            style={{
              backgroundColor: "var(--ph-surface-base)",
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
            />
            <span className="truncate">{t.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function CopyMenu({ onCopyCSS, onCopyTailwind }: { onCopyCSS: () => void; onCopyTailwind: () => void }) {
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
        className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-mono transition-colors hover:bg-fd-accent/50"
        style={{ color: "var(--ph-text-tertiary)" }}
        onClick={() => setOpen(!open)}
        aria-label="Copy palette"
      >
        {feedback ?? "Copy"}
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
          <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
        </svg>
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div
            className="absolute right-0 top-full mt-1 z-20 rounded-lg border shadow-lg overflow-hidden min-w-36"
            style={{
              backgroundColor: "var(--ph-surface-base)",
              borderColor: "var(--ph-border-default)",
            }}
          >
            <button
              className="block w-full text-left px-3 py-2 text-xs font-mono transition-colors hover:bg-fd-accent/50"
              style={{ color: "var(--ph-text-primary)" }}
              onClick={() => copy("Copied CSS", onCopyCSS)}
            >
              Vanilla CSS
            </button>
            <button
              className="block w-full text-left px-3 py-2 text-xs font-mono transition-colors hover:bg-fd-accent/50"
              style={{ color: "var(--ph-text-primary)" }}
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
