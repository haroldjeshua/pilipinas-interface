import type { SystemProfile } from "./types";

export const lto: SystemProfile = {
  slug: "lto",
  name: "LTO",
  agency: "LTO · Land Transportation Office · RA 4136",
  tagline: "Know what to prepare before renewal day.",
  lede: "A proposed vehicle-renewal guide that makes requirements, decisions and next steps easier to follow.",
  intro: {
    paragraphs: [
      "The Land Transportation Office administers motor vehicle registration and driver licensing under the Department of Transportation. This exploration focuses on one bounded task: preparing for a private vehicle registration renewal.",
      "The official renewal guidance describes both LTMS portal and in-person paths. This concept helps a motorist understand applicable requirements before choosing an official channel; it does not replace or submit to LTMS.",
    ],
    primeUser: "A private vehicle owner with a previous LTMS renewal transaction, preparing for the next renewal.",
    friction: [
      "The renewal checklist includes general requirements and conditional requirements for specific vehicle categories.",
      "The published portal steps span vehicle selection, requirement validation, payment, submission and receipt; people need to understand where preparation ends and the official transaction begins.",
      "The charter's 15-minute processing figure starts after complete requirements are submitted; it should not be presented as a guaranteed end-to-end duration.",
    ],
    brief: "Use a road-marking index and a calm preparation checklist. Separate required, conditional and unknown details; direct people to official LTO channels for current fees and eligibility.",
  },
  palette: [
    { name: "Asphalt", hex: "#141A1F", role: "Ground for header bands and primary text; the road itself" },
    { name: "Plate white", hex: "#FBFBF8", role: "Ground; every surface a driver might read at arm's length" },
    { name: "Signal amber", hex: "#F2B705", role: "Proposed marker for the current step; not an official LTO color" },
    { name: "Fade ink", hex: "#3E4650", role: "Secondary text on plate white" },
  ],
  typography:
    "Use the shared type ladder for instructions and body copy. Reserve mono for step numbers and references; keep requirements in ordinary sentence case.",
  scale: {
    radius: "Use existing component radius contracts; keep document-like panels square-edged where the scene calls for it.",
    space: "Follow the shared spacing scale and keep checklist rows comfortably touchable.",
    elevation: "Flat surfaces and hairline borders; no decorative shadow stack.",
    motion: "Short confirmation motion only. No animated countdown or urgency effect.",
    iconography: "Use the shared icon family and pair status marks with words.",
  },
  antiSlop: [
    "Never make a prototype step look like an official LTMS transaction.",
    "Never state a fee, surcharge, deadline, or eligibility rule without a current official source.",
    "Keep general and conditional requirements separate.",
    "Never imply that the charter's processing target is a guaranteed end-to-end duration.",
  ],
  agentPrompt:
    "Design an independent LTO vehicle-renewal preparation concept. Separate sourced requirements from proposed interface behavior. State the scope: private vehicle with a prior LTMS renewal. Do not invent fees, deadlines, eligibility or integration. Link to official LTO guidance and label all simulated steps. This is not an official LTO product or redesign.",
  preview: {
    host: "lto.gov.ph",
    banner: {
      title: "Registration due July 31",
      body: "Check the official schedule and current requirements before you begin.",
      action: "Review checklist",
    },
    record: {
      label: "Private vehicle · Renewal preparation",
      value: "Requirements vary by vehicle category",
      status: "Preparation guide",
      statusTone: "info",
    },
    field: {
      label: "Renewal history",
      placeholder: "Previous LTMS renewal",
      help: "This guide is scoped to vehicles with a previous LTMS renewal transaction.",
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
