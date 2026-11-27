"use client";

import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { useIcons } from "@/lib/icon-context";
import { cn } from "@/lib/utils";

type Ratio = "landscape" | "portrait" | "wide" | "square";

const RATIO: Record<Ratio, string> = {
  landscape: "h-48 w-80",
  portrait: "h-72 w-56",
  wide: "h-40 w-120",
  square: "h-64 w-64",
};

function Scene({
  label,
  ratio,
  children,
}: {
  label: string;
  ratio: Ratio;
  children: ReactNode;
}) {
  return (
    <div aria-hidden className="flex w-fit shrink-0 flex-col gap-2">
      <div
        className={cn(
          "flex shrink-0 items-center justify-center rounded-2xl bg-surface-2 p-4",
          RATIO[ratio]
        )}
      >
        <div className="flex h-full w-full flex-col justify-center rounded-xl border border-border bg-card p-3 shadow-surface-2">
          {children}
        </div>
      </div>
      <p className="text-center font-mono text-micro text-muted-foreground">{label}</p>
    </div>
  );
}

function FieldRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-2 border-b border-border py-1 last:border-b-0">
      <span className="text-micro text-muted-foreground">{label}</span>
      <span className="truncate font-mono text-micro text-foreground">{value}</span>
    </div>
  );
}

/**
 * Home marquee: first-screen studies for Philippine public-service contexts.
 * Every datum is a demo placeholder. The strip is decorative; the real h1 and
 * links below it carry the page's meaning.
 */
export function HomeMarquee() {
  const icons = useIcons();
  const SearchIcon = icons.search;
  const ChevronIcon = icons["chevron-right"];
  const ExternalIcon = icons.external;
  const CheckIcon = icons.check;

  const scenes: { id: string; node: ReactNode }[] = [
    {
      id: "services",
      node: (
        <Scene label="Services directory" ratio="landscape">
          <div className="flex items-center justify-between">
            <span className="text-caption font-semibold text-foreground">Mga Serbisyo</span>
            <Badge size="compact" color="gray" variant="ghost">Concept</Badge>
          </div>
          <div className="mt-2 flex items-center gap-2 rounded-md border border-border bg-surface-2 px-2 py-1.5">
            <SearchIcon size={12} strokeWidth={2} aria-hidden />
            <span className="text-micro text-muted-foreground">Find a service</span>
          </div>
          <div className="mt-1">
            {["National ID", "Permit renewal", "Barangay clearance"].map((service) => (
              <div key={service} className="flex items-center justify-between gap-2 border-b border-border py-1.5 last:border-b-0">
                <span className="text-micro text-foreground">{service}</span>
                <ChevronIcon size={12} strokeWidth={2} aria-hidden />
              </div>
            ))}
          </div>
        </Scene>
      ),
    },
    {
      id: "id",
      node: (
        <Scene label="Digital ID" ratio="portrait">
          <p className="text-micro text-muted-foreground">Digital ID</p>
          <div className="mt-3 rounded-lg border border-border bg-surface-2 p-3">
            <p className="text-micro text-muted-foreground">Name as printed</p>
            <p className="mt-1 text-caption font-semibold text-foreground">DEMO · JUAN DELA CRUZ</p>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-active">
              <div className="h-full w-3/4 rounded-full bg-primary" />
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between gap-2">
            <span className="text-micro text-muted-foreground">Ready for pickup</span>
            <Badge size="compact" color="amber" variant="dot">Demo</Badge>
          </div>
          <p className="mt-1 font-mono text-micro text-muted-foreground">DEMO-REF-0001</p>
        </Scene>
      ),
    },
    {
      id: "ledger",
      node: (
        <Scene label="Benefits ledger" ratio="landscape">
          <div className="flex items-center justify-between">
            <span className="text-caption font-semibold text-foreground">Benefits ledger</span>
            <span className="font-mono text-micro text-muted-foreground">3 sample rows</span>
          </div>
          <div className="mt-2">
            {[
              { label: "Consultation", status: "Paid", color: "emerald" as const },
              { label: "Laboratory", status: "Review", color: "amber" as const },
              { label: "Medicine", status: "Paid", color: "emerald" as const },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between gap-2 border-b border-border py-1.5 last:border-b-0">
                <div className="flex flex-col">
                  <span className="text-micro text-foreground">{row.label}</span>
                  <span className="font-mono text-micro text-muted-foreground">DEMO-ROW</span>
                </div>
                <Badge size="compact" color={row.color} variant="ghost">{row.status}</Badge>
              </div>
            ))}
          </div>
        </Scene>
      ),
    },
    {
      id: "advisory",
      node: (
        <Scene label="Public advisory" ratio="wide">
          <div className="flex items-start gap-2">
            <Badge size="compact" color="amber" variant="solid">Advisory</Badge>
            <Badge size="compact" color="gray" variant="ghost">Demo notice</Badge>
          </div>
          <p className="mt-2 text-caption font-semibold text-foreground">
            Heavy rain expected this afternoon
          </p>
          <p className="mt-1 text-micro text-muted-foreground">
            Stays visible until dismissed. No automatic timer.
          </p>
        </Scene>
      ),
    },
    {
      id: "document",
      node: (
        <Scene label="Document record" ratio="portrait">
          <p className="text-micro text-muted-foreground">Memorandum circular</p>
          <p className="mt-1 font-mono text-caption text-foreground">DEMO-2026-001</p>
          <div className="mt-4 flex flex-col gap-2">
            {["w-full", "w-11/12", "w-4/5", "w-full", "w-2/3"].map((width, index) => (
              <span key={index} className={cn("h-1.5 rounded-full bg-active", width)} />
            ))}
          </div>
          <div className="mt-auto flex items-center gap-1 text-micro text-muted-foreground">
            <ExternalIcon size={12} strokeWidth={2} aria-hidden />
            View source
          </div>
        </Scene>
      ),
    },
    {
      id: "address",
      node: (
        <Scene label="Address cascade" ratio="square">
          <p className="text-caption font-semibold text-foreground">Address</p>
          <div className="mt-2">
            <FieldRow label="Rehiyon" value="NCR" />
            <FieldRow label="Lalawigan" value="DEMO-PROVINCE" />
            <FieldRow label="Lungsod / Bayan" value="DEMO-CITY" />
            <FieldRow label="Barangay" value="DEMO-BARANGAY" />
          </div>
          <p className="mt-3 flex items-center gap-1 text-micro text-muted-foreground">
            <CheckIcon size={12} strokeWidth={2} aria-hidden />
            PSA data supplied by the consumer
          </p>
        </Scene>
      ),
    },
    {
      id: "flow",
      node: (
        <Scene label="Application steps" ratio="wide">
          <p className="text-caption font-semibold text-foreground">Application steps</p>
          <div className="mt-3 grid grid-cols-5 gap-1.5">
            {["Eligibility", "Information", "Documents", "Review", "Confirmation"].map((step, index) => (
              <div key={step} className="flex flex-col items-center gap-1">
                <span
                  className={cn(
                    "flex size-6 items-center justify-center rounded-full font-mono text-micro",
                    index === 2
                      ? "bg-primary text-background"
                      : "bg-active text-muted-foreground"
                  )}
                >
                  {index + 1}
                </span>
                <span className={cn(
                  "text-center text-micro leading-3",
                  index === 2 ? "text-foreground" : "text-muted-foreground"
                )}>
                  {step}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-micro text-muted-foreground">All five steps stay visible.</p>
        </Scene>
      ),
    },
  ];

  return (
    <div className="pointer-events-auto relative w-full overflow-hidden py-6">
      <div className="marquee flex w-max items-center gap-5 px-5" style={{ animation: "marquee 90s linear infinite" }}>
        {[...scenes, ...scenes].map((scene, index) => (
          <div key={`${scene.id}-${index}`}>{scene.node}</div>
        ))}
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[var(--surface-1)] to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[var(--surface-1)] to-transparent" />
    </div>
  );
}
