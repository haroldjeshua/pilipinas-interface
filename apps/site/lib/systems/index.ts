import type { SystemProfile, SystemStatus } from "./types";
import { opPh } from "./op-ph";
import { officialGazette } from "./official-gazette";
import { philsys } from "./philsys";
import { sss } from "./sss";
import { philhealth } from "./philhealth";
import { pagibig } from "./pagibig";
import { lto } from "./lto";
import { dfa } from "./dfa";
import { dswd } from "./dswd";

export { PILIPINAS_GOV } from "./pilipinas-gov";

/** Gallery order: the flagship first, then the proposed Official Gazette and
 *  planned systems. This is also the order of the coming-soon cards; it does
 *  not imply any of them has a route. */
export const SYSTEM_ORDER: SystemProfile[] = [
  opPh,
  officialGazette,
  philsys,
  sss,
  philhealth,
  pagibig,
  dfa,
  lto,
  dswd,
];

export const SYSTEMS: Record<string, SystemProfile> = Object.fromEntries(
  SYSTEM_ORDER.map((p) => [p.slug, p])
);

/** The only Systems with a route. Everything else is a disabled coming-soon
 *  card: profile data stays (ideas for a future build) but no slug resolves.
 *  See docs/backlogs/systems-architecture.md ("Lifecycle + routing"). */
export const ACTIVE_SYSTEM_SLUGS = new Set(["op-ph"]);

export function isActiveSystem(slug: string): boolean {
  return ACTIVE_SYSTEM_SLUGS.has(slug);
}

/** OP PH is the flagship in active development. All other entries are
 *  planned and not yet available. */
export const SYSTEM_STATUS: Record<string, SystemStatus> = {
  "op-ph": "active",
  "official-gazette": "coming-soon",
  philsys: "coming-soon",
  sss: "coming-soon",
  philhealth: "coming-soon",
  pagibig: "coming-soon",
  lto: "coming-soon",
  dfa: "coming-soon",
  dswd: "coming-soon",
};

/** Data lookup for gallery cards and metadata. Routing must additionally
 *  require `isActiveSystem(slug)` so coming-soon slugs never resolve. */
export function getSystem(slug: string): SystemProfile | undefined {
  return SYSTEMS[slug];
}

export type { SystemProfile } from "./types";
