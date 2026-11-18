import type { SystemProfile } from "./types";
import { philsys } from "./philsys";
import { philhealth } from "./philhealth";
import { pagibig } from "./pagibig";
import { lto } from "./lto";
import { dfa } from "./dfa";
import { dswd } from "./dswd";

export { PILIPINAS_GOV } from "./pilipinas-gov";

/** Reading order across systems — also the dossier footer's prev/next sequence. */
export const SYSTEM_ORDER: SystemProfile[] = [philsys, philhealth, pagibig, lto, dfa, dswd];

export const SYSTEMS: Record<string, SystemProfile> = Object.fromEntries(
  SYSTEM_ORDER.map((p) => [p.slug, p])
);

export function getSystem(slug: string): SystemProfile | undefined {
  return SYSTEMS[slug];
}

export type { SystemProfile } from "./types";
