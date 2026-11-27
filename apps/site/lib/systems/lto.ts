import type { SystemProfile } from "./types";

export const lto: SystemProfile = {
  slug: "lto",
  name: "LTO",
  agency: "LTO · Land Transportation Office · RA 4136",
  tagline: "Glanceable at one meter, honest at the window.",
  lede: "A proposed direction for the Land Transportation Office — the government's most daily, most motorized, most impatient surface.",
  intro: {
    paragraphs: [
      "The Land Transportation Office, under the Land Transportation and Traffic Code (RA 4136), registers vehicles, licenses drivers, and collects fines. Millions of Filipinos meet it every year: renewal lines, license captures, the receipt that must survive a glove box.",
      "LTO is also where government color semantics fail worst — stop-red sprayed on everything urgent, nothing urgent, or only somewhat urgent. A driver at a roadside checkpoint needs the opposite: unambiguous, colorblind-safe, one-meter-readable truth.",
    ],
    primeUser: "A tricycle or van driver at a 15-minute renewal window — glancing, tapping, done, back on the road.",
    friction: [
      "Fine schedules are tables of codes; the amount due is a puzzle, not a number.",
      "Renewal workflows bury the deadline; surcharge letters arrive as the first notice.",
      "Status reds and greens are indistinguishable for the ~8% of men with red-green deficiency.",
      "Receipts print faintly, crease in wallets, fade in sun — and they are the only proof of compliance.",
    ],
    brief: "Asphalt, plate white, signal amber. The receipt is the artifact — render it like one. Colorblind-safe by construction; urgency reserved for what actually is.",
  },
  palette: [
    { name: "Asphalt", hex: "#141A1F", role: "Ground for header bands and primary text; the road itself" },
    { name: "Plate white", hex: "#FBFBF8", role: "Ground; every surface a driver might read at arm's length" },
    { name: "Signal amber", hex: "#F2B705", role: "Due dates, windows closing — the LTO sanctioned attention color" },
    { name: "Reserved red", hex: "#B3271E", role: "Only genuine violation states. Never for marketing, never for decoration" },
    { name: "Go green", hex: "#2F7D5A", role: "Compliant, valid, released — always paired with a check glyph, never color alone" },
    { name: "Fade ink", hex: "#3E4650", role: "Secondary text on plate white; soft enough for glare, dark enough for sun" },
  ],
  typography:
    "UI in Inter with tabular figures — every money and date column is Mono. Plate numbers and reference codes in Geist Mono, wide letter-spacing, always uppercase. Display moments in Inter 750 weight, condensed where the platform allows; nothing italic in a driver-facing flow.",
  scale: {
    radius: "6px inputs, 10px panels, 999px pills. Receipts keep squared 4px corners — paper honesty.",
    space: "4px base; road-relevant tap targets 52px minimum; receipts at 12px rows so they print on a thermal roll.",
    elevation: "Flat surfaces with 1px #E4E4DE borders. The only raised element is the QR stub on receipts.",
    motion: "150ms snap on state changes; no parallax, no bounce — motion exists to confirm, never to delight.",
    iconography: "Slot-map stroke icons, 2px stroke at 28px for dashboard glyphs; every status pairs icon + word + shape — never color alone.",
  },
  antiSlop: [
    "Never signal compliance with color alone — pair a glyph and a word with every status pill.",
    "Never use reserved red for anything short of a violation, overdue, or invalid state.",
    "Never let a receipt render below 10pt equivalent — it must survive a crumpled glove box.",
    "Never animate a countdown to a fine deadline; state the date, state the amount, state the fix.",
  ],
  agentPrompt:
    "You are designing a government interface for the LTO (RA 4136). Ground rules: (1) Asphalt #141A1F and plate white #FBFBF8 carry the surface; signal amber #F2B705 is for impending deadlines; reserved red #B3271E is only for violations — nowhere else. (2) Every status = color + glyph + word; the palette is colorblind-safe by construction. (3) The receipt is the artifact — mono figures, 10pt minimum, prints on 80mm thermal stock. (4) Tap targets ≥ 52px; letter-spaced mono for plate and reference numbers. (5) No motion beyond 150ms confirm-flash. (6) This is a proposed direction, not an official LTO brand — never claim affiliation.",
  preview: {
    host: "lto.gov.ph",
    banner: {
      title: "Registration due July 31",
      body: "Renew early — renewals after the deadline carry a ₱500 surcharge.",
      action: "Renew online",
    },
    record: {
      label: "Plate NBA 2041 · Vehicle renewal",
      value: "₱ 390.00 · due 2026-07-31",
      status: "Due soon",
      statusTone: "warn",
    },
    field: {
      label: "Plate number",
      placeholder: "NBA 2041",
      help: "Three letters, space, four digits — as issued on your CR. Wrong format won't save.",
    },
  },
  skin: {
    panelBg: "#FBFBF8",
    panelBorder: "#E3E3DC",
    headerBg: "#141A1F",
    headerText: "#F2B705",
    accent: "#F2B705",
    accentText: "#141A1F",
    pillOkBg: "#E3EFE7",
    pillOkText: "#2F7D5A",
    pillWarnBg: "#F7ECC8",
    pillWarnText: "#8A6400",
    pillInfoBg: "#E8EAED",
    pillInfoText: "#141A1F",
    mutedText: "#5A616B",
  },
  disclaimer: "A proposed design direction by Pilipinas Interface. Not an official brand of the Land Transportation Office.",
};
