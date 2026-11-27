import type { SystemProfile } from "./types";

export const philhealth: SystemProfile = {
  slug: "philhealth",
  name: "PhilHealth",
  agency: "PhilHealth · RA 11223 (Universal Health Care Act)",
  tagline: "Clinical calm for the contribution-and-claim ledger.",
  lede: "A proposed direction for the Philippine Health Insurance Corporation — money in, benefits out, legible at every step.",
  intro: {
    paragraphs: [
      "PhilHealth administers the national health insurance program under RA 11223. Members — direct contributors, indirect contributors, and their dependents — pay premiums, update records, and file or track claims, almost always at the point of billing, when they are sick and least patient with software.",
      "The interface today is a ledger dressed as a website: contribution tables, eligibility jargon, and claim statuses that read like accounting codes. The system's job is emotional as much as financial — a member at an admissions desk needs the screen to reassure before it informs.",
    ],
    primeUser: "A member at a hospital admissions desk — or their family member on a phone, checking claim status from the hallway.",
    friction: [
      "Contribution tables dump months of rows with peso figures but no plain answer to 'am I covered?'",
      "Claim status uses accounting codes; nobody rinsing a sick relative's bill understands 'RFI-03'.",
      "Dependent verification fails silently; one mismatch and coverage simply 'doesn't show'.",
      "The site reads sterile — hospital-warehouse gray — when the subject is health, not inventory.",
    ],
    brief: "Calm clinical surfaces with warm ink. Coverage status answered in one sentence. Money flows shown as one understandable line: premium in, benefit out.",
  },
  palette: [
    { name: "Ward white", hex: "#F7FAFA", role: "Ground; reads sterile only if paired with pure white — this one holds a hint of teal" },
    { name: "Scrub teal", hex: "#0E5A72", role: "Primary brand mass; buttons, headers, selected rows; AA at 12px on ward white" },
    { name: "Recovery teal", hex: "#57A99A", role: "Softer secondary; progress, selected states, gentle fills" },
    { name: "Chart green", hex: "#2F7D5A", role: "Claim approved / coverage active" },
    { name: "Observation amber", hex: "#B3541E", role: "Pending verification, lapsed contributions — act, don't panic" },
    { name: "Ward ink", hex: "#12262B", role: "Body text; softer than black, kinder at 3am claim checks" },
  ],
  typography:
    "UI in Inter at 400/500/600; numbers — contributions, premiums, balances — in Geist Mono tabular so columns align and peso figures are comparable at a glance. Newsreader italic appears once per page, for the reassuring line ('You are covered.'), never for legal text.",
  scale: {
    radius: "8px everywhere; 999px only for coverage pills. Clinical calm tolerates no playful geometry.",
    space: "4px base; tables carry 12px row padding by default — dense but breathable; claim summaries get 24px.",
    elevation: "None. Depth comes from hairline borders (#E2EAEA) and a single 4px bottom border on focused rows.",
    motion: "180ms linear on progress; claim steps advance with a 240ms ease-out — measured, not celebratory.",
    iconography: "Slot-map stroke icons, 2px stroke; cross, shield-check, and document glyphs only in the color of the section they belong to.",
  },
  antiSlop: [
    "Never imply coverage the member doesn't have — 'likely covered' is fine; fake certainty is not.",
    "Never show a peso figure without saying what kind it is: premium, balance, or benefit ceiling.",
    "Never use red for debt-flavored language; a lapsed contribution is a fixable state, amber not scarlet.",
    "Never bury the one-line answer ('You are covered until Dec 2026') under three tabs.",
  ],
  agentPrompt:
    "You are designing a government interface for PhilHealth (RA 11223, Universal Health Care). Ground rules: (1) Ward white #F7FAFA ground, scrub teal #0E5A72 brand, recovery teal #57A99A secondary — never sterile hospital gray. (2) Every screen answers one question first: 'Am I covered?' Answer in one sentence before any table. (3) Peso figures are labeled — premium / balance / benefit ceiling — and set in tabular mono. (4) Status: amber for verifiable pending, green only for confirmed, never red for money owed. (5) Calm 180–240ms motion; no celebration animation for claim filings. (6) This is a proposed direction, not an official PhilHealth brand — never claim affiliation.",
  preview: {
    host: "philhealth.gov.ph",
    banner: {
      title: "2 dependents need verification",
      body: "Upload their PSA birth certificates to keep their coverage active.",
      action: "Verify dependents",
    },
    record: {
      label: "Regular contribution · Nov 2026",
      value: "₱ 400.00 / month",
      status: "Up to date",
      statusTone: "ok",
    },
    field: {
      label: "PhilHealth ID number (PIN)",
      placeholder: "12 3456 7890 01",
      help: "The 12-digit number on your membership card or MDR — not your TIN, not your SSS number.",
    },
  },
  skin: {
    panelBg: "#F7FAFA",
    panelBorder: "#DFE9E9",
    headerBg: "#0E5A72",
    headerText: "#D8EEF2",
    accent: "#57A99A",
    accentText: "#072B36",
    pillOkBg: "#E1EEE9",
    pillOkText: "#2F7D5A",
    pillWarnBg: "#F6E9DB",
    pillWarnText: "#B3541E",
    pillInfoBg: "#E2EEF3",
    pillInfoText: "#0E5A72",
    mutedText: "#5A6E72",
  },
  disclaimer: "A proposed design direction by Pilipinas Interface. Not an official brand of PhilHealth.",
};
