import type { ReactNode } from "react";

export type SystemStatus = "proposed" | "in-design" | "implemented";

export interface SystemScene {
  /** anchor id; appears in the right rail */
  id: string;
  /** moment-named, 1–3 words ("Pickup", "Status in a sentence") */
  label: string;
  language?: "en" | "fil" | "mixed";
  caption?: string;
  prompt?: string;
  content: ReactNode;
  footer?: {
    meta?: ReactNode;
    actions?: { label: string; emphasis?: "signature" | "default"; onClick?: () => void }[];
  };
  /** footnote naming the anti-slop item or foundation demonstrated */
  rule?: string;
}

export interface SystemEntryMeta {
  slug: string;
  name: string;
  descriptor: string;
  agency: { name: string; short: string; law?: string };
  status: SystemStatus;
  tagline?: string;
  disclaimer?: string;
  /** tokens delta vs base; value strings + rationale, per foundation */
  tokens: Record<string, { value: string; rationale: string }[]>;
  /** Recommended: split or migrate prose from existing dossiers */
  /** Anti-slop rules, one line each */
  antiSlop: string[];
  /** condensed system identity (≤120 words) */
  direction: string;
  agentBrief: string;
  scenes: SystemScene[];
}
