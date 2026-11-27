import type { SystemProfile } from "./types";

export const pagibig: SystemProfile = {
  slug: "pagibig",
  name: "Pag-IBIG Fund",
  agency: "HDMF · Home Development Mutual Fund · RA 9679",
  tagline: "The long road to a home, drawn to be walked.",
  lede: "A proposed direction for the Home Development Mutual Fund — the savings-and-housing institution every OFW and first-time buyer eventually meets, in better light.",
  intro: {
    paragraphs: [
      "Pag-IBIG Fund — the Home Development Mutual Fund, chartered by RA 9679 — is where Filipino workers save mandatorily and borrow affordably to own a home. Members file for housing loans, provident savings, calamity relief, and MP2 dividends, often across decades of employment.",
      "Its product surfaces are dense: eligibility matrices, takeout computations, deficiency notices. What a member wants is one knowable number — what I owe, what I've paid, and what the house will feel like when it's mine. The interface should hold that answer steady.",
    ],
    primeUser: "An OFW on leave, or a BPO associate in their first apartment — checking their housing-loan readiness on a phone, between shifts.",
    friction: [
      "Eligibility is presented as a list of requirements; members must assemble the answer themselves.",
      "Loan computations expose raw amortization tables instead of the one number that matters: monthly due.",
      "Deficiency and notice letters are written to be legally airtight, not humanly clear.",
      "Every touchpoint feels like a penalty office, though the product is the Filipino dream of a first home.",
    ],
    brief: "Aspirational, precise, never sentimental. One number per screen. The road home, drawn with milestones — not the fine print of the map.",
  },
  palette: [
    { name: "Hearth", hex: "#FBF8F3", role: "Ground; the color of the living room you're working toward" },
    { name: "Roof blue", hex: "#173F5F", role: "Primary brand mass; header, buttons, selected states; AA on hearth" },
    { name: "Cornerstone gold", hex: "#D9A441", role: "The milestone accent — key handovers, payoffs, dividend credit" },
    { name: "Foundation gray", hex: "#6E6259", role: "Secondary text on hearth surfaces; warm, never blue-gray" },
    { name: "Housewarming green", hex: "#2F7D5A", role: "Amortization current, savings on track" },
    { name: "Notice brick", hex: "#A63B2B", role: "Deficiency and overdue — used sparingly, always with a fix attached" },
  ],
  typography:
    "Newsreader display for the human milestones ('Your loan is released.' in regular weight, never shouted). Inter for UI and forms; peso amounts in Geist Mono tabular. Long legal disclosures set in Inter at 325–400 with 1.6 line-height, never below 12px.",
  scale: {
    radius: "12px cards, 8px inputs, 999px pills. Slightly softer than a bank; never playful.",
    space: "4px base; loan summaries use 32px section breaks — the number must breathe.",
    elevation: "One soft 2px/8px shadow for modals only; milestone cards may carry a hairline gold top border instead of shadow.",
    motion: "240ms ease-out; progress bars animate logarithmically toward milestones, never backward.",
    iconography: "Slot-map stroke icons, 2px stroke; home, key, document, and shield-check carry the wayfinding; no cartoon houses.",
  },
  antiSlop: [
    "Never celebrate with confetti before the money moves — earned moments only, and earned rarely.",
    "Never show an amortization table before one sentence answers 'how much monthly?'",
    "Never write 'takeout' without also saying 'your new loan' in plain words.",
    "Never shame a delinquent member; notices name the fix and the deadline, not the failure.",
  ],
  agentPrompt:
    "You are designing a government interface for Pag-IBIG Fund (HDMF, RA 9679). Ground rules: (1) Hearth #FBF8F3 ground, roof blue #173F5F brand, cornerstone gold #D9A441 for milestones only — earned, never decorative. (2) Every loan screen leads with one number: monthly due, balance remaining, or next payoff milestone. (3) Notices are addressed to a person: what happened, what to do, by when — never a statutory citation alone. (4) Progress is drawn as a road with milestones; never animate backward. (5) Legal copy is set readable, never shrunk below 12px. (6) This is a proposed direction, not an official HDMF brand — never claim affiliation.",
  preview: {
    host: "pagibigfund.gov.ph",
    banner: {
      title: "Your MP2 dividends are in",
      body: "₱14,320.11 credited to your Pag-IBIG account for FY 2026.",
      action: "View dividend statement",
    },
    record: {
      label: "Housing loan · monthly due",
      value: "₱ 8,412.00 · months 214 / 240",
      status: "On track",
      statusTone: "ok",
    },
    field: {
      label: "Gross monthly income",
      placeholder: "₱ 0.00",
      help: "Net of tax, before deductions — never your password, never your PIN.",
    },
  },
  skin: {
    panelBg: "#FBF8F3",
    panelBorder: "#E8E2D6",
    headerBg: "#173F5F",
    headerText: "#F3E9CF",
    accent: "#D9A441",
    accentText: "#2B2410",
    pillOkBg: "#E6EFE7",
    pillOkText: "#2F7D5A",
    pillWarnBg: "#F6E4D5",
    pillWarnText: "#A63B2B",
    pillInfoBg: "#E5EBF2",
    pillInfoText: "#173F5F",
    mutedText: "#6E6259",
  },
  disclaimer: "A proposed design direction by Pilipinas Interface. Not an official brand of HDMF / Pag-IBIG Fund.",
};
