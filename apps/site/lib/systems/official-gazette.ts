import type { SystemProfile } from "./types";

/** Proposed system study. No route, no published research or implementation:
 *  kept as a profile entry so the gallery carries verified context and the
 *  idea is available for a future fresh build. See systems-architecture.md. */
export const officialGazette: SystemProfile = {
  slug: "official-gazette",
  name: "Official Gazette",
  agency: "Official Gazette of the Republic of the Philippines · Commonwealth Act No. 638",
  tagline: "The official journal of the Republic, edited at the Office of the President.",
  lede: "A proposed system study for the public record of laws, executive issuances and proclamations.",
  intro: {
    paragraphs: [
      "The Official Gazette is the official journal of the Republic of the Philippines, edited at the Office of the President under Commonwealth Act No. 638 and published in print by the National Printing Office.",
      "Its online edition carries Republic Acts, executive orders, proclamations, administrative orders, memorandum circulars and memorandum orders with a consistent provenance vocabulary.",
    ],
    primeUser: "A resident, researcher or compliance officer tracing an issuance back to its signed original.",
    friction: [],
    brief: "Not yet scoped. No field research, system study or implementation has been published.",
  },
  palette: [],
  typography: "Not yet defined.",
  scale: {
    radius: "Not yet defined.",
    space: "Not yet defined.",
    elevation: "Not yet defined.",
    motion: "Not yet defined.",
    iconography: "Not yet defined.",
  },
  antiSlop: [
    "Do not present this proposal as an official Gazette brand or imply endorsement.",
    "Do not publish research findings or document examples until a field study exists.",
  ],
  agentPrompt: "Proposed system study only. No route, no validated visual direction, no implementation.",
  preview: {
    host: "officialgazette.gov.ph",
    banner: { title: "", body: "", action: "" },
    record: { label: "", value: "", status: "", statusTone: "info" },
    field: { label: "", placeholder: "", help: "" },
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
    "Independent proposal by Pilipinas Interface. Not commissioned by, affiliated with, endorsed by, or an official redesign of the Official Gazette.",
};
