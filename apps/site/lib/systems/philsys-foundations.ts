export type FoundationKey =
  | "color"
  | "typography"
  | "space"
  | "radius"
  | "elevation"
  | "motion"
  | "iconography";

export interface FoundationRow {
  name: string;
  value: string;
  rationale: string;
}

export interface FoundationAccent {
  label: string;
  swatches: { name: string; hex: string; role: string }[];
  body: string[];
}

export interface FoundationPage {
  title: string;
  lead: string;
  rows: FoundationRow[];
  prose: string[];
}

export const PHILSYS_FOUNDATIONS: Record<FoundationKey, FoundationPage> = {
  color: {
    title: "Color",
    lead: "PhilSys colors come from the card: a warm page, deep seal ink and one gold keyline. These are proposed values, not official card colors.",
    rows: [
      { name: "Card stock", value: "#DCE6F2", rationale: "Surface of the ePhilID face; used for panels and receipts." },
      { name: "Card body", value: "#F7F6F2", rationale: "Warm ground; reads hospitable on every display." },
      { name: "Seal ink", value: "#1B3A5F", rationale: "Primary text and mass; AA at 12px on card stock." },
      { name: "Bayad gold", value: "#C6A13B", rationale: "One celebratory accent; keylines and focus rings." },
      { name: "Verified green", value: "#2F7D5A", rationale: "Identity confirmed; the only time green earns its keep." },
      { name: "Red alert", value: "#B3392E", rationale: "Fraudulent or expired states only; never decorative urgency." },
    ],
    prose: [
      "Bayad gold is the only accent. It marks issuance, confirmation and retrieval, nothing else.",
      "Seal ink carries the weight. Card stock gives the page air. Never fill a button with bayad gold.",
    ],
  },
  typography: {
    title: "Typography",
    lead: "Type does the identity work here. Some readers have never used this form before.",
    rows: [
      { name: "Display", value: "Newsreader, 400/500", rationale: "The card is engraved; the display string is ceremonial." },
      { name: "Body", value: "Inter, 400/500/600", rationale: "Filipino runs 6–8 characters per word; never exceed 68ch." },
      { name: "Mono", value: "Geist Mono, tabular, grouped in fours", rationale: "PSN and references render in mono. No truncation, ever." },
      { name: "Measure", value: "≤ 68 characters", rationale: "Filipino words average longer than English; measure is the budget." },
    ],
    prose: [
      "Use all caps for labels and PHILSYS itself. Keep sentences in normal case.",
      "Serif display is rare. Inter carries the rest of the product.",
    ],
  },
  space: {
    title: "Space",
    lead: "Density should build trust, not save space. Empty space tells the reader the screen is not rushing them.",
    rows: [
      { name: "Base unit", value: "4px", rationale: "All spacing is a multiple of 4." },
      { name: "Form blocks", value: "24px", rationale: "Breathing room between decision points; this is not a dense ledger." },
      { name: "Receipts", value: "16px inner", rationale: "Arm-length reading; nothing collides at arm's length." },
    ],
    prose: [
      "Collect the answers. Ask one question per screen.",
      "Compact layouts feel bureaucratic, even with kind type.",
    ],
  },
  radius: {
    title: "Radius",
    lead: "Panels are restrained. Only status pills use a full radius.",
    rows: [
      { name: "Panels", value: "10px", rationale: "Card panels and form sections share one radius." },
      { name: "Cards", value: "14px", rationale: "Surfaces that hold the card material use more." },
      { name: "Status pills", value: "999px", rationale: "Pills are the only full radius; everything else is controlled." },
    ],
    prose: ["Panels share one curve. Radius defines the container role, not decoration."],
  },
  elevation: {
    title: "Elevation",
    lead: "Depth separates a dialog from its context. The rest of the page stays flat.",
    rows: [
      { name: "Default", value: "flat, no shadow", rationale: "Our world is a printed form, not an app layer." },
      { name: "Overlay", value: "2px offset, 0.06 opacity", rationale: "Backdrop only; closes the world behind the decision." },
    ],
    prose: ["Do not use depth to signal urgency. A drop shadow should not ask for attention."],
  },
  motion: {
    title: "Motion",
    lead: "Motion confirms a change. It does not perform.",
    rows: [
      { name: "Panel reveal", value: "220ms ease-out", rationale: "Reveals are quick and steady; the eye catches the first frame." },
      { name: "Status change", value: "0ms", rationale: "Identity states are commitments; never let them animate their uncertainty." },
      { name: "Focus ring", value: "Bayad gold, 220ms ease-out", rationale: "Only on focus; never on hover." },
    ],
    prose: ["Status changes do not spring. A settled state should look settled."],
  },
  iconography: {
    title: "Iconography",
    lead: "Use slot-map stroke icons at 2px on a 24px grid. Seal and card glyphs are the two filled exceptions.",
    rows: [
      { name: "Grid", value: "24px grid", rationale: "Hit targets stay practical; 1.5px stroke reads at small sizes." },
      { name: "Seal / card glyphs", value: "filled marks", rationale: "Two exceptions, used with extreme rarity." },
    ],
    prose: ["Use one icon family per system. Do not mix stroke and fill in one scene."],
  },
};

export const PHILSYS_FOUNDATION_KEYS = Object.keys(PHILSYS_FOUNDATIONS) as FoundationKey[];
