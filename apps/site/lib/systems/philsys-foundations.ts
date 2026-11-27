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
    lead: "PhilSys tokens are drawn from the card itself: a warm page, a deep seal ink, and one gold keyline. All values are proposed; none are sublimated from the official card.",
    rows: [
      { name: "Card stock", value: "#DCE6F2", rationale: "Surface of the ePhilID face; used for panels and receipts." },
      { name: "Card body", value: "#F7F6F2", rationale: "Warm ground; reads hospitable on every display." },
      { name: "Seal ink", value: "#1B3A5F", rationale: "Primary text and mass; AA at 12px on card stock." },
      { name: "Bayad gold", value: "#C6A13B", rationale: "One celebratory accent; keylines and focus rings." },
      { name: "Verified green", value: "#2F7D5A", rationale: "Identity confirmed; the only time green earns its keep." },
      { name: "Red alert", value: "#B3392E", rationale: "Fraudulent or expired states only; never decorative urgency." },
    ],
    prose: [
      "A single accent is intentional. Bayad gold marks sacred moments: issuance, confirmation, retrieval.",
      "Seal ink carries the weight; card stock provides the air. Never fill a button with bayad gold.",
    ],
  },
  typography: {
    title: "Typography",
    lead: "Type is the identity language of these screens. Every string here is read by someone who has never used a form before.",
    rows: [
      { name: "Display", value: "Newsreader, 400/500", rationale: "The card is engraved; the display string is ceremonial." },
      { name: "Body", value: "Inter, 400/500/600", rationale: "Filipino runs 6–8 characters per word; never exceed 68ch." },
      { name: "Mono", value: "Geist Mono, tabular, grouped in fours", rationale: "PSN and references render in mono. No truncation, ever." },
      { name: "Measure", value: "≤ 68 characters", rationale: "Filipino words average longer than English; measure is the budget." },
    ],
    prose: [
      "ALL-CAPS is reserved for labels and PHILSYS itself. Sentences never shout.",
      "Serif display moments are rare on purpose; Inter carries the product calm everywhere else.",
    ],
  },
  space: {
    title: "Space",
    lead: "Density serves trust, not compactness. Empty space says the screen is not in a hurry to make you nervous.",
    rows: [
      { name: "Base unit", value: "4px", rationale: "All spacing is a multiple of 4." },
      { name: "Form blocks", value: "24px", rationale: "Breathing room between decision points; this is not a dense ledger." },
      { name: "Receipts", value: "16px inner", rationale: "Arm-length reading; nothing collides at arm's length." },
    ],
    prose: [
      "Collected, not stacked. One question per screen.",
      "Compact layouts read as bureaucratic, even when the type is kind.",
    ],
  },
  radius: {
    title: "Radius",
    lead: "Nothing sharper than a government stamp; nothing softer than a billiard ball.",
    rows: [
      { name: "Panels", value: "10px", rationale: "Card panels and form sections share one radius." },
      { name: "Cards", value: "14px", rationale: "Surfaces that hold the card material use more." },
      { name: "Status pills", value: "999px", rationale: "Pills are the only full radius; everything else is controlled." },
    ],
    prose: ["Uniform curves across panels. Radius is never a decoration; it is a container discipline."],
  },
  elevation: {
    title: "Elevation",
    lead: "Depth is used only to separate a modal from its context. Paper does not float; a dialog is the exception, and it is a rare exception.",
    rows: [
      { name: "Default", value: "flat, no shadow", rationale: "Our world is a printed form, not an app layer." },
      { name: "Overlay", value: "2px offset, 0.06 opacity", rationale: "Backdrop only; closes the world behind the decision." },
    ],
    prose: ["Never use elevation to signal urgency. Identity does not beg for attention with drop shadows."],
  },
  motion: {
    title: "Motion",
    lead: "Identity does not animate for delight. Motion confirms; it does not dazzle.",
    rows: [
      { name: "Panel reveal", value: "220ms ease-out", rationale: "Reveals are quick and steady; the eye catches the first frame." },
      { name: "Status change", value: "0ms", rationale: "Identity states are commitments; never let them animate their uncertainty." },
      { name: "Focus ring", value: "Bayad gold, 220ms ease-out", rationale: "Only on focus; never on hover." },
    ],
    prose: ["No springs on status changes. Certainty reads as stability."],
  },
  iconography: {
    title: "Iconography",
    lead: "Slot-map stroke icons throughout, 2px stroke, 24px grid. Seal and card glyphs are the two exceptions.",
    rows: [
      { name: "Grid", value: "24px grid", rationale: "Hit targets stay practical; 1.5px stroke reads at small sizes." },
      { name: "Seal / card glyphs", value: "filled marks", rationale: "Two exceptions, used with extreme rarity." },
    ],
    prose: ["One icon family per system. Never mix stroke and fill per scene."],
  },
};

export const PHILSYS_FOUNDATION_KEYS = Object.keys(PHILSYS_FOUNDATIONS) as FoundationKey[];
