import type { ReactNode } from "react";

/** A single color entry in a system palette. */
export interface PaletteEntry {
  name: string;
  hex: string;
  role: string;
}

/** Copy slots for the three shared preview archetypes (banner, record, field). */
export interface PreviewCopy {
  /** Fake host shown in the panel chrome, e.g. "philsysid.gov.ph". Always a .gov.ph domain. */
  host: string;
  banner: { title: string; body: string; action: string };
  record: { label: string; value: string; status: string; statusTone: "ok" | "warn" | "info" };
  field: { label: string; placeholder: string; help: string };
}

/** Skin tokens for the preview panels; applied as inline styles so each system reads as itself. */
export interface PreviewSkin {
  panelBg: string;
  panelBorder: string;
  headerBg: string;
  headerText: string;
  accent: string;
  accentText: string;
  pillOkBg: string;
  pillOkText: string;
  pillWarnBg: string;
  pillWarnText: string;
  pillInfoBg: string;
  pillInfoText: string;
  mutedText: string;
}

/** How complete a system dossier is. Reference entries have scenes and
 *  foundation deltas; in-progress entries have one of them; planned entries
 *  only have the shared template. */
export type SystemStatus = "reference" | "in-progress" | "planned";

export interface SystemProfile {
  slug: string;
  /** Display name, e.g. "PhilSys". */
  name: string;
  /** Agency + instrument line, e.g. "PSA · RA 11055". */
  agency: string;
  /** One-line card blurb for the gallery. */
  tagline: string;
  /** Lede under the dossier title. */
  lede: string;
  intro: {
    paragraphs: string[];
    primeUser: string;
    /** What is broken today. Concrete, respectful, unattributed. */
    friction: string[];
    /** What the redesign must achieve. */
    brief: string;
  };
  palette: PaletteEntry[];
  /** Type direction in words; all faces come from the site's loaded variable fonts. */
  typography: string;
  scale: {
    radius: string;
    space: string;
    elevation: string;
    motion: string;
    iconography: string;
  };
  /** Anti-slop: what this system must never do. */
  antiSlop: string[];
  /** Ready-to-paste brief for coding agents building for this sector. */
  agentPrompt: string;
  preview: PreviewCopy;
  skin: PreviewSkin;
  /** Shown in the dossier footer; keeps us honest that these are proposals. */
  disclaimer: string;
}

export type { ReactNode };
