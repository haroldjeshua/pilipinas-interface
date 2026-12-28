export type SkillStatus = "official" | "external";
export type SkillCategory =
  | "System Integration"
  | "Design Review"
  | "Documentation";

export interface SkillEntry {
  slug: string;
  name: string;
  status: SkillStatus;
  category: SkillCategory;
  description: string;
  whenToUse: string;
  whatItDoes: readonly string[];
  dependsOn: readonly string[];
  sourceLabel: string;
  sourceHref?: string;
  installNote: string;
}

export const OFFICIAL_SKILLS: readonly SkillEntry[] = [
  {
    slug: "pilipinas-interface",
    name: "Pilipinas Interface Integration",
    status: "official",
    category: "System Integration",
    description:
      "Teaches an agent which Pilipinas Interface registry item to install, how to compose it, and how to verify the result.",
    whenToUse:
      "When adopting Pilipinas Interface or building UI with @pilipinas/* components.",
    whatItDoes: [
      "Maps a UI task to the right registry item or pattern.",
      "Uses the shadcn install/verify workflow.",
      "Applies fixed rules: copy-in source, semantic tokens, no invented PSGC/ID data.",
    ],
    dependsOn: ["AGENTS.md", "DESIGN.md", "Registry", "Component docs"],
    sourceLabel: "SKILL.md (repo root)",
    sourceHref: "https://github.com/haroldjeshua/pilipinas-interface/blob/main/SKILL.md",
    installNote: "Copy SKILL.md into your agent's skill/instructions location.",
  },
  {
    slug: "design-review",
    name: "Design Review",
    status: "official",
    category: "Design Review",
    description:
      "Reviews a Pilipinas Interface implementation for hierarchy, consistency, accessibility, states, and design integrity.",
    whenToUse:
      "Before marking UI work done, or when auditing a screen/PR for design quality.",
    whatItDoes: [
      "Checks reuse of tokens/components before custom UI.",
      "Runs a state/accessibility/content review against DESIGN.md.",
      "Reports findings with severity, evidence, and a smallest fix.",
    ],
    dependsOn: ["DESIGN.md", "Component guidance", "Foundations docs"],
    sourceLabel: "skills/design-review/SKILL.md",
    sourceHref:
      "https://github.com/haroldjeshua/pilipinas-interface/blob/main/skills/design-review/SKILL.md",
    installNote: "Copy the skill folder/file into your agent's skills location.",
  },
  {
    slug: "documentation-authoring",
    name: "Documentation Authoring",
    status: "official",
    category: "Documentation",
    description:
      "Guides agents writing Pilipinas Interface docs so pages stay accurate, grounded, and consistent with the docs system.",
    whenToUse:
      "When creating or updating foundation/component/pattern/research/resource documentation.",
    whatItDoes: [
      "Identifies the canonical source before writing.",
      "Places docs in the right route and nav structure.",
      "Keeps claims honest about shipped vs planned behavior.",
    ],
    dependsOn: ["AGENTS.md", "DESIGN.md", "docs-nav.ts", "Registry/docs conventions"],
    sourceLabel: "skills/documentation-authoring/SKILL.md",
    sourceHref:
      "https://github.com/haroldjeshua/pilipinas-interface/blob/main/skills/documentation-authoring/SKILL.md",
    installNote: "Copy the skill folder/file into your agent's skills location.",
  },
] as const;

export interface ExternalSkillEntry {
  name: string;
  category: string;
  note: string;
  href?: string;
}

export const EXTERNAL_SKILLS: readonly ExternalSkillEntry[] = [
  { name: "unslop", category: "Writing review", note: "Removes AI-writing tells from copy." },
  { name: "slop-audit", category: "Design review", note: "Audits generated-looking UI/code tells." },
  { name: "design-against-the-average", category: "Design critique", note: "Challenges generic/default design decisions." },
  { name: "better-ui", category: "Interface craft", note: "Polishes UI details and micro-interactions." },
  { name: "better-typography", category: "Interface craft", note: "Improves type choices and text styling." },
  { name: "layout-composition", category: "Interface craft", note: "Improves layout, spacing, and hierarchy." },
  { name: "surface-consistency", category: "Interface craft", note: "Audits radii and surface treatment consistency." },
  { name: "animation-polish", category: "Motion", note: "Refines motion quality and timing." },
  { name: "fluid-interactions", category: "Motion", note: "Drag, momentum, morphing and sheet gestures built on springs.", href: "https://github.com/rndrealm/fluid-interactions" },
  { name: "emil-design-eng", category: "Motion", note: "Emil Kowalski's design engineering direction.", href: "https://emilkowal.ski/" },
  { name: "stageshow", category: "Illustration", note: "Builds product-demo style visuals." },
  { name: "anatomy", category: "Illustration", note: "Builds technical explanatory figures." },
];