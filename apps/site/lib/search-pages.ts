import type { CommandMenuItemData } from "@/components/ui/command-menu";

/** Custom event the triggers dispatch to open the global palette. */
export const OPEN_COMMAND_MENU_EVENT = "pilipinas:open-command-menu";

export function openCommandMenu() {
  window.dispatchEvent(new Event(OPEN_COMMAND_MENU_EVENT));
}

/**
 * The one page index for the command palette. Groups render in the order
 * their first item appears; "Navigate" leads with the main nav, in pill-nav
 * order. `iconKey` resolves through the shared icon map at render time, so
 * this module stays data, not components.
 */
export type SearchPage = CommandMenuItemData & { iconKey?: string };

export const pages: readonly SearchPage[] = [
  // — Navigate: the main nav, in order —
  { value: "/", label: "Home", description: "Overview and highlights", group: "Navigate", keywords: ["home", "landing"], iconKey: "home" },
  { value: "/docs", label: "Docs", description: "Documentation catalog", group: "Navigate", keywords: ["docs", "documentation"], iconKey: "file" },
  { value: "/systems", label: "Systems", description: "Sector directions and implementations", group: "Navigate", keywords: ["systems", "themes", "sector"], iconKey: "globe" },
  { value: "/patterns", label: "Patterns", description: "Reusable, documented patterns", group: "Navigate", keywords: ["patterns"], iconKey: "square-library" },
  { value: "/implementation", label: "Implementation", description: "Worked examples built on the registry", group: "Navigate", keywords: ["implementation", "example"], iconKey: "rocket" },
  { value: "/research", label: "Research", description: "Notes on the Filipino context", group: "Navigate", keywords: ["research", "evidence"], iconKey: "lightbulb" },
  { value: "/docs/resources", label: "Resources", description: "Distribution, upstream, where the project is headed", group: "Resources", keywords: ["resources", "upstream", "roadmap"], iconKey: "folder" },
  { value: "/docs/registry", label: "Registry", description: "shadcn-compatible install", group: "Resources", keywords: ["registry", "shadcn", "install"], iconKey: "file" },
  { value: "/docs/changelog", label: "Changelog", description: "Major updates to the registry and docs, newest first", group: "Resources", keywords: ["changelog", "updates", "releases", "history"] },

  // — Introduction —
  { value: "/docs/introduction", label: "Introduction", description: "What Pilipinas Interface is and who it is for", group: "Introduction", keywords: ["introduction", "overview", "philippines-first", "positioning"] },
  { value: "/docs/introduction/why-it-exists", label: "Why It Exists", description: "Why components alone are not a system", group: "Introduction", keywords: ["why", "purpose", "problem", "ai", "agents"] },
  { value: "/docs/introduction/how-it-works", label: "How It Works", description: "Foundations → Components → Patterns → Systems", group: "Introduction", keywords: ["architecture", "layers", "foundations", "systems", "implementation", "agent"] },
  { value: "/docs/introduction/design-philosophy", label: "Design Philosophy", description: "Principles: useful by nature, considered by design", group: "Introduction", keywords: ["philosophy", "principles", "human-directed", "quality"] },

  // — Foundation —
  { value: "/docs/foundations/installation", label: "Installation", description: "Three starting points: existing project, new project, manual copy", group: "Foundation", keywords: ["install", "shadcn", "setup", "registry add", "starting point", "get started"] },
  { value: "/docs/foundations/colors", label: "Colors", description: "Surface and interaction palette", group: "Foundation", keywords: ["color", "palette", "surfaces"] },
  { value: "/docs/foundations/typography", label: "Typography", description: "Display, text and mono roles", group: "Foundation", keywords: ["fonts", "type", "scale"] },
  { value: "/docs/foundations/icons", label: "Icons", description: "Role-based icon slots", group: "Foundation", keywords: ["icons", "glyphs"] },
  { value: "/docs/foundations/expressions", label: "Expressions", description: "Opt-in civic theme layer; never the default", group: "Foundation", keywords: ["theme", "tokens", "civic", "sector", "expression"] },

  // — Components —
  { value: "/docs/components", label: "Components Overview", description: "Browse the reusable building blocks", group: "Components", keywords: ["catalog", "components", "index"] },
  { value: "/docs/components/accordion", label: "Accordion", description: "Progressive disclosure FAQ", group: "Components", keywords: ["faq", "collapse", "question"] },
  { value: "/docs/components/alert", label: "Alert", description: "Inline status callout", group: "Components", keywords: ["callout", "notice", "warning"] },
  { value: "/docs/components/avatar", label: "Avatar", description: "Identity mark and group", group: "Components", keywords: ["profile", "initials", "person"] },
  { value: "/docs/components/badge", label: "Badge", description: "Status label with color and dot variants", group: "Components", keywords: ["status", "tag", "pill"] },
  { value: "/docs/components/banner", label: "Banner", description: "Citizen advisory bar with action slot", group: "Components", keywords: ["advisory", "alert", "notice"] },
  { value: "/docs/components/breadcrumb", label: "Breadcrumb", description: "Overflow-collapsing trail, tooltip on hidden segments", group: "Components", keywords: ["trail", "path", "navigation"] },
  { value: "/docs/components/button", label: "Button", description: "Variants, sizes, press behavior", group: "Components", keywords: ["cta", "action"] },
  { value: "/docs/components/card", label: "Card", description: "One shape for dashboard tiles and records", group: "Components", keywords: ["tile", "surface", "record"] },
  { value: "/docs/components/checkbox", label: "Checkbox", description: "Requirements checklists and consent rows", group: "Components", keywords: ["consent", "check", "checklist"] },
  { value: "/docs/components/code-block", label: "Code Block", description: "Copyable source and command snippets", group: "Components", keywords: ["code", "snippet", "copy"] },
  { value: "/docs/components/combobox", label: "Combobox", description: "Type to filter, keyboard highlight", group: "Components", keywords: ["filter", "select", "search"] },
  { value: "/docs/components/command-menu", label: "Command Menu", description: "Search-driven action palette", group: "Components", keywords: ["command", "palette", "shortcut"] },
  { value: "/docs/components/dialog", label: "Dialog", description: "Focused interruption for a decision", group: "Components", keywords: ["modal", "confirm", "overlay"] },
  { value: "/docs/components/date-picker", label: "Date Picker", description: "One calendar date with a named locale", group: "Components", keywords: ["calendar", "date", "petsa"] },
  { value: "/docs/components/document-meta", label: "Document Meta", description: "Document identity block with provenance fields", group: "Components", keywords: ["document", "metadata", "provenance", "issuance", "type", "number", "signed"] },
  { value: "/docs/components/provenance-note", label: "Provenance Note", description: "Labels a summary or sample with its source", group: "Components", keywords: ["provenance", "summary", "illustration", "sample", "source", "official text"] },
  { value: "/docs/components/popover", label: "Popover", description: "Anchored secondary surface", group: "Components", keywords: ["anchor", "panel", "filter"] },
  { value: "/docs/components/pagination", label: "Pagination", description: "Move through a known page count", group: "Components", keywords: ["pages", "archive", "next"] },
  { value: "/docs/components/progress", label: "Progress", description: "Determinate or indeterminate task progress", group: "Components", keywords: ["loading", "bar", "status"] },
  { value: "/docs/components/field", label: "Text Field", description: "Label, helper, error contract", group: "Components", keywords: ["input", "form", "label"] },
  { value: "/docs/components/empty-state", label: "Empty State", description: "Empty region with one next action", group: "Components", keywords: ["empty", "no results", "blank"] },
  { value: "/docs/components/not-found", label: "Not Found", description: "The 404 page and how it is composed", group: "Components", keywords: ["404", "not found", "error page", "missing"] },
  { value: "/docs/components/file-upload", label: "File Upload", description: "Native picker with a named file list", group: "Components", keywords: ["file", "attachment", "upload"] },
  { value: "/docs/components/radio-group", label: "Radio Group", description: "Single-select long-label rows", group: "Components", keywords: ["radio", "choice", "select-one"] },
  { value: "/docs/components/scroll-area", label: "Scroll Area", description: "Bespoke shape-system scrollbar; scroll-fade edges", group: "Components", keywords: ["scroll", "scrollbar", "overflow", "fade"] },
  { value: "/docs/components/select", label: "Select", description: "Closed set of choices with typeahead", group: "Components", keywords: ["dropdown", "choice", "option"] },
  { value: "/docs/components/skeleton", label: "Skeleton", description: "Loading placeholder for known layouts", group: "Components", keywords: ["placeholder", "loading", "shimmer"] },
  { value: "/docs/components/sheet", label: "Sheet", description: "Edge panel with backdrop and inset modes", group: "Components", keywords: ["drawer", "side", "panel"] },
  { value: "/docs/components/slider", label: "Slider", description: "Bounded numeric choice with snap points", group: "Components", keywords: ["range", "scrub", "number"] },
  { value: "/docs/components/switch", label: "Switch", description: "Boolean consent and preference toggles", group: "Components", keywords: ["toggle", "consent", "preference"] },
  { value: "/docs/components/table", label: "Table", description: "Applicant ledger, dense by default", group: "Components", keywords: ["ledger", "rows", "sort"] },
  { value: "/docs/components/tabs", label: "Tabs", description: "Section navigation for peer views", group: "Components", keywords: ["tab", "sections", "panels"] },
  { value: "/docs/components/tooltip", label: "Tooltip", description: "Short hint on hover or focus", group: "Components", keywords: ["hint", "hover", "shortcut"] },

  // — Systems —
  // Only active systems are listed. Coming-soon entries have no route to point at.
  { value: "/systems/op-ph", label: "OP PH", description: "Office of the President. Flagship system in design", group: "Systems", keywords: ["op ph", "office of the president", "malacanang", "editorial", "issuances"] },
  { value: "/implementation/pilipinas-gov", label: "Pilipinas", description: "Independent, conceptual public information experience, in design", group: "Systems", keywords: ["pilipinas", "public information", "concept", "implementation"] },

  // — Patterns —
  { value: "/patterns/government-id-input", label: "Government ID Input", description: "PH government ID type select + inline format validation", group: "Patterns", keywords: ["id", "government", "umid", "sss", "philhealth", "validation"] },
  { value: "/patterns/ph-address-input", label: "Address & Location", description: "PSGC cascade and local address detail", group: "Patterns", keywords: ["psgc", "address", "barangay", "location", "cascade"] },

  // — Implementations —
  { value: "/implementation/scholarship-application", label: "Scholarship Application", description: "Barangay scholarship flow, composed from the registry", group: "Implementations", keywords: ["scholarship", "form", "application", "example"] },

  // — Research —
  { value: "/research/01-context", label: "01 · Filipino Digital Context", description: "Budget Android, variable LTE, data costs", group: "Research", keywords: ["devices", "network", "data"] },
  { value: "/research/02-contrast", label: "02 · Color & Contrast", description: "Outdoor contrast floors beyond WCAG minimums", group: "Research", keywords: ["contrast", "outdoor", "legibility"] },
  { value: "/research/03-typography", label: "03 · Multilingual Typography", description: "Filipino word length drives measure and leading", group: "Research", keywords: ["typography", "type", "measure"] },
  { value: "/research/04-psgc", label: "04 · PSGC", description: "PSGC mechanics and their common failure modes", group: "Research", keywords: ["psgc", "address", "geographic", "barangay"] },
  { value: "/research/05-service-flows", label: "05 · Service Flow UX", description: "Five stages, save-and-resume, no trapping wizards", group: "Research", keywords: ["patterns", "flow", "wizard", "service"] },
];
