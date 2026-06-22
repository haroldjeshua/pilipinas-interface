"use client";

import { useCallback, useState } from "react";
import { toast } from "sonner";

type TokenRow = {
  token: string;
  light: string;
  dark: string;
};

type CulturalTheme = {
  name: string;
  tagline: string;
  description: string;
  status: string;
  palette: string[];
  tokens: TokenRow[];
};

const themes: CulturalTheme[] = [
  {
    name: "Amihan",
    tagline: "Northeast monsoon",
    description: "Cool, crisp, high contrast.",
    status: "draft",
    palette: [
      "oklch(0.90 0.02 240)",
      "oklch(0.75 0.05 245)",
      "oklch(0.55 0.08 250)",
      "oklch(0.35 0.06 255)",
      "oklch(0.20 0.04 260)",
    ],
    tokens: [
      { token: "--ph-brand-default", light: "oklch(0.35 0.06 255)", dark: "oklch(0.62 0.06 255)" },
      { token: "--ph-surface-base", light: "oklch(0.90 0.02 240)", dark: "oklch(0.20 0.04 260)" },
      { token: "--ph-surface-muted", light: "oklch(0.75 0.05 245)", dark: "oklch(0.35 0.06 255)" },
      { token: "--ph-text-primary", light: "oklch(0.20 0.04 260)", dark: "oklch(0.90 0.02 240)" },
      { token: "--ph-text-secondary", light: "oklch(0.55 0.08 250)", dark: "oklch(0.75 0.05 245)" },
      { token: "--ph-border-default", light: "oklch(0.55 0.08 250)", dark: "oklch(0.35 0.06 255)" },
    ],
  },
  {
    name: "Habagat",
    tagline: "Southwest monsoon",
    description: "Warm, humid, deep tones.",
    status: "draft",
    palette: [
      "oklch(0.92 0.02 60)",
      "oklch(0.78 0.04 55)",
      "oklch(0.58 0.06 50)",
      "oklch(0.40 0.05 220)",
      "oklch(0.22 0.04 230)",
    ],
    tokens: [
      { token: "--ph-brand-default", light: "oklch(0.40 0.05 220)", dark: "oklch(0.65 0.05 220)" },
      { token: "--ph-surface-base", light: "oklch(0.92 0.02 60)", dark: "oklch(0.22 0.04 230)" },
      { token: "--ph-surface-muted", light: "oklch(0.78 0.04 55)", dark: "oklch(0.40 0.05 220)" },
      { token: "--ph-text-primary", light: "oklch(0.22 0.04 230)", dark: "oklch(0.92 0.02 60)" },
      { token: "--ph-text-secondary", light: "oklch(0.58 0.06 50)", dark: "oklch(0.78 0.04 55)" },
      { token: "--ph-border-default", light: "oklch(0.58 0.06 50)", dark: "oklch(0.40 0.05 220)" },
    ],
  },
  {
    name: "Dagat",
    tagline: "Sea",
    description: "Deep blues, teals, coastal light.",
    status: "draft",
    palette: [
      "oklch(0.92 0.03 200)",
      "oklch(0.78 0.06 210)",
      "oklch(0.55 0.10 220)",
      "oklch(0.38 0.08 225)",
      "oklch(0.20 0.06 230)",
    ],
    tokens: [
      { token: "--ph-brand-default", light: "oklch(0.38 0.08 225)", dark: "oklch(0.65 0.08 210)" },
      { token: "--ph-surface-base", light: "oklch(0.92 0.03 200)", dark: "oklch(0.20 0.06 230)" },
      { token: "--ph-surface-muted", light: "oklch(0.78 0.06 210)", dark: "oklch(0.38 0.08 225)" },
      { token: "--ph-text-primary", light: "oklch(0.20 0.06 230)", dark: "oklch(0.92 0.03 200)" },
      { token: "--ph-text-secondary", light: "oklch(0.55 0.10 220)", dark: "oklch(0.78 0.06 210)" },
      { token: "--ph-border-default", light: "oklch(0.55 0.10 220)", dark: "oklch(0.38 0.08 225)" },
    ],
  },
  {
    name: "Sampaguita",
    tagline: "National flower",
    description: "White, cream, soft green accents.",
    status: "draft",
    palette: [
      "oklch(0.99 0.01 95)",
      "oklch(0.95 0.02 90)",
      "oklch(0.88 0.03 85)",
      "oklch(0.92 0.02 140)",
      "oklch(0.82 0.04 145)",
    ],
    tokens: [
      { token: "--ph-brand-default", light: "oklch(0.82 0.04 145)", dark: "oklch(0.35 0.04 145)" },
      { token: "--ph-surface-base", light: "oklch(0.99 0.01 95)", dark: "oklch(0.20 0.03 85)" },
      { token: "--ph-surface-muted", light: "oklch(0.95 0.02 90)", dark: "oklch(0.50 0.03 85)" },
      { token: "--ph-text-primary", light: "oklch(0.20 0.03 85)", dark: "oklch(0.99 0.01 95)" },
      { token: "--ph-text-secondary", light: "oklch(0.60 0.03 85)", dark: "oklch(0.88 0.03 85)" },
      { token: "--ph-border-default", light: "oklch(0.88 0.03 85)", dark: "oklch(0.50 0.03 85)" },
    ],
  },
  {
    name: "Narra",
    tagline: "National tree",
    description: "Rich hardwood browns, warm gold.",
    status: "draft",
    palette: [
      "oklch(0.85 0.06 65)",
      "oklch(0.68 0.08 60)",
      "oklch(0.50 0.10 55)",
      "oklch(0.35 0.08 50)",
      "oklch(0.78 0.10 75)",
    ],
    tokens: [
      { token: "--ph-brand-default", light: "oklch(0.50 0.10 55)", dark: "oklch(0.65 0.10 55)" },
      { token: "--ph-surface-base", light: "oklch(0.85 0.06 65)", dark: "oklch(0.25 0.06 50)" },
      { token: "--ph-surface-muted", light: "oklch(0.68 0.08 60)", dark: "oklch(0.50 0.10 55)" },
      { token: "--ph-text-primary", light: "oklch(0.25 0.06 50)", dark: "oklch(0.85 0.06 65)" },
      { token: "--ph-text-secondary", light: "oklch(0.55 0.10 55)", dark: "oklch(0.68 0.08 60)" },
      { token: "--ph-border-default", light: "oklch(0.50 0.10 55)", dark: "oklch(0.35 0.08 50)" },
    ],
  },
  {
    name: "Palay",
    tagline: "Rice",
    description: "Harvest golds, warm earth, green stalks.",
    status: "draft",
    palette: [
      "oklch(0.90 0.06 85)",
      "oklch(0.80 0.08 80)",
      "oklch(0.65 0.10 75)",
      "oklch(0.88 0.04 140)",
      "oklch(0.72 0.06 145)",
    ],
    tokens: [
      { token: "--ph-brand-default", light: "oklch(0.65 0.10 75)", dark: "oklch(0.75 0.10 75)" },
      { token: "--ph-surface-base", light: "oklch(0.90 0.06 85)", dark: "oklch(0.25 0.06 145)" },
      { token: "--ph-surface-muted", light: "oklch(0.80 0.08 80)", dark: "oklch(0.50 0.10 55)" },
      { token: "--ph-text-primary", light: "oklch(0.25 0.06 145)", dark: "oklch(0.90 0.06 85)" },
      { token: "--ph-text-secondary", light: "oklch(0.55 0.10 75)", dark: "oklch(0.80 0.08 80)" },
      { token: "--ph-border-default", light: "oklch(0.65 0.10 75)", dark: "oklch(0.45 0.08 75)" },
    ],
  },
  {
    name: "Mayon",
    tagline: "Perfect cone volcano",
    description: "Symmetrical, dramatic, gray-greens and ash.",
    status: "draft",
    palette: [
      "oklch(0.88 0.02 160)",
      "oklch(0.72 0.03 155)",
      "oklch(0.55 0.04 150)",
      "oklch(0.40 0.03 145)",
      "oklch(0.25 0.02 140)",
    ],
    tokens: [
      { token: "--ph-brand-default", light: "oklch(0.55 0.04 150)", dark: "oklch(0.60 0.04 150)" },
      { token: "--ph-surface-base", light: "oklch(0.88 0.02 160)", dark: "oklch(0.25 0.02 140)" },
      { token: "--ph-surface-muted", light: "oklch(0.72 0.03 155)", dark: "oklch(0.40 0.03 145)" },
      { token: "--ph-text-primary", light: "oklch(0.25 0.02 140)", dark: "oklch(0.88 0.02 160)" },
      { token: "--ph-text-secondary", light: "oklch(0.55 0.04 150)", dark: "oklch(0.72 0.03 155)" },
      { token: "--ph-border-default", light: "oklch(0.55 0.04 150)", dark: "oklch(0.40 0.03 145)" },
    ],
  },
  {
    name: "Kawayan",
    tagline: "Bamboo",
    description: "Structural greens, pale yellow, earthy brown.",
    status: "draft",
    palette: [
      "oklch(0.92 0.04 120)",
      "oklch(0.82 0.06 115)",
      "oklch(0.65 0.08 110)",
      "oklch(0.90 0.05 85)",
      "oklch(0.55 0.06 70)",
    ],
    tokens: [
      { token: "--ph-brand-default", light: "oklch(0.65 0.08 110)", dark: "oklch(0.70 0.08 110)" },
      { token: "--ph-surface-base", light: "oklch(0.92 0.04 120)", dark: "oklch(0.25 0.04 70)" },
      { token: "--ph-surface-muted", light: "oklch(0.82 0.06 115)", dark: "oklch(0.50 0.06 70)" },
      { token: "--ph-text-primary", light: "oklch(0.25 0.04 70)", dark: "oklch(0.92 0.04 120)" },
      { token: "--ph-text-secondary", light: "oklch(0.55 0.06 70)", dark: "oklch(0.82 0.06 115)" },
      { token: "--ph-border-default", light: "oklch(0.65 0.08 110)", dark: "oklch(0.50 0.06 70)" },
    ],
  },
  {
    name: "Sierra",
    tagline: "Mountain range",
    description: "Misty blues, forest greens, high contrast.",
    status: "draft",
    palette: [
      "oklch(0.88 0.03 230)",
      "oklch(0.72 0.05 235)",
      "oklch(0.85 0.04 160)",
      "oklch(0.60 0.06 155)",
      "oklch(0.30 0.04 240)",
    ],
    tokens: [
      { token: "--ph-brand-default", light: "oklch(0.60 0.06 155)", dark: "oklch(0.70 0.06 155)" },
      { token: "--ph-surface-base", light: "oklch(0.88 0.03 230)", dark: "oklch(0.30 0.04 240)" },
      { token: "--ph-surface-muted", light: "oklch(0.72 0.05 235)", dark: "oklch(0.50 0.05 235)" },
      { token: "--ph-text-primary", light: "oklch(0.30 0.04 240)", dark: "oklch(0.88 0.03 230)" },
      { token: "--ph-text-secondary", light: "oklch(0.55 0.05 235)", dark: "oklch(0.72 0.05 235)" },
      { token: "--ph-border-default", light: "oklch(0.60 0.06 155)", dark: "oklch(0.45 0.05 235)" },
    ],
  },
  {
    name: "Taal",
    tagline: "Crater lake",
    description: "Volcanic grays, deep teal water, steam whites.",
    status: "draft",
    palette: [
      "oklch(0.95 0.01 90)",
      "oklch(0.82 0.02 85)",
      "oklch(0.60 0.03 80)",
      "oklch(0.50 0.08 210)",
      "oklch(0.35 0.06 215)",
    ],
    tokens: [
      { token: "--ph-brand-default", light: "oklch(0.50 0.08 210)", dark: "oklch(0.65 0.08 215)" },
      { token: "--ph-surface-base", light: "oklch(0.95 0.01 90)", dark: "oklch(0.25 0.02 85)" },
      { token: "--ph-surface-muted", light: "oklch(0.82 0.02 85)", dark: "oklch(0.45 0.03 85)" },
      { token: "--ph-text-primary", light: "oklch(0.25 0.02 85)", dark: "oklch(0.95 0.01 90)" },
      { token: "--ph-text-secondary", light: "oklch(0.55 0.03 85)", dark: "oklch(0.82 0.02 85)" },
      { token: "--ph-border-default", light: "oklch(0.60 0.03 80)", dark: "oklch(0.45 0.03 85)" },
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

export default function CulturalThemePalette() {
  const [copiedTheme, setCopiedTheme] = useState<string | null>(null);

  const copy = useCallback((text: string, msg: string) => {
    copyToClipboard(text);
    toast(msg, { duration: 2000 });
  }, []);

  const copyThemeName = useCallback((name: string) => {
    const attr = `data-ph-theme="${name.toLowerCase()}"`;
    copyToClipboard(attr);
    setCopiedTheme(name);
    toast(`Copied ${name}`, { duration: 2000 });
    setTimeout(() => setCopiedTheme(null), 1500);
  }, []);

  return (
    <div className="space-y-6">
      {themes.map((t) => (
        <div key={t.name} className="rounded-lg border border-border-subtle overflow-hidden">
          <div className="px-4 py-3 bg-surface-base">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <h3 className="text-sm font-semibold text-text-primary m-0">{t.name}</h3>
                  <span className="text-xs text-text-tertiary font-mono truncate">{t.tagline}</span>
                </div>
                <p className="text-xs text-text-secondary mt-0.5 mb-0">{t.description}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  className="inline-flex items-center justify-center size-7 rounded-md text-text-tertiary hover:text-text-primary hover:bg-fd-accent/50 transition-colors"
                  onClick={() => copyThemeName(t.name)}
                  aria-label={`Copy ${t.name}`}
                  title={`Copy theme name: data-ph-theme="${t.name.toLowerCase()}"`}
                >
                  {copiedTheme === t.name ? (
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
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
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
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                  )}
                </button>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-wider bg-surface-muted text-text-tertiary">
                  {t.status}
                </span>
              </div>
            </div>
          </div>

          <div className="flex overflow-hidden border-t border-border-subtle">
            {t.palette.map((color, i) => (
              <div
                key={i}
                className="flex-1 h-10 md:h-12"
                style={{ backgroundColor: color }}
                title={`${color}`}
              />
            ))}
          </div>

          <div className="border-t border-border-subtle">
            <div className="grid grid-cols-[1fr_1fr_1fr] items-center gap-3 px-4 py-2 text-[10px] font-mono uppercase tracking-widest border-b border-border-subtle bg-surface-muted text-text-tertiary">
              <span>Token</span>
              <span>Light</span>
              <span>Dark</span>
            </div>
            {t.tokens.map((row) => (
              <div
                key={row.token}
                className="grid grid-cols-[1fr_1fr_1fr] items-center gap-3 px-4 py-2.5 text-xs font-mono transition-colors hover:bg-fd-accent/50 cursor-pointer border-b border-border-subtle last:border-b-0"
                style={{ color: "var(--ph-text-primary)" }}
                onClick={() => copy(row.token, `Copied ${row.token}`)}
              >
                <span className="truncate">{row.token}</span>
                <SwatchCell
                  value={row.light}
                  mode="light"
                  tokenName={row.token}
                  onCopy={() => copy(row.light, `Copied ${row.token} light value`)}
                />
                <SwatchCell
                  value={row.dark}
                  mode="dark"
                  tokenName={row.token}
                  onCopy={() => copy(row.dark, `Copied ${row.token} dark value`)}
                />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
