import type { SystemProfile } from "./types";

export const sss: SystemProfile = {
  slug: "sss",
  name: "SSS",
  agency: "Social Security System · RA 11199",
  tagline: "The contribution ledger every worker already knows by heart.",
  lede: "A proposed direction for the Social Security System. Contributions, loans and claims kept in one legible line, from first job to retirement.",
  intro: {
    paragraphs: [
      "The Social Security System is the pension fund most Filipino workers meet first: monthly contributions deducted from salary, calamity and salary loans against those contributions, and sickness, maternity, disability and retirement claims years later. Members check it on phones, often shared ones, usually to answer one question. 'How many months have I actually paid?'",
      "The interface work is translation, not decoration: contribution tables that read as a savings story, loan balances that say what is owed and when, and claim steps that survive a member who opens the app at a hospital desk or a jeepney terminal.",
    ],
    primeUser: "An employed or self-employed member checking posted contributions and a loan balance on a mid-range Android phone.",
    friction: [
      "Contribution tables list months and amounts but never answer 'am I covered this month?' in words.",
      "Loan balances appear without due dates or the next amortization amount in plain language.",
      "Claim requirements are listed as document names; members learn the missing one only at the branch.",
      "Employer-posted vs self-paid contributions blur together, so gaps surface as surprises at claim time.",
    ],
    brief: "Ledger-first surfaces with the coverage answer in one sentence. Every peso figure labeled by kind, contribution, loan balance, benefit, with due dates beside balances.",
  },
  palette: [
    { name: "Ledger white", hex: "#F8FAFC", role: "Ground; cool paper-white that keeps dense tables readable outdoors" },
    { name: "SSS blue", hex: "#1D4E9E", role: "Primary brand mass; headers, primary actions, selected rows" },
    { name: "Pension gold", hex: "#C4900A", role: "Sparing accent for balances and milestones. Never body text" },
    { name: "Posted green", hex: "#2F7D5A", role: "Contribution posted / claim approved status" },
    { name: "Gap amber", hex: "#B3541E", role: "Missing month or pending posting. A fixable gap, not an error" },
    { name: "Ledger ink", hex: "#14213A", role: "Body text and figures; tabular numbers for amount columns" },
  ],
  typography:
    "UI in Inter at 400/500/600; contribution and loan figures in Geist Mono tabular so peso columns align across months. One serif italic line is reserved for the coverage answer ('You have 124 posted contributions.'), never for rules text.",
  scale: {
    radius: "8px cards and controls; 999px only for status pills. A pension ledger should not bounce.",
    space: "4px base; ledger rows 12px vertical padding; claim summaries 24px breathing room.",
    elevation: "Hairline borders (#DCE4EF) and row striping at surface-1; elevation only for dialogs over the dimmed ledger.",
    motion: "160ms ease-out on row selection; claim steps advance 240ms. No animated counters on money.",
    iconography: "Slot-map stroke icons, 2px stroke; shield, payslip and stamp glyphs tinted by section, never clip-art coins.",
  },
  antiSlop: [
    "Never show a balance without its due date and the kind of figure it is (contribution, loan, benefit).",
    "Never mark a month 'posted' before the member can verify it. Pending is amber, posted is green, missing is named.",
    "Never use red for a contribution gap; gaps are fixable and the copy should say how.",
    "Never gamify retirement savings with streaks, confetti or progress trophies.",
  ],
  agentPrompt:
    "You are designing a proposed interface direction for SSS member services (RA 11199). Ground rules: (1) Ledger white #F8FAFC ground, SSS blue #1D4E9E primary, pension gold #C4900A sparingly. Proposed direction, not the official SSS brand. (2) Every screen answers one question first: 'What is my coverage / balance?' in one sentence. (3) Peso figures are labeled by kind and set in tabular mono; balances always carry due dates. (4) Status in words: posted (green), pending (amber), gap (named, with the fix). (5) Calm 160–240ms motion; no gamification. (6) Never claim affiliation with SSS.",
  preview: {
    host: "sss.gov.ph",
    banner: {
      title: "2 contribution gaps to review",
      body: "March and April 2026 show no posted contributions. Check if your employer posted them late.",
      action: "Review gaps",
    },
    record: {
      label: "Regular contribution · Nov 2026",
      value: "₱ 1,050.00",
      status: "Posted",
      statusTone: "ok",
    },
    field: {
      label: "SSS number",
      placeholder: "12-3456789-0",
      help: "The 10-digit number on your UMID or E-3 card. Not your PhilHealth PIN or TIN.",
    },
  },
  skin: {
    panelBg: "#F8FAFC",
    panelBorder: "#DCE4EF",
    headerBg: "#1D4E9E",
    headerText: "#DBE8FA",
    accent: "#2F6BC2",
    accentText: "#FFFFFF",
    pillOkBg: "#E1EEE9",
    pillOkText: "#2F7D5A",
    pillWarnBg: "#F6E9DB",
    pillWarnText: "#B3541E",
    pillInfoBg: "#E3ECF9",
    pillInfoText: "#1D4E9E",
    mutedText: "#5A6E8C",
  },
  disclaimer: "A proposed design direction by Pilipinas Interface. Not an official brand of the Social Security System.",
};
