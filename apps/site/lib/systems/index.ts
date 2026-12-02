import type { SystemProfile, SystemStatus } from "./types";
import { philsys } from "./philsys";
import { philhealth } from "./philhealth";
import { ootpPh } from "./ootp-ph";
import { pagibig } from "./pagibig";
import { lto } from "./lto";
import { dfa } from "./dfa";
import { dswd } from "./dswd";

export { PILIPINAS_GOV } from "./pilipinas-gov";

/** Reading order across systems — also the dossier footer's prev/next sequence. */
export const SYSTEM_ORDER: SystemProfile[] = [philsys, philhealth, ootpPh, pagibig, lto, dfa, dswd];

export const SYSTEMS: Record<string, SystemProfile> = Object.fromEntries(
  SYSTEM_ORDER.map((p) => [p.slug, p])
);

/** Completeness by evidence, not by ambition. PhilSys has scenes and delta
 *  pages. PhilHealth and OotP PH have scenes only. The remaining four have
 *  the shared template dossier and no scene set yet. */
export const SYSTEM_STATUS: Record<string, SystemStatus> = {
  philsys: "reference",
  philhealth: "in-progress",
  "ootp-ph": "in-progress",
  pagibig: "planned",
  lto: "planned",
  dfa: "planned",
  dswd: "planned",
};

export function getSystem(slug: string): SystemProfile | undefined {
  return SYSTEMS[slug];
}

export type { SystemProfile } from "./types";
