// One typed map of the docs information architecture. The sidebar, the
// previous/next pager, the component overview and the page-title lookup all
// read from here, so a new docs page cannot be added to only one surface.
//
// The registry decides what ships; this file decides how docs are arranged.

export type ComponentCategory = "Actions and feedback" | "Forms" | "Content and navigation";

export interface DocsNavItem {
  readonly label: string;
  readonly slug: string;
  readonly note?: string;
  readonly category?: ComponentCategory;
}

export interface NavGroup {
  readonly title: string;
  readonly items: readonly {
    readonly label: string;
    readonly href: string;
    /** Short maturity marker rendered beside the label in the sidebar. */
    readonly status?: string;
  }[];
}

export const foundationHref = (slug: string) => `/docs/foundations/${slug}`;
export const componentHref = (slug: string) => `/docs/components/${slug}`;
export const introductionHref = (slug: string) => `/docs/introduction/${slug}`;

/** The Introduction section: why the project exists and how its layers fit, read before Foundations. */
export const INTRODUCTION_ITEMS = [
  { label: "Overview", slug: "overview" },
  { label: "Why It Exists", slug: "why-it-exists" },
  { label: "How It Works", slug: "how-it-works" },
  { label: "Design Philosophy", slug: "design-philosophy" },
] as const satisfies readonly DocsNavItem[];

export const FOUNDATION_ITEMS = [
  { label: "Installation", slug: "installation" },
  { label: "Colors", slug: "colors" },
  { label: "Typography", slug: "typography" },
  { label: "Icons", slug: "icons" },
  { label: "Spacing", slug: "spacing" },
  { label: "Layout", slug: "layout" },
  { label: "Radius", slug: "radius" },
  { label: "Shadows", slug: "shadows" },
  { label: "Accessibility", slug: "accessibility" },
  { label: "States & Feedback", slug: "states" },
  { label: "Motion & Transitions", slug: "motion" },
  { label: "Expressions", slug: "expressions" },
] as const satisfies readonly DocsNavItem[];

export const COMPONENT_ITEMS = [
  { label: "Accordion", slug: "accordion", category: "Content and navigation", note: "Progressive disclosure for requirements and FAQs." },
  { label: "Alert", slug: "alert", category: "Actions and feedback", note: "Inline callout for information, warnings, success and errors." },
  { label: "Alert Dialog", slug: "alert-dialog", category: "Actions and feedback", note: "A consequential confirmation that requires an explicit response." },
  { label: "Avatar", slug: "avatar", category: "Actions and feedback", note: "Identity mark with image, initials or scoped color fallback." },
  { label: "Badge", slug: "badge", category: "Actions and feedback", note: "Short status labels with solid, dot and ghost forms." },
  { label: "Banner", slug: "banner", category: "Actions and feedback", note: "Advisories that collapse on dismiss." },
  { label: "Breadcrumb", slug: "breadcrumb", category: "Content and navigation", note: "A collapsible locator for nested admin surfaces." },
  { label: "Button", slug: "button", category: "Actions and feedback", note: "One affirmative action, with press and loading states." },
  { label: "Card", slug: "card", category: "Content and navigation", note: "A surface for one record or tile." },
  { label: "Checkbox", slug: "checkbox", category: "Forms", note: "Independent choices, including partial select-all." },
  { label: "Code Block", slug: "code-block", category: "Content and navigation", note: "Copyable source and command snippets." },
  { label: "Combobox", slug: "combobox", category: "Forms", note: "Searchable options and a create row." },
  { label: "Command Menu", slug: "command-menu", category: "Content and navigation", note: "An app-wide palette. One instance at the root, one shortcut." },
  { label: "Date Picker", slug: "date-picker", category: "Forms", note: "Chooses one calendar date with a named locale." },
  { label: "Dialog", slug: "dialog", category: "Actions and feedback", note: "A focused interruption for one decision." },
  { label: "Document Meta", slug: "document-meta", category: "Content and navigation", note: "A document identity block: type, number, date, office, source." },
  { label: "Empty State", slug: "empty-state", category: "Actions and feedback", note: "An empty region with a reason and one next action." },
  { label: "File Upload", slug: "file-upload", category: "Forms", note: "Native file picker with a named file list." },
  { label: "Input Group", slug: "input-group", category: "Forms", note: "Extend inputs with icons, text, and attached actions." },
  { label: "Input OTP", slug: "input-otp", category: "Forms", note: "One-time code boxes with paste, advance and autofill." },
  { label: "Navigation Menu", slug: "navigation-menu", category: "Content and navigation", note: "Grouped menus in one shared viewport, without switching flicker." },
  { label: "Not Found", slug: "not-found", category: "Content and navigation", note: "The 404 page: what happened, why, and the two ways out." },
  { label: "On this page", slug: "on-this-page", category: "Content and navigation", note: "A right-rail contents list for long-form pages." },
  { label: "Pagination", slug: "pagination", category: "Content and navigation", note: "Moves through a known number of pages." },
  { label: "Popover", slug: "popover", category: "Actions and feedback", note: "A small anchored surface for secondary content." },
  { label: "Progress", slug: "progress", category: "Actions and feedback", note: "Determinate and indeterminate task progress." },
  { label: "Provenance Note", slug: "provenance-note", category: "Content and navigation", note: "Labels a summary or sample and keeps its source attached." },
  { label: "Radio Group", slug: "radio-group", category: "Forms", note: "Mutually exclusive choices with long labels." },
  { label: "Scroll Area", slug: "scroll-area", category: "Content and navigation", note: "Thin scrollbars and edge fades for nested overflow." },
  { label: "Segmented Control", slug: "segmented-control", category: "Actions and feedback", note: "A small set of mutually exclusive choices as one strip." },
  { label: "Select", slug: "select", category: "Forms", note: "A closed set of choices with typeahead." },
  { label: "Sheet", slug: "sheet", category: "Actions and feedback", note: "Edge-anchored panel for contextual detail." },
  { label: "Skeleton", slug: "skeleton", category: "Actions and feedback", note: "Placeholders that hold the shape of loading content." },
  { label: "Slider", slug: "slider", category: "Forms", note: "A bounded numeric choice with a spring-snapped thumb." },
  { label: "Spinner", slug: "spinner", category: "Actions and feedback", note: "An indeterminate indicator for work with no known duration." },
  { label: "Status Tracker", slug: "status-tracker", category: "Forms", note: "Dated stages of a submitted application, read-only." },
  { label: "Stepper", slug: "stepper", category: "Forms", note: "Labelled progress for a multi-stage flow the reader can resume." },
  { label: "Switch", slug: "switch", category: "Forms", note: "Boolean preferences that take effect immediately." },
  { label: "Table", slug: "table", category: "Content and navigation", note: "Dense ledgers with merged selection fills." },
  { label: "Tabs", slug: "tabs", category: "Content and navigation", note: "Peer views of one object." },
  { label: "Text Field", slug: "field", category: "Forms", note: "Label, control, description and error as one contract." },
  { label: "Textarea", slug: "textarea", category: "Forms", note: "Multiline text entry with the same field contract." },
  { label: "Tooltip", slug: "tooltip", category: "Actions and feedback", note: "A short hint on hover or focus." },
] as const satisfies readonly DocsNavItem[];

const CATEGORY_ORDER: readonly ComponentCategory[] = [
  "Actions and feedback",
  "Forms",
  "Content and navigation",
];

/** Topical groups for the Components overview, derived from the same items. */
export const COMPONENT_OVERVIEW_GROUPS = CATEGORY_ORDER.map((title) => ({
  title,
  items: COMPONENT_ITEMS.filter((item) => item.category === title),
}));

export const DOCS_GROUPS: readonly NavGroup[] = [
  {
    title: "Introduction",
    items: INTRODUCTION_ITEMS.map((item) => ({
      label: item.label,
      href: item.slug === "overview" ? "/docs/introduction" : introductionHref(item.slug),
    })),
  },
  {
    title: "Foundation",
    items: [
      { label: "Overview", href: "/docs" },
      ...FOUNDATION_ITEMS.map((item) => ({ label: item.label, href: foundationHref(item.slug) })),
    ],
  },
  {
    title: "Components",
    items: [
      { label: "Overview", href: "/docs/components" },
      ...COMPONENT_ITEMS.map((item) => ({ label: item.label, href: componentHref(item.slug) })),
    ],
  },
  {
    title: "Resources",
    items: [
      { label: "Resources", href: "/docs/resources" },
      { label: "Registry", href: "/docs/registry" },
      { label: "Skills", href: "/docs/resources/skills" },
      { label: "MCP", href: "/docs/resources/mcp", status: "Soon" },
      { label: "CLI Tooling", href: "/docs/resources/cli", status: "Soon" },
      { label: "Contribute", href: "/contribute" },
      { label: "Roadmap", href: "/roadmap" },
      { label: "Changelog", href: "/docs/changelog" },
    ],
  },
];

/** Flat reading order for the docs-only previous/next pager. */
export const DOCS_PAGER: readonly { readonly href: string; readonly title: string }[] = [
  { href: "/docs/introduction", title: "Introduction" },
  ...INTRODUCTION_ITEMS.slice(1).map((item) => ({ href: introductionHref(item.slug), title: item.label })),
  { href: "/docs", title: "Foundation Overview" },
  ...FOUNDATION_ITEMS.map((item) => ({ href: foundationHref(item.slug), title: item.label })),
  { href: "/docs/components", title: "Components Overview" },
  ...COMPONENT_ITEMS.map((item) => ({ href: componentHref(item.slug), title: item.label })),
  { href: "/docs/resources", title: "Resources" },
  { href: "/docs/registry", title: "Registry" },
  { href: "/docs/resources/skills", title: "Skills" },
  { href: "/docs/resources/mcp", title: "MCP" },
  { href: "/docs/resources/cli", title: "CLI Tooling" },
  { href: "/contribute", title: "Contribute" },
  { href: "/roadmap", title: "Roadmap" },
  { href: "/docs/changelog", title: "Changelog" },
];

/** Cached lookup for the breadcrumb and mobile sheet title. */
export const DOCS_TITLES: Readonly<Record<string, string>> = Object.fromEntries([
  ["/docs/introduction", "Introduction"],
  ...INTRODUCTION_ITEMS.slice(1).map((item) => [introductionHref(item.slug), item.label]),
  ["/docs", "Documentation"],
  ["/docs/components", "Components"],
  ...FOUNDATION_ITEMS.map((item) => [foundationHref(item.slug), item.label]),
  ...COMPONENT_ITEMS.map((item) => [componentHref(item.slug), item.label]),
  ["/docs/resources", "Resources"],
  ["/docs/registry", "Registry"],
  ["/docs/resources/skills", "Skills"],
  ["/contribute", "Contribute"],
  ["/roadmap", "Roadmap"],
  ["/docs/resources/mcp", "MCP"],
  ["/docs/resources/cli", "CLI Tooling"],
  ["/docs/changelog", "Changelog"],
]);
