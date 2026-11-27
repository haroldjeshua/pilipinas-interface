import type { SystemProfile } from "./types";

export const philsys: SystemProfile = {
  slug: "philsys",
  name: "PhilSys",
  agency: "PSA · Philippine Statistics Authority",
  tagline: "The national ID, treated as an artifact, not a database row.",
  lede: "A proposed direction for the Philippine Identification System — the card every Filipino will carry, presented with the ceremony it deserves and none of the bureaucratic dread.",
  intro: {
    paragraphs: [
      "PhilSys is the national identification system mandated by Republic Act 11055 and administered by the Philippine Statistics Authority. Registration, ePhilID issuance, verification for government transactions, and updates to demographic data all flow through it. It is the most-touched identity surface in the country because it gates everything else.",
      "The interface problem is not cosmetic. Verification screens today read like database administration: field dumps, shouted labels, statuses that mean nothing to a first-time registrant. When the card is the brand, the screens around it should make the card feel rare, official, and safely theirs.",
    ],
    primeUser: "A first-time registrant at a Step 2 capture site — often rural, often assisted by a field staff member, often transacting in Filipino.",
    friction: [
      "Forms ask for data the PSA already holds, with no explanation of why it is re-asked.",
      "Status strings surface raw database states (ENROLLED_PENDING_OCR) instead of human sentences.",
      "Pickup and verification receipts are illegible on 5-inch screens and hostile to low vision.",
      "All-caps body copy makes long Tagalog sentences significantly harder to scan.",
    ],
    brief: "Make the card material the brand. One question per screen. Human-status language everywhere a status appears. Receipts that survive being photographed at a tricycle terminal.",
  },
  palette: [
    { name: "Card stock", hex: "#DCE6F2", role: "The ePhilID face; surfaces, panels, receipts" },
    { name: "Card body", hex: "#F7F6F2", role: "Ground; deliberately warm, never pure white" },
    { name: "Seal ink", hex: "#1B3A5F", role: "Primary text and brand mass; passes AA at 12px" },
    { name: "Bayad gold", hex: "#C6A13B", role: "The one celebratory accent; focus rings, seals, keylines" },
    { name: "Verified green", hex: "#2F7D5A", role: "Identity confirmed; earns its green" },
    { name: "Red alert", hex: "#B3392E", role: "Fraudulent or expired states only; never decorative" },
  ],
  typography:
    "Display in Newsreader (the engraved-card moment: cardholder names, 'Mabuhay'). Body and UI in Inter at 400/500/600 — Filipino carries 6–8 characters per word, so measure never exceeds 68ch. The PSN and any captured reference render in Geist Mono, tabular, always with spaces, never truncated.",
  scale: {
    radius: "10px panels, 14px cards, 999px for status pills. Nothing sharper than a government stamp, nothing softer than a billiard ball.",
    space: "4px base; generous 24px block rhythm on forms; receipts keep 16px so nothing collides at arm's length.",
    elevation: "Flat by default. Elevation exists only to separate a dialog from its dimmed backdrop; paper never floats.",
    motion: "220ms ease-out for panel reveals; no springs on status changes — identity states must feel certain, not playful.",
    iconography: "Slot-map stroke icons, 2px stroke, 24px grid; seal and card glyphs are the two exceptions, drawn as filled marks.",
  },
  antiSlop: [
    "Never ALL-CAPS a full sentence in body copy — reserve caps for labels and the word PHILSYS itself.",
    "Never watermark the card as background decoration; the card is evidence, not wallpaper.",
    "Never render a status raw (ENROLLED_PENDING_OCR); translate to a sentence a lolo can act on.",
    "Never invent urgency ('LAST CHANCE', countdowns) — identity is not a sale.",
  ],
  agentPrompt:
    "You are designing a government interface for PhilSys (Philippine national ID, PSA, RA 11055). Ground rules: (1) The card is the artifact — treat it with ceremony; one primary action per screen. (2) Status copy is a full human sentence in Filipino or English, never a database enum. (3) Card stock #DCE6F2 ground, seal ink #1B3A5F text, bayad gold #C6A13B as the only accent; verified green only for confirmed states. (4) Body measure ≤ 68ch; PSN in tabular mono, grouped in fours. (5) Touch targets ≥ 48px; receipts must remain legible at 320px width. (6) This is a proposed direction, not an official PSA brand — never claim affiliation.",
  preview: {
    host: "philsysid.gov.ph",
    banner: {
      title: "Your ePhilID is ready for pickup",
      body: "Robinsons Place Manila, 3F ID capture site — bring one valid ID and this reference.",
      action: "Get directions",
    },
    record: {
      label: "Juan Miguel Santos · PSN",
      value: "4821 0093 7716 2210",
      status: "Verified",
      statusTone: "ok",
    },
    field: {
      label: "Given name",
      placeholder: "JUAN MIGUEL",
      help: "Exactly as printed on your PSA birth certificate — accents and all.",
    },
  },
  skin: {
    panelBg: "#F7F6F2",
    panelBorder: "#E3E0D8",
    headerBg: "#1B3A5F",
    headerText: "#DCE6F2",
    accent: "#C6A13B",
    accentText: "#1B3A5F",
    pillOkBg: "#E4EFE8",
    pillOkText: "#2F7D5A",
    pillWarnBg: "#F6EBD3",
    pillWarnText: "#8A6A10",
    pillInfoBg: "#E3EAF4",
    pillInfoText: "#1B3A5F",
    mutedText: "#6B6A63",
  },
  disclaimer: "A proposed design direction by Pilipinas Interface. Not an official brand of the Philippine Statistics Authority.",
};
