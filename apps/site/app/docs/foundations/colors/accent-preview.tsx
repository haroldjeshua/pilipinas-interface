"use client";

import { useState, type CSSProperties } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const ACCENTS = [
  { value: "neutral", label: "Neutral", fill: "#6B97FF", ink: "#141310" },
  { value: "kahel", label: "Kahel", fill: "#ff5800", ink: "#141310" },
  { value: "cobalt", label: "Cobalt", fill: "var(--ph-cobalt-500)", ink: "#FFFFFF" },
  { value: "crimson", label: "Crimson", fill: "var(--ph-crimson-500)", ink: "#FFFFFF" },
  { value: "sun", label: "Sun", fill: "var(--ph-sun-500)", ink: "#141310" },
] as const;

type AccentValue = (typeof ACCENTS)[number]["value"];

/**
 * Live accent scope: the preview declares the --fluid-accent pair inline, the
 * same contract a data-accent scope or sector theme declares. Brand buttons,
 * the accent dot and the focus ring all follow it.
 */
export function AccentPreview() {
  const [accent, setAccent] = useState<AccentValue>("cobalt");
  const current = ACCENTS.find((item) => item.value === accent) ?? ACCENTS[0];
  return (
    <div className="not-typeset">
      <SegmentedControl
        label="Preview accent"
        options={ACCENTS.map((item) => ({ value: item.value, label: item.label }))}
        value={accent}
        onChange={(value) => setAccent(value as AccentValue)}
      />
      <div
        className="mt-4 rounded-xl border border-border bg-card p-4"
        style={
          {
            "--fluid-accent": current.fill,
            "--fluid-accent-ink": current.ink,
          } as CSSProperties
        }
      >
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="brand" size="compact">
            Brand action
          </Button>
          <Button variant="primary" size="compact">
            Primary
          </Button>
          <Badge color="accent" variant="dot">
            Tracking
          </Badge>
        </div>
        <p className="mt-3 font-mono text-[10px] text-muted-foreground">
          --fluid-accent · --fluid-accent-ink · --focus-ring
        </p>
      </div>
    </div>
  );
}
