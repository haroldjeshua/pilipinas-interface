import type { SystemProfile } from "./types";

export const opPh: SystemProfile = {
  slug: "op-ph",
  name: "OP PH",
  agency: "Office of the President of the Philippines",
  tagline: "Find the office, the announcement and the original paper behind it.",
  lede: "An independent study of the OP Proper site and Official Gazette entries, arranged as one reading path.",
  intro: {
    paragraphs: [
      "The Office supports the President through management, research, legislative, project and administrative functions. Its public site carries that formal mandate alongside holidays, procurement notices and links outward to separate sources for news and issuances.",
      "This exploration treats the office as an institution to be understood, a publisher of current communication, and a gateway to official documents. Those three jobs get distinct places instead of competing in one feed.",
    ],
    primeUser: "A resident or researcher trying to understand what the office does, then reach the original document behind a notice.",
    friction: [
      "The homepage first screen is a procurement carousel rather than an institutional orientation.",
      "The News group is mostly year-labelled holidays plus an external press-office link.",
      "Issuances leave the OP Proper site for Official Gazette, so document discovery is a cross-site jump.",
      "The mandate page reads as six lettered paragraphs with no visible source or date in the body.",
    ],
    brief: "Give the institution a quiet editorial front door, keep document provenance attached to each issuance, and make long-form institutional copy readable on a phone.",
  },
  palette: [
    { name: "Archive ground", hex: "#EDEDE7", role: "Register stage ground; warm gray, not a paper texture" },
    { name: "Paper", hex: "#FAFAF8", role: "Document sheet and article ground inside the archive stage" },
    { name: "Tile field", hex: "#E1E1D9", role: "Archive tile field behind the document sheet" },
    { name: "Ink", hex: "#151515", role: "Display type and body; near-black at every size" },
    { name: "Graphite", hex: "#6B6B6B", role: "Metadata, secondary lines and inactive filters" },
    { name: "Line", hex: "#E2E2DE", role: "Hairlines, dividers and filter outlines" },
    { name: "Oxide", hex: "#8C2F2F", role: "One restrained marker for issued states and active rules" },
  ],
  typography:
    "Redaction for display and document titles, with one italic line in each headline; Cormorant Garamond for long-form reading; Paper Mono for references, dates and metadata; Allo for controls.",
  scale: {
    radius: "999px only for filter pills; 2px on controls; 0 on scenes and dividers.",
    space: "4px base. 68ch reading measure. Wide gaps between numbered sections.",
    elevation: "None. Depth comes from scale, weight and hairlines, never shadows.",
    motion: "No decorative motion. Hover and focus only, from shared tokens.",
    iconography: "Slot-map stroke icons at 2px. Status is an icon plus a word, never a raw enum.",
  },
  antiSlop: [
    "Never use the presidential seal, wordmark or campaign mark as ours; this is an independent study.",
    "Never present illustrative copy as official text, or invent a document number, date or issuing office.",
    "Never lead the front door with procurement notices or a rotating banner.",
    "Never invent a paper texture or use stock imagery as decoration; contrast comes from type and rules.",
    "Never turn an official document into a dashboard card; keep its provenance visible.",
  ],
  agentPrompt:
    "You are designing an independent OP PH study for Pilipinas Interface. (1) Archive ground #EDEDE7, paper #FAFAF8, tile field #E1E1D9, ink #151515, graphite #6B6B6B, line #E2E2DE, one oxide #8C2F2F marker. No paper texture, no flag palette. (2) Redaction for display and document titles with one italic line, Cormorant Garamond for long-form reading, Paper Mono for references, Allo for controls. (3) Separate institution, current communication and official issuances at the front door. (4) Keep document type, number, signed date, issuing office, PDF and source together; label summaries as summaries. (5) No official seal, no invented documents, no implied endorsement.",
  preview: {
    host: "op-proper.gov.ph",
    banner: {
      title: "Mandate and functions",
      body: "Six core functions, in plain order, with the source kept visible.",
      action: "Read the mandate",
    },
    record: {
      label: "Memorandum circular",
      value: "No. 141, s. 2026",
      status: "Signed 23 Nov 2026",
      statusTone: "info",
    },
    field: {
      label: "Search issuances",
      placeholder: "Number, title or year",
      help: "Prototype field. No live search is connected.",
    },
  },
  skin: {
    panelBg: "#FAFAF8",
    panelBorder: "#E2E2DE",
    headerBg: "#151515",
    headerText: "#FAFAF8",
    accent: "#8C2F2F",
    accentText: "#FFFFFF",
    pillOkBg: "#E8EEE8",
    pillOkText: "#315D3B",
    pillWarnBg: "#F2E6E4",
    pillWarnText: "#8C2F2F",
    pillInfoBg: "#EAEAE6",
    pillInfoText: "#3B3B3B",
    mutedText: "#6B6B6B",
  },
  disclaimer:
    "Independent design exploration by Pilipinas Interface. Not commissioned by, affiliated with, endorsed by, or an official redesign of the Office of the President.",
};
