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
  // Navigate
  { value: "/", label: "Home", description: "Overview and highlights", group: "Navigate", keywords: ["home", "landing"], iconKey: "home" },
  { value: "/docs", label: "Docs", description: "Documentation catalog", group: "Navigate", keywords: ["docs", "documentation"], iconKey: "file" },
  { value: "/systems", label: "Systems", description: "Sector directions and implementations", group: "Navigate", keywords: ["systems", "themes", "sector"], iconKey: "globe" },
  { value: "/patterns", label: "Patterns", description: "Reusable, documented patterns", group: "Navigate", keywords: ["patterns"], iconKey: "square-library" },
  { value: "/implementation", label: "Implementation", description: "Worked examples built on the registry", group: "Navigate", keywords: ["implementation", "example"], iconKey: "rocket" },
  { value: "/showcase", label: "Showcase", description: "Project ideas for Filipino-facing products", group: "Navigate", keywords: ["showcase", "project ideas", "concepts", "filipino archive"] },
  { value: "/research", label: "Research", description: "Notes on the Filipino context", group: "Navigate", keywords: ["research", "evidence"], iconKey: "lightbulb" },

  // Foundation
  { value: "/docs/foundations/installation", label: "Installation", description: "Three starting points: existing project, new project, manual copy", group: "Foundation", keywords: ["install", "shadcn", "setup", "registry add", "starting point", "get started"] },
  { value: "/docs/foundations/colors", label: "Colors", description: "Surface and interaction palette", group: "Foundation", keywords: ["color", "palette", "surfaces"] },
  { value: "/docs/foundations/typography", label: "Typography", description: "Display, text and mono roles", group: "Foundation", keywords: ["fonts", "type", "scale"] },
  { value: "/docs/foundations/icons", label: "Icons", description: "Role-based icon slots", group: "Foundation", keywords: ["icons", "glyphs"] },
  { value: "/docs/foundations/expressions", label: "Expressions", description: "Opt-in civic theme layer; never the default", group: "Foundation", keywords: ["theme", "tokens", "civic", "sector", "expression"] },
  { value: "/docs/foundations/accessibility", label: "Accessibility", description: "Keyboard, focus, contrast and semantics defaults", group: "Foundation", keywords: ["a11y", "accessibility", "keyboard", "focus", "contrast", "screen reader"] },
  { value: "/docs/foundations/layout", label: "Layout & Spacing", description: "Layout rules and spacing rhythm", group: "Foundation", keywords: ["layout", "spacing", "grid", "gap", "rhythm"] },
  { value: "/docs/foundations/motion", label: "Motion", description: "Springs, easing and reduced-motion behavior", group: "Foundation", keywords: ["motion", "animation", "spring", "transition", "reduced motion"] },
  { value: "/docs/foundations/radius", label: "Radius", description: "Corner radius scale and nesting", group: "Foundation", keywords: ["radius", "corners", "rounded", "shape"] },
  { value: "/docs/foundations/shadows", label: "Shadows", description: "Elevation and shadow tokens", group: "Foundation", keywords: ["shadow", "elevation", "depth"] },
  { value: "/docs/foundations/spacing", label: "Spacing", description: "Spacing scale and usage", group: "Foundation", keywords: ["spacing", "space", "padding", "margin", "gap"] },
  { value: "/docs/foundations/states", label: "States & Feedback", description: "Interaction states and feedback vocabulary", group: "Foundation", keywords: ["states", "hover", "focus", "disabled", "feedback", "loading", "error"] },

  // Components
  { value: "/docs/components/accordion", label: "Accordion", description: "Progressive disclosure FAQ", group: "Components", keywords: ["faq", "collapse", "question"] },
  { value: "/docs/components/alert", label: "Alert", description: "Inline status callout", group: "Components", keywords: ["callout", "notice", "warning"] },
  { value: "/docs/components/alert-dialog", label: "Alert Dialog", description: "Confirmation for destructive or consequential actions", group: "Components", keywords: ["alert", "confirm", "destructive", "modal", "dialog"] },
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
  { value: "/docs/components", label: "Components Overview", description: "Browse the reusable building blocks", group: "Components", keywords: ["catalog", "components", "index"] },
  { value: "/docs/components/date-picker", label: "Date Picker", description: "One calendar date with a named locale", group: "Components", keywords: ["calendar", "date", "petsa"] },
  { value: "/docs/components/dialog", label: "Dialog", description: "Focused interruption for a decision", group: "Components", keywords: ["modal", "confirm", "overlay"] },
  { value: "/docs/components/document-meta", label: "Document Meta", description: "Document identity block with provenance fields", group: "Components", keywords: ["document", "metadata", "provenance", "issuance", "type", "number", "signed"] },
  { value: "/docs/components/empty-state", label: "Empty State", description: "Empty region with one next action", group: "Components", keywords: ["empty", "no results", "blank"] },
  { value: "/docs/components/file-upload", label: "File Upload", description: "Native picker with a named file list", group: "Components", keywords: ["file", "attachment", "upload"] },
  { value: "/docs/components/input-group", label: "Input Group", description: "Input with icons, prefix/suffix text, or attached actions", group: "Components", keywords: ["input", "prefix", "suffix", "addon", "search", "icon", "group"] },
  { value: "/docs/components/input-otp", label: "Input OTP", description: "One-time code entry as discrete boxes", group: "Components", keywords: ["otp", "one-time code", "verification", "pin"] },
  { value: "/docs/components/navigation-menu", label: "Navigation Menu", description: "Top-level navigation with grouped links", group: "Components", keywords: ["navigation", "menu", "nav", "links"] },
  { value: "/docs/components/not-found", label: "Not Found", description: "The 404 page and how it is composed", group: "Components", keywords: ["404", "not found", "error page", "missing"] },
  { value: "/docs/components/on-this-page", label: "On This Page", description: "In-page section outline and jump links", group: "Components", keywords: ["toc", "table of contents", "on this page", "outline"] },
  { value: "/docs/components/pagination", label: "Pagination", description: "Move through a known page count", group: "Components", keywords: ["pages", "archive", "next"] },
  { value: "/docs/components/popover", label: "Popover", description: "Anchored secondary surface", group: "Components", keywords: ["anchor", "panel", "filter"] },
  { value: "/docs/components/progress", label: "Progress", description: "Determinate or indeterminate task progress", group: "Components", keywords: ["loading", "bar", "status"] },
  { value: "/docs/components/provenance-note", label: "Provenance Note", description: "Labels a summary or sample with its source", group: "Components", keywords: ["provenance", "summary", "illustration", "sample", "source", "official text"] },
  { value: "/docs/components/radio-group", label: "Radio Group", description: "Single-select long-label rows", group: "Components", keywords: ["radio", "choice", "select-one"] },
  { value: "/docs/components/scroll-area", label: "Scroll Area", description: "Bespoke shape-system scrollbar; scroll-fade edges", group: "Components", keywords: ["scroll", "scrollbar", "overflow", "fade"] },
  { value: "/docs/components/segmented-control", label: "Segmented Control", description: "Compact choice between a small set of options", group: "Components", keywords: ["segmented", "toggle", "tabs", "choice"] },
  { value: "/docs/components/select", label: "Select", description: "Closed set of choices with typeahead", group: "Components", keywords: ["dropdown", "choice", "option"] },
  { value: "/docs/components/sheet", label: "Sheet", description: "Edge panel with backdrop and inset modes", group: "Components", keywords: ["drawer", "side", "panel"] },
  { value: "/docs/components/skeleton", label: "Skeleton", description: "Loading placeholder for known layouts", group: "Components", keywords: ["placeholder", "loading", "shimmer"] },
  { value: "/docs/components/slider", label: "Slider", description: "Bounded numeric choice with snap points", group: "Components", keywords: ["range", "scrub", "number"] },
  { value: "/docs/components/spinner", label: "Spinner", description: "Indeterminate loading indicator for unknown-duration work", group: "Components", keywords: ["spinner", "loading", "loader", "busy", "activity"] },
  { value: "/docs/components/status-tracker", label: "Status Tracker", description: "Step-by-step status for a process", group: "Components", keywords: ["status", "tracker", "steps", "progress", "timeline"] },
  { value: "/docs/components/stepper", label: "Stepper", description: "Multi-step flow progress indicator", group: "Components", keywords: ["stepper", "steps", "wizard", "progress"] },
  { value: "/docs/components/switch", label: "Switch", description: "Boolean consent and preference toggles", group: "Components", keywords: ["toggle", "consent", "preference"] },
  { value: "/docs/components/table", label: "Table", description: "Applicant ledger, dense by default", group: "Components", keywords: ["ledger", "rows", "sort"] },
  { value: "/docs/components/tabs", label: "Tabs", description: "Section navigation for peer views", group: "Components", keywords: ["tab", "sections", "panels"] },
  { value: "/docs/components/field", label: "Text Field", description: "Label, helper, error contract", group: "Components", keywords: ["input", "form", "label"] },
  { value: "/docs/components/textarea", label: "Textarea", description: "Multiline text field for longer responses", group: "Components", keywords: ["textarea", "multiline", "message", "comment", "form"] },
  { value: "/docs/components/tooltip", label: "Tooltip", description: "Short hint on hover or focus", group: "Components", keywords: ["hint", "hover", "shortcut"] },

  // Systems
  { value: "/systems/contribute", label: "Create a System Study", description: "How to research and ship your own System, like OP PH", group: "Systems", keywords: ["systems", "contribute", "new system", "study", "create"] },
  { value: "/systems/op-ph", label: "OP PH", description: "Office of the President. Flagship system in design", group: "Systems", keywords: ["op ph", "office of the president", "malacanang", "editorial", "issuances"] },
  { value: "/implementation/pilipinas-gov", label: "Pilipinas", description: "Independent, conceptual public information experience, in design", group: "Systems", keywords: ["pilipinas", "public information", "concept", "implementation"] },

  // Patterns
  { value: "/patterns/dialogs-modals-sheets", label: "Dialogs, Modals & Sheets", description: "Choose the right overlay surface: dialog, alert dialog, sheet, or full page", group: "Patterns", keywords: ["dialog", "modal", "sheet", "alert dialog", "bottom sheet", "side sheet", "overlay"] },
  { value: "/patterns/loading", label: "Loading", description: "Choose Spinner, Progress, or Skeleton and compose loading states", group: "Patterns", keywords: ["loading", "spinner", "skeleton", "progress", "preloader", "busy", "pattern"] },
  { value: "/patterns/bilingual-field-labels", label: "Bilingual Field Labels", description: "Filipino and English labels for the same field", group: "Patterns", keywords: ["bilingual", "filipino", "english", "label", "language"] },
  { value: "/patterns/government-id-input", label: "Government ID Input", description: "PH government ID type select + inline format validation", group: "Patterns", keywords: ["id", "government", "umid", "sss", "philhealth", "validation"] },
  { value: "/patterns/multi-step-service-flow", label: "Multi-step Service Flow", description: "Step-by-step government/service application flow", group: "Patterns", keywords: ["multi-step", "wizard", "service flow", "application", "steps"] },
  { value: "/patterns/navigation", label: "Header & Navigation", description: "Header stages, nested sheet nav, gov.ph grid directory", group: "Patterns", keywords: ["header", "navigation", "floating", "sheet", "gov.ph", "government websites", "menu"] },
  { value: "/patterns/official-receipt", label: "Official Receipt", description: "Receipt layout for payments and confirmations", group: "Patterns", keywords: ["receipt", "official receipt", "payment", "transaction"] },
  { value: "/patterns/ph-address-input", label: "Address & Location", description: "PSGC cascade and local address detail", group: "Patterns", keywords: ["psgc", "address", "barangay", "location", "cascade"] },

  // Implementations
  { value: "/implementation/scholarship-application", label: "Scholarship Application", description: "Barangay scholarship flow, composed from the registry", group: "Implementations", keywords: ["scholarship", "form", "application", "example"] },

  // Introduction
  { value: "/docs/introduction", label: "Introduction", description: "What Pilipinas Interface is and who it is for", group: "Introduction", keywords: ["introduction", "overview", "philippines-first", "positioning"] },
  { value: "/docs/introduction/why-it-exists", label: "Why It Exists", description: "Why components alone are not a system", group: "Introduction", keywords: ["why", "purpose", "problem", "ai", "agents"] },
  { value: "/docs/introduction/how-it-works", label: "How It Works", description: "Foundations → Components → Patterns → Systems", group: "Introduction", keywords: ["architecture", "layers", "foundations", "systems", "implementation", "agent"] },
  { value: "/docs/introduction/design-philosophy", label: "Design Philosophy", description: "Principles: useful by nature, considered by design", group: "Introduction", keywords: ["philosophy", "principles", "human-directed", "quality"] },

  // Resources
  { value: "/contribute", label: "Contribute", description: "Contribution pipelines for every layer of the taxonomy", group: "Resources", keywords: ["contribute", "contribution", "pipelines", "how to contribute"] },
  { value: "/roadmap", label: "Roadmap", description: "Released, in progress, next and later — one lifeline", group: "Resources", keywords: ["roadmap", "backlog", "coming soon", "planned", "lifeline"] },
  { value: "/docs/resources", label: "Resources", description: "Distribution, upstream, where the project is headed", group: "Resources", keywords: ["resources", "upstream", "roadmap"], iconKey: "folder" },
  { value: "/docs/registry", label: "Registry", description: "shadcn-compatible install", group: "Resources", keywords: ["registry", "shadcn", "install"], iconKey: "file" },
  { value: "/docs/changelog", label: "Changelog", description: "Major updates to the registry and docs, newest first", group: "Resources", keywords: ["changelog", "updates", "releases", "history"] },
  { value: "/docs/resources/skills", label: "Skills", description: "Agent skills for installing and using Pilipinas Interface", group: "Resources", keywords: ["skills", "agent", "ai", "claude", "openai", "instructions", "skill"] },
  { value: "/docs/resources/mcp", label: "MCP Server", description: "MCP access to the registry and docs (coming soon)", group: "Resources", keywords: ["mcp", "model context protocol", "server", "agent", "tools"] },
  { value: "/docs/resources/cli", label: "CLI", description: "Command-line tooling for the registry (coming soon)", group: "Resources", keywords: ["cli", "command line", "tooling", "install"] },

  // Research
  { value: "/research/01-context", label: "01 · Filipino Digital Context", description: "Budget Android, variable LTE, data costs", group: "Research", keywords: ["devices", "network", "data"] },
  { value: "/research/02-contrast", label: "02 · Color & Contrast", description: "Outdoor contrast floors beyond WCAG minimums", group: "Research", keywords: ["contrast", "outdoor", "legibility"] },
  { value: "/research/03-typography", label: "03 · Multilingual Typography", description: "Filipino word length drives measure and leading", group: "Research", keywords: ["typography", "type", "measure"] },
  { value: "/research/04-psgc", label: "04 · PSGC", description: "PSGC mechanics and their common failure modes", group: "Research", keywords: ["psgc", "address", "geographic", "barangay"] },
  { value: "/research/05-service-flows", label: "05 · Service Flow UX", description: "Five stages, save-and-resume, no trapping wizards", group: "Research", keywords: ["patterns", "flow", "wizard", "service"] },
];
