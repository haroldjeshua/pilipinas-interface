import type { TocItem } from "@/components/on-this-page";

/**
 * Right-rail contents for System entry pages. These are per page, not per
 * System: the left nav names pages, the right rail names sections on the
 * current page. Keeping them distinct is what removes the duplicated rails.
 */

export const PHILSYS_ENTRY_TOC: TocItem[] = [
  { id: "pickup", text: "Pickup", level: 2 },
  { id: "status", text: "Status in a sentence", level: 2 },
  { id: "psn", text: "Your number", level: 2 },
  { id: "give-name", text: "Given name", level: 2 },
  { id: "why-asked", text: "Why are we asking?", level: 2 },
  { id: "receipt", text: "Receipt at the terminal", level: 2 },
  { id: "direction", text: "Direction", level: 2 },
];

export const PHILHEALTH_ENTRY_TOC: TocItem[] = [
  { id: "coverage", text: "Coverage", level: 2 },
  { id: "premiums", text: "Premiums", level: 2 },
  { id: "claim", text: "Claim", level: 2 },
  { id: "verify", text: "Verify", level: 2 },
  { id: "at-desk", text: "At the desk", level: 2 },
];

export const OOTP_PH_ENTRY_TOC: TocItem[] = [
  { id: "direction", text: "Direction", level: 2 },
  { id: "scenes", text: "Scenes", level: 2 },
  { id: "front-door", text: "Front door", level: 3 },
  { id: "announcements", text: "Announcements", level: 3 },
  { id: "article", text: "Editorial article", level: 3 },
  { id: "document", text: "Official document", level: 3 },
  { id: "institution", text: "Institution", level: 3 },
  { id: "anti-slop", text: "Anti-slop", level: 2 },
  { id: "agent-brief", text: "Agent brief", level: 2 },
];

export const LTO_ENTRY_TOC: TocItem[] = [
  { id: "service-home", text: "Start here", level: 2 },
  { id: "renewal-overview", text: "Renewal overview", level: 2 },
  { id: "checklist", text: "Preparation checklist", level: 2 },
  { id: "renewal-prototype", text: "Proposed flow", level: 2 },
  { id: "completion", text: "Next step", level: 2 },
  { id: "direction", text: "Direction", level: 2 },
];

export const ENTRY_TOC: Record<string, TocItem[]> = {
  philsys: PHILSYS_ENTRY_TOC,
  philhealth: PHILHEALTH_ENTRY_TOC,
  "ootp-ph": OOTP_PH_ENTRY_TOC,
  lto: LTO_ENTRY_TOC,
};

export const FOUNDATION_TOC: TocItem[] = [
  { id: "specimen", text: "Specimen", level: 2 },
  { id: "usage", text: "Where it shows up", level: 2 },
  { id: "tokens", text: "Tokens", level: 2 },
  { id: "notes", text: "Notes", level: 2 },
];

export const OOTP_PH_STUDY_TOC: TocItem[] = [
  { id: "overview", text: "Overview", level: 2 },
  { id: "field-study", text: "Field study", level: 2 },
  { id: "opportunities", text: "Opportunities", level: 2 },
  { id: "product-definition", text: "Product definition", level: 2 },
  { id: "art-direction", text: "Art direction", level: 2 },
  { id: "scenes", text: "Scenes", level: 2 },
  { id: "component-gaps", text: "Component gaps", level: 2 },
  { id: "critique", text: "Critique", level: 2 },
  { id: "assumptions", text: "Assumptions", level: 2 },
];
