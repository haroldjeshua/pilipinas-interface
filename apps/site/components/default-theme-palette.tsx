"use client";

import { useCallback } from "react";
import { toast } from "sonner";

type Token = {
  name: string;
  light: string;
  dark: string;
};

type Category = {
  label: string;
  tokens: Token[];
};

const categories: Category[] = [
  {
    label: "Surface",
    tokens: [
      { name: "--ph-surface-base", light: "oklch(1.000 0.000 90)", dark: "oklch(0.159 0.000 90)" },
      {
        name: "--ph-surface-subtle",
        light: "oklch(0.976 0.000 90)",
        dark: "oklch(0.218 0.000 90)",
      },
      { name: "--ph-surface-muted", light: "oklch(0.922 0.000 90)", dark: "oklch(0.301 0.000 90)" },
      {
        name: "--ph-surface-overlay",
        light: "oklch(0.870 0.000 90)",
        dark: "oklch(0.360 0.000 90)",
      },
    ],
  },
  {
    label: "Text",
    tokens: [
      { name: "--ph-text-primary", light: "oklch(0.218 0.000 90)", dark: "oklch(0.976 0.000 90)" },
      {
        name: "--ph-text-secondary",
        light: "oklch(0.409 0.000 90)",
        dark: "oklch(0.580 0.000 90)",
      },
      { name: "--ph-text-tertiary", light: "oklch(0.580 0.000 90)", dark: "oklch(0.475 0.000 90)" },
      { name: "--ph-text-disabled", light: "oklch(0.715 0.000 90)", dark: "oklch(0.360 0.000 90)" },
      { name: "--ph-text-inverse", light: "oklch(1.000 0.000 90)", dark: "oklch(0.218 0.000 90)" },
    ],
  },
  {
    label: "Border",
    tokens: [
      { name: "--ph-border-subtle", light: "oklch(0.922 0.000 90)", dark: "oklch(0.301 0.000 90)" },
      {
        name: "--ph-border-default",
        light: "oklch(0.870 0.000 90)",
        dark: "oklch(0.360 0.000 90)",
      },
      { name: "--ph-border-strong", light: "oklch(0.580 0.000 90)", dark: "oklch(0.475 0.000 90)" },
    ],
  },
  {
    label: "Brand",
    tokens: [
      {
        name: "--ph-brand-default",
        light: "oklch(0.335 0.160 262)",
        dark: "oklch(0.335 0.160 262)",
      },
      { name: "--ph-brand-hover", light: "oklch(0.292 0.137 262)", dark: "oklch(0.292 0.137 262)" },
      { name: "--ph-brand-muted", light: "oklch(0.945 0.012 260)", dark: "oklch(0.196 0.084 261)" },
      { name: "--ph-brand-text", light: "oklch(0.292 0.137 262)", dark: "oklch(0.292 0.137 262)" },
    ],
  },
  {
    label: "Status",
    tokens: [
      { name: "--ph-status-info", light: "oklch(0.376 0.183 263)", dark: "oklch(0.376 0.183 263)" },
      {
        name: "--ph-status-success",
        light: "oklch(0.723 0.192 150)",
        dark: "oklch(0.723 0.192 150)",
      },
      {
        name: "--ph-status-warning",
        light: "oklch(0.769 0.165 70)",
        dark: "oklch(0.769 0.165 70)",
      },
      { name: "--ph-status-error", light: "oklch(0.515 0.201 16)", dark: "oklch(0.515 0.201 16)" },
    ],
  },
  {
    label: "Alert",
    tokens: [
      {
        name: "--ph-alert-advisory",
        light: "oklch(0.879 0.153 92)",
        dark: "oklch(0.879 0.153 92)",
      },
      { name: "--ph-alert-watch", light: "oklch(0.769 0.165 70)", dark: "oklch(0.769 0.165 70)" },
      { name: "--ph-alert-warning", light: "oklch(0.515 0.201 16)", dark: "oklch(0.515 0.201 16)" },
      { name: "--ph-alert-danger", light: "oklch(0.505 0.190 28)", dark: "oklch(0.505 0.190 28)" },
    ],
  },
  {
    label: "Trust",
    tokens: [
      {
        name: "--ph-trust-official",
        light: "oklch(0.292 0.137 262)",
        dark: "oklch(0.376 0.183 263)",
      },
      {
        name: "--ph-trust-verified",
        light: "oklch(0.527 0.137 150)",
        dark: "oklch(0.723 0.192 150)",
      },
      { name: "--ph-trust-pending", light: "oklch(0.666 0.157 58)", dark: "oklch(0.769 0.165 70)" },
      {
        name: "--ph-trust-unverified",
        light: "oklch(0.580 0.000 90)",
        dark: "oklch(0.475 0.000 90)",
      },
    ],
  },
];

function copyToClipboard(text: string) {
  try {
    navigator.clipboard.writeText(text);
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

function SwatchCell({
  value,
  mode,
  tokenName,
  onCopy,
}: {
  value: string;
  mode: string;
  tokenName?: string;
  onCopy: () => void;
}) {
  return (
    <button
      className="inline-flex items-center gap-1.5 font-mono text-xs text-text-tertiary cursor-pointer hover:text-text-primary transition-colors"
      onClick={(e) => {
        e.stopPropagation();
        onCopy();
      }}
      title={`Copy ${tokenName ?? mode} value`}
    >
      <span
        className="size-5 rounded shrink-0 border border-border-subtle"
        style={{ backgroundColor: value }}
      />
      <span className="truncate">{value}</span>
    </button>
  );
}

export default function DefaultThemePalette() {
  const copy = useCallback((text: string, msg: string) => {
    copyToClipboard(text);
    toast(msg, { duration: 2000 });
  }, []);

  return (
    <div className="space-y-12">
      {categories.map((cat) => (
        <div key={cat.label}>
          <h3 className="text-xs font-medium uppercase tracking-widest mb-3 text-text-tertiary">
            {cat.label}
          </h3>

          <div className="rounded-lg border border-border-subtle overflow-hidden">
            <div className="grid grid-cols-[1fr_1fr_1fr] items-center gap-3 px-4 py-2 text-[10px] font-mono uppercase tracking-widest border-b border-border-subtle bg-surface-muted text-text-tertiary">
              <span>Token</span>
              <span>Light</span>
              <span>Dark</span>
            </div>
            {cat.tokens.map((t) => (
              <div
                key={t.name}
                className="grid grid-cols-[1fr_1fr_1fr] items-center gap-3 px-4 py-2.5 text-xs font-mono transition-colors hover:bg-fd-accent/50 cursor-pointer border-b border-border-subtle last:border-b-0"
                style={{ color: "var(--ph-text-primary)" }}
                onClick={() => copy(t.name, `Copied ${t.name}`)}
              >
                <span className="truncate">{t.name}</span>
                <SwatchCell
                  value={t.light}
                  mode="light"
                  tokenName={t.name}
                  onCopy={() => copy(t.light, `Copied ${t.name} light value`)}
                />
                <SwatchCell
                  value={t.dark}
                  mode="dark"
                  tokenName={t.name}
                  onCopy={() => copy(t.dark, `Copied ${t.name} dark value`)}
                />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
