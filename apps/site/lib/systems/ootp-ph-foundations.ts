import { ootpPh } from "./ootp-ph";
import type { FoundationKey, FoundationPage } from "./philsys-foundations";

/**
 * OotP PH foundation deltas, derived from the declared profile. These are
 * study values, not ratified agency tokens. The page structure matches the
 * PhilSys foundation pages so both document scenes read the same way.
 */
export const OOTP_PH_FOUNDATIONS: Record<FoundationKey, FoundationPage> = {
  color: {
    title: "Color",
    lead: "A plain canvas, near-black ink, graphite metadata, a hairline and one oxide marker. Nothing here is an official palette.",
    rows: ootpPh.palette.map((entry) => ({
      name: entry.name,
      value: entry.hex,
      rationale: entry.role,
    })),
    prose: [
      "Oxide is the only accent. It marks issued states and active rules, not decoration.",
      "Both appearances keep the same light paper values. No dark palette is invented for this study.",
    ],
  },
  typography: {
    title: "Typography",
    lead: ootpPh.typography,
    rows: [
      { name: "Display", value: "Redaction, 400", rationale: "Formal titles and document headings; one italic line per headline." },
      { name: "Body", value: "Newsreader, 400", rationale: "Long-form reading in the editorial scenes." },
      { name: "References", value: "Paper Mono, tabular", rationale: "Dates, numbers and source metadata." },
      { name: "Controls", value: "Inter", rationale: "Filters and actions stay quiet and familiar." },
    ],
    prose: [
      "Allo is excluded. Its friendly voice does not suit an institutional register.",
      "font-synthesis is disabled. The study uses only the faces the site loads.",
    ],
  },
  space: {
    title: "Space",
    lead: ootpPh.scale.space,
    rows: [
      { name: "Base unit", value: "4px", rationale: "All spacing is a multiple of the base unit." },
      { name: "Reading measure", value: "68ch", rationale: "Long-form body stays inside a comfortable line." },
      { name: "Section gaps", value: "Wide", rationale: "Numbered sections are separated, not stacked." },
    ],
    prose: ["Space does the work cards and shadows would otherwise do."],
  },
  radius: {
    title: "Radius",
    lead: ootpPh.scale.radius,
    rows: [
      { name: "Scenes", value: "0", rationale: "The paper stage has square corners." },
      { name: "Controls", value: "2px", rationale: "Inputs and buttons are barely softened." },
      { name: "Filter pills", value: "999px", rationale: "The only full radius, used for filters." },
    ],
    prose: ["Radius defines the container role here, not decoration."],
  },
  elevation: {
    title: "Elevation",
    lead: ootpPh.scale.elevation,
    rows: [
      { name: "Scenes", value: "None", rationale: "Depth comes from scale, weight and hairlines." },
      { name: "Overlays", value: "Shared tokens", rationale: "Use the site's overlay vocabulary; do not invent a paper shadow." },
    ],
    prose: ["No stock image or paper texture fakes depth here."],
  },
  motion: {
    title: "Motion",
    lead: ootpPh.scale.motion,
    rows: [
      { name: "Hover and focus", value: "150ms ease", rationale: "Quiet feedback only, scoped to the scene." },
      { name: "Decorative motion", value: "None", rationale: "The editorial stage does not animate for delight." },
    ],
    prose: ["This System does not override the shared spring tokens."],
  },
  iconography: {
    title: "Iconography",
    lead: ootpPh.scale.iconography,
    rows: [
      { name: "Family", value: "Keyline, stroke", rationale: "One icon family across the site and this System." },
      { name: "Stroke width", value: "2px", rationale: "The site-wide default; no second icon set." },
    ],
    prose: ["Status is an icon plus a word, never a raw enum or color alone."],
  },
};
