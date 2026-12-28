"use client";

import { useState } from "react";
import { CopyButton } from "@/components/copy-button";
import { installPayload } from "@/lib/page-context";
import { SystemTheme } from "@/components/systems/system-theme";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useIcons } from "@/lib/icon-context";
import { cn } from "@/lib/utils";

const INSTALL = "npx shadcn@latest add @pilipinas/button";

const STEPS = [
  {
    index: "01",
    title: "Foundation",
    body: "Tokens for color, type and spacing. Switch the preview appearance and the card follows.",
  },
  {
    index: "02",
    title: "Components",
    body: "Copyable source with supported variants. Press the button to see its loading state.",
  },
  {
    index: "03",
    title: "Patterns",
    body: "Recurring Philippine contexts, like the address cascade, filled with your product's own data.",
  },
  {
    index: "04",
    title: "Systems",
    body: "One sector expression dresses the same components. A proposal for one doorway, not an agency brand.",
  },
] as const;

function MiniField({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-2 border-b border-border pb-1 last:border-b-0">
      <span className="text-[10px] leading-4 text-muted-foreground">{label}</span>
      <span className="truncate font-mono text-[10px] text-foreground">{value}</span>
    </div>
  );
}

export function HowItWorks() {
  const [appearance, setAppearance] = useState<"light" | "dark">("light");
  const [loading, setLoading] = useState(false);
  const icons = useIcons();
  const CheckIcon = icons.check;

  return (
    <section className="not-typeset mb-14 mt-10 w-full min-w-0" aria-labelledby="how-it-works">
      <div className="mb-6 grid min-w-0 gap-6 sm:grid-cols-2 sm:gap-8">
        {/* Foundation */}
        <div className="flex min-w-0 flex-col">
          <div className="flex min-h-52 flex-1 items-center justify-center rounded-2xl border border-border bg-surface-2 p-4 sm:p-6">
            <div
              className={cn(
                "w-full max-w-sm rounded-xl border border-border bg-card p-3 shadow-surface-2",
                appearance === "dark" ? "dark" : "light"
              )}
              style={{ colorScheme: appearance }}
            >
              <p className="text-[10px] font-semibold text-foreground">Surface and ink</p>
              <div className="mt-2 grid grid-cols-4 gap-1.5">
                {[
                  { label: "surface", className: "bg-surface-1" },
                  { label: "ink", className: "bg-foreground" },
                  { label: "accent", style: { background: "var(--fluid-accent)" } as const },
                  { label: "line", className: "bg-border" },
                ].map((swatch) => (
                  <div key={swatch.label} className="flex flex-col items-center gap-1">
                    <span
                      className={cn("h-6 w-full rounded border border-border", swatch.className)}
                      style={swatch.style}
                    />
                    <span className="font-mono text-[8px] text-muted-foreground">{swatch.label}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center gap-1.5">
                {(["light", "dark"] as const).map((value) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={appearance === value}
                    onClick={() => setAppearance(value)}
                    className={cn(
                      "rounded-md border px-2.5 py-1 text-[11px] capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--focus-ring)]",
                      appearance === value
                        ? "border-foreground bg-foreground text-background"
                        : "border-border text-muted-foreground hover:bg-hover"
                    )}
                  >
                    {value}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <p className="mt-4 font-mono text-[10px] text-muted-foreground">01</p>
          <p className="mt-1.5 text-[14px] font-semibold text-foreground">{STEPS[0].title}</p>
          <p className="mt-2 text-[12px] leading-5 text-muted-foreground">{STEPS[0].body}</p>
        </div>

        {/* Components */}
        <div className="flex min-w-0 flex-col">
          <div className="flex min-h-52 flex-1 items-center justify-center rounded-2xl border border-border bg-surface-2 p-4 sm:p-6">
            <div className="w-full max-w-sm rounded-xl border border-border bg-card p-3 shadow-surface-2">
              <p className="text-[10px] font-semibold text-foreground">Your component</p>
              <div className="mt-3 flex justify-center">
                <Button
                  size="compact"
                  loading={loading}
                  onClick={() => setLoading((value) => !value)}
                >
                  Submit application
                </Button>
              </div>
              <div className="mt-3 flex items-center gap-2 rounded-md border border-border bg-surface-2 px-2 py-1.5">
                <code className="min-w-0 flex-1 whitespace-normal break-all font-mono text-[10px] leading-4 text-muted-foreground">
                  {INSTALL}
                </code>
                <CopyButton value={installPayload(INSTALL)} label="Copy install instructions" />
              </div>
            </div>
          </div>
          <p className="mt-4 font-mono text-[10px] text-muted-foreground">02</p>
          <p className="mt-1.5 text-[14px] font-semibold text-foreground">{STEPS[1].title}</p>
          <p className="mt-2 text-[12px] leading-5 text-muted-foreground">{STEPS[1].body}</p>
        </div>

        {/* Patterns */}
        <div className="flex min-w-0 flex-col">
          <div className="flex min-h-52 flex-1 items-center justify-center rounded-2xl border border-border bg-surface-2 p-4 sm:p-6">
            <div className="w-full max-w-sm rounded-xl border border-border bg-card p-3 shadow-surface-2">
              <p className="text-[10px] font-semibold text-foreground">Address cascade</p>
              <div className="mt-2">
                <MiniField label="Rehiyon" value="NCR" />
                <MiniField label="Lalawigan" value="— (none in NCR)" />
                <MiniField label="Lungsod / Bayan" value="DEMO-CITY" />
                <MiniField label="Barangay" value="DEMO-BARANGAY" />
              </div>
              <p className="mt-2 flex items-center gap-1 text-[9px] text-muted-foreground">
                <CheckIcon size={11} strokeWidth={2} aria-hidden />
                Your PSA data fills the lower levels.
              </p>
            </div>
          </div>
          <p className="mt-4 font-mono text-[10px] text-muted-foreground">03</p>
          <p className="mt-1.5 text-[14px] font-semibold text-foreground">{STEPS[2].title}</p>
          <p className="mt-2 text-[12px] leading-5 text-muted-foreground">{STEPS[2].body}</p>
        </div>

        {/* Systems */}
        <div className="flex min-w-0 flex-col">
          <div className="flex min-h-52 flex-1 items-center justify-center rounded-2xl border border-border bg-surface-2 p-4 sm:p-6">
            <SystemTheme slug="pilipinas-gov">
              <div className="w-full max-w-sm rounded-xl border border-border bg-card p-3 shadow-surface-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[10px] font-semibold text-foreground">Ready for pickup</p>
                  <Badge size="compact" color="amber" variant="dot">Proposed</Badge>
                </div>
                <p className="mt-2 font-mono text-[9px] text-muted-foreground">DEMO-REF-0001</p>
                <p className="mt-1 text-[9px] leading-4 text-muted-foreground">
                  Bring one valid ID and this reference.
                </p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-active">
                  <div className="h-full w-2/3 rounded-full" style={{ background: "var(--system-accent)" }} />
                </div>
              </div>
            </SystemTheme>
          </div>
          <p className="mt-4 font-mono text-[10px] text-muted-foreground">04</p>
          <p className="mt-1.5 text-[14px] font-semibold text-foreground">{STEPS[3].title}</p>
          <p className="mt-2 text-[12px] leading-5 text-muted-foreground">{STEPS[3].body}</p>
        </div>
      </div>
    </section>
  );
}
