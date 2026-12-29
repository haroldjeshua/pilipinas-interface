// Pilipinas Interface — registry build
// Emits public/r/<name>.json items and public/r/registry.json.
//
// Items never reference third-party registries. Every @pilipinas item ships
// against this repo's own copies of the shared runtime (the "core" item), so
// a consumer's install is fully self-contained: no surprise writes from
// fluidfunctionalism.com, and our Keyline context never gets clobbered by
// another registry's icon-context.
//
// Usage:
//   node scripts/build-registry.mjs                  # production URLs (committed artifacts)
//   SITE_URL=http://localhost:3000 node scripts/build-registry.mjs
//     ^ for local smoke tests only — the committed site/r/*.json must be
//     regenerated with the default SITE_URL before committing.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const PUBLIC = resolve(ROOT, "public", "r");
mkdirSync(PUBLIC, { recursive: true });

const SITE_URL = (process.env.SITE_URL ?? "https://pilipinas.harv.computer").replace(/\/$/, "");
const self = (name) => `${SITE_URL}/r/${name}.json`;

function src(rel) { return readFileSync(resolve(ROOT, rel), "utf-8").replace(/\r\n?/g, "\n"); }

// Shared runtime bundled by the "core" item. These are verbatim repo copies —
// never edit them just to fix the registry; fix the source and regenerate.
const SHARED_FILES = [
  { target: "lib/utils.ts", deps: ["clsx", "tailwind-merge"] },
  { target: "lib/springs.ts" },
  { target: "lib/fluid-provider.tsx", deps: ["motion"] },
  { target: "lib/font-weight.ts" },
  { target: "lib/shape-context.tsx" },
  { target: "lib/size-context.tsx" },
  { target: "lib/icon-context.tsx" },
  { target: "lib/icons-keyline.tsx", deps: ["@keyline-icons/react"] },
  { target: "lib/omit.ts" },
  { target: "lib/elevated.tsx" },
  { target: "lib/popup.ts" },
  { target: "lib/overlay-backdrop.ts" },
  { target: "lib/surface-context.tsx" },
  { target: "lib/surface-classes.ts" },
  { target: "lib/type-scale.ts" },
  { target: "lib/key-cap.tsx" },
  { target: "hooks/use-fluid-hover.ts" },
  { target: "hooks/use-merge-split.tsx", deps: ["motion"] },
  { target: "hooks/use-touch-primary.tsx" },
  { target: "hooks/use-keyboard-nav-gate.ts" },
  { target: "hooks/use-popup-exit.ts" },
  { target: "components/fluid-hover-highlight.tsx" },
];

// registry:ui files this repo ships. Each is `components/ui/<name>.tsx`
// in both repo and target, so cross-component `@/components/ui/<name>`
// imports keep resolving for the consumer.
const UI_ITEMS = [
  "button", "input", "input-otp", "textarea", "field", "combobox",
  "scroll-area", "tooltip", "tabs", "dialog", "select", "popover", "progress", "skeleton", "on-this-page", "code-block", "segmented-control",
  "location-selector", "accordion", "badge", "banner",
  "checkbox", "radio-group", "switch", "slider", "file-upload", "calendar", "date-picker", "stepper", "status-tracker",
  "card", "table", "breadcrumb", "alert", "avatar", "empty-state", "pagination", "sheet",
  "provenance-note", "document-meta", "command-menu", "navigation-menu",
  "government-id-input",
  "ph-gov-theme",
];

const ITEMS = [
  {
    name: "core",
    title: "Pilipinas Interface Core",
    description:
      "The shared lib + hook modules every Pilipinas Interface component depends on, copied from the same source. Installed offline; no registry round-trip required once it is in your project.",
    type: "registry:lib",
    dependencies: [
      "motion",
      "@keyline-icons/react",
      "clsx",
      "tailwind-merge",
    ],
    registryDependencies: [],
    files: SHARED_FILES.map(({ target }) => ({
      path: `registry/default/${target}`,
      content: src(target),
      type: "registry:lib",
      target,
    })),
    categories: ["lib"],
  },
  {
    // The global rules every component assumes but no item shipped: text
    // selection tinted by the accent, and one shared focus-visible outline.
    // CSS only, no files. The CLI merges `css` into the consumer stylesheet
    // named in components.json, same as the button keyframes above.
    name: "base-css",
    title: "Base CSS",
    description:
      "The shared base layer: accent-tinted text selection (light and dark) and one global :focus-visible outline. Install once per project alongside your first component.",
    type: "registry:lib",
    dependencies: [],
    registryDependencies: [],
    css: {
      "@layer base": {
        "::selection": {
          "background-color": "color-mix(in oklab, var(--fluid-accent, #6B97FF) 25%, transparent)",
        },
        ".dark ::selection": {
          "background-color": "color-mix(in oklab, var(--fluid-accent, #6B97FF) 40%, transparent)",
        },
        ":focus-visible": {
          outline: "1px solid var(--focus-ring, #6B97FF)",
          "outline-offset": "2px",
          "border-radius": "var(--shape-input-radius, 8px)",
        },
        "a:focus-visible": {
          "border-radius": "2px",
        },
      },
    },
    categories: ["lib"],
  },
  {
    name: "button",
    title: "Button",
    description:
      "Button with variants (primary, secondary, tertiary, ghost, destructive), sizes, loading state and icon slots. Installed source; not a package dependency.",
    type: "registry:ui",
    dependencies: ["motion", "@base-ui/react", "class-variance-authority"],
    registryDependencies: [self("core"), self("spinner")],
    files: [
      { path: "registry/default/ui/button.tsx", content: src("components/ui/button.tsx"), type: "registry:ui", target: "components/ui/button.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "spinner",
    title: "Spinner",
    description:
      "PH-INT Spinner. A restrained circular activity indicator for unknown-duration work. Inherits currentColor, supports sm/default/lg sizes, visible label, decorative mode, and reduced motion. Includes fluid-spinner.tsx as the retained Fluid Functionalism alternative.",
    type: "registry:ui",
    dependencies: [],
    registryDependencies: [self("core")],
    files: [
      { path: "registry/default/ui/spinner.tsx", content: src("components/ui/spinner.tsx"), type: "registry:ui", target: "components/ui/spinner.tsx" },
      { path: "registry/default/ui/fluid-spinner.tsx", content: src("components/ui/fluid-spinner.tsx"), type: "registry:ui", target: "components/ui/fluid-spinner.tsx" },
    ],
    css: {
      "@keyframes spinner-turn": { to: { transform: "rotate(360deg)" } },
      "@keyframes spinner-breathe": {
        "0%, 100%": { "stroke-dasharray": "0.01 49.99", "stroke-dashoffset": "-25" },
        "50%": { "stroke-dasharray": "26 24", "stroke-dashoffset": "-12" },
      },
    },
    categories: ["components"],
  },
  {
    name: "input-otp",
    title: "Input OTP",
    description:
      "One-time code entry as discrete boxes over one controlled string. Typing advances, Backspace retreats, paste distributes, and the first box carries one-time-code autocomplete. The consuming service owns issuance, expiry and resend.",
    type: "registry:ui",
    dependencies: [],
    registryDependencies: [self("core")],
    files: [
      { path: "registry/default/ui/input-otp.tsx", content: src("components/ui/input-otp.tsx"), type: "registry:ui", target: "components/ui/input-otp.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "input",
    title: "Input",
    description:
      "Text input with hover-fill focus state. Use <Field> for label / description / error wiring.",
    type: "registry:ui",
    dependencies: [],
    registryDependencies: [self("core")],
    files: [
      { path: "registry/default/ui/input.tsx", content: src("components/ui/input.tsx"), type: "registry:ui", target: "components/ui/input.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "textarea",
    title: "Textarea",
    description: "Multi-line text field. Use with <Field> for label / description / error wiring.",
    type: "registry:ui",
    dependencies: [],
    registryDependencies: [self("core")],
    files: [
      { path: "registry/default/ui/textarea.tsx", content: src("components/ui/textarea.tsx"), type: "registry:ui", target: "components/ui/textarea.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "field",
    title: "Field",
    description: "Label + control + description/error row with aria-describedby wiring. The building block every form row uses.",
    type: "registry:ui",
    dependencies: [],
    registryDependencies: [self("core")],
    files: [
      { path: "registry/default/ui/field.tsx", content: src("components/ui/field.tsx"), type: "registry:ui", target: "components/ui/field.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "input-group",
    title: "Input Group",
    description:
      "Compose inputs with leading or trailing addons, text, icons, and buttons. Extends Input and Textarea without replacing them.",
    type: "registry:ui",
    dependencies: [],
    registryDependencies: [self("core"), self("button"), self("input"), self("textarea")],
    files: [
      { path: "registry/default/ui/input-group.tsx", content: src("components/ui/input-group.tsx"), type: "registry:ui", target: "components/ui/input-group.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "combobox",
    title: "Combobox",
    description:
      "Type-to-filter field with keyboard highlight, spring open/close and fluid hover. Consumer-injected options.",
    type: "registry:ui",
    dependencies: ["motion", "@base-ui/react", "class-variance-authority"],
    registryDependencies: [self("core"), self("scroll-area")],
    files: [
      { path: "registry/default/ui/combobox.tsx", content: src("components/ui/combobox.tsx"), type: "registry:ui", target: "components/ui/combobox.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "command-menu",
    title: "Command Menu",
    description:
      "An app-wide palette: type to filter grouped actions, arrows to move a fluid highlight, Enter to run. The modal shell comes from Dialog; mount one instance at the root and bind one shortcut.",
    type: "registry:ui",
    dependencies: ["motion"],
    registryDependencies: [self("core"), self("dialog"), self("scroll-area"), self("tabs")],
    files: [
      { path: "registry/default/ui/command-menu.tsx", content: src("components/ui/command-menu.tsx"), type: "registry:ui", target: "components/ui/command-menu.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "navigation-menu",
    title: "Navigation Menu",
    description:
      "A horizontal navigation menu with grouped content in one shared viewport. Built on Base UI NavigationMenu with hover intent, flicker-free switching, Keyline chevrons and shared springs.",
    type: "registry:ui",
    dependencies: ["motion", "@base-ui/react"],
    registryDependencies: [self("core")],
    files: [
      { path: "registry/default/ui/navigation-menu.tsx", content: src("components/ui/navigation-menu.tsx"), type: "registry:ui", target: "components/ui/navigation-menu.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "scroll-area",
    title: "Scroll Area",
    description:
      "Scroll container with overlay scrollbars and a spring-paged thumb, touch-primary aware via useTouchPrimary. Ships the scroll-fade edge utilities and Firefox-thin scrollbar CSS.",
    type: "registry:ui",
    dependencies: ["@base-ui/react"],
    registryDependencies: [self("core")],
    files: [
      { path: "registry/default/ui/scroll-area.tsx", content: src("components/ui/scroll-area.tsx"), type: "registry:ui", target: "components/ui/scroll-area.tsx" },
    ],
    // The component reaches for these utilities when the viewport carries
    // them. They must land in consumer globals.css on install or the fade
    // and the bespoke webkit scrollbar silently degrade.
    css: {
      "@property --sf-start": { syntax: '"<number>"', inherits: "false", "initial-value": "1" },
      "@property --sf-end": { syntax: '"<number>"', inherits: "false", "initial-value": "1" },
      "@keyframes sf-reveal-start": { from: { "--sf-start": "1" }, to: { "--sf-start": "0" } },
      "@keyframes sf-reveal-end": { from: { "--sf-end": "0" }, to: { "--sf-end": "1" } },
      ".scroll-fade, .scroll-fade-x": { "--scroll-fade-size": "48px" },
      "@supports (animation-timeline: scroll())": {
        ".scroll-fade": {
          "mask-image": "linear-gradient(to bottom, rgba(0, 0, 0, var(--sf-start)) 0, #000 var(--scroll-fade-size), #000 calc(100% - var(--scroll-fade-size)), rgba(0, 0, 0, var(--sf-end)) 100%)",
          "-webkit-mask-image": "linear-gradient(to bottom, rgba(0, 0, 0, var(--sf-start)) 0, #000 var(--scroll-fade-size), #000 calc(100% - var(--scroll-fade-size)), rgba(0, 0, 0, var(--sf-end)) 100%)",
          animation: "sf-reveal-start both linear, sf-reveal-end both linear",
          "animation-timeline": "scroll(self), scroll(self)",
          "animation-range-start": "0, calc(100% - var(--scroll-fade-size))",
          "animation-range-end": "var(--scroll-fade-size), 100%",
        },
        ".scroll-fade-x": {
          "mask-image": "linear-gradient(to right, rgba(0, 0, 0, var(--sf-start)) 0, #000 var(--scroll-fade-size), #000 calc(100% - var(--scroll-fade-size)), rgba(0, 0, 0, var(--sf-end)) 100%)",
          "-webkit-mask-image": "linear-gradient(to right, rgba(0, 0, 0, var(--sf-start)) 0, #000 var(--scroll-fade-size), #000 calc(100% - var(--scroll-fade-size)), rgba(0, 0, 0, var(--sf-end)) 100%)",
          animation: "sf-reveal-start both linear, sf-reveal-end both linear",
          "animation-timeline": "scroll(self inline), scroll(self inline)",
          "animation-range-start": "0, calc(100% - var(--scroll-fade-size))",
          "animation-range-end": "var(--scroll-fade-size), 100%",
        },
      },
      "@media (pointer: fine)": {
        "*": {
          "scrollbar-width": "thin",
          "scrollbar-color": "rgb(var(--overlay) / 0.08) transparent",
        },
        "::-webkit-scrollbar": { width: "10px", height: "10px" },
        "::-webkit-scrollbar-track": { background: "transparent" },
        "::-webkit-scrollbar-thumb": {
          "background-color": "rgb(var(--overlay) / 0.08)",
          border: "3px solid transparent",
          "background-clip": "content-box",
          "border-radius": "9999px",
        },
        "::-webkit-scrollbar-thumb:hover": { "background-color": "rgb(var(--overlay) / 0.12)" },
        "::-webkit-scrollbar-thumb:active": { "background-color": "rgb(var(--overlay) / 0.16)" },
      },
    },
    categories: ["components"],
  },
  {
    name: "tooltip",
    title: "Tooltip",
    description:
      "Hover/focus popup with key-cap shortcut row, motion pointer, spring open/close and reduced-motion fallbacks.",
    type: "registry:ui",
    dependencies: ["motion", "@base-ui/react"],
    registryDependencies: [self("core")],
    files: [
      { path: "registry/default/ui/tooltip.tsx", content: src("components/ui/tooltip.tsx"), type: "registry:ui", target: "components/ui/tooltip.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "tabs",
    title: "Tabs",
    description:
      "Tabs with a sliding active pill (spring), fluid hover and keyboard navigation. Sizes via the shared size context.",
    type: "registry:ui",
    dependencies: ["motion", "@base-ui/react"],
    registryDependencies: [self("core")],
    files: [
      { path: "registry/default/ui/tabs.tsx", content: src("components/ui/tabs.tsx"), type: "registry:ui", target: "components/ui/tabs.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "dialog",
    title: "Dialog",
    description:
      "Modal dialog with spring scale-in/out, esc and outside-press close, focus trap and a close button. Composes the Button primitive.",
    type: "registry:ui",
    dependencies: ["motion", "@base-ui/react"],
    registryDependencies: [self("core"), self("button")],
    files: [
      { path: "registry/default/ui/dialog.tsx", content: src("components/ui/dialog.tsx"), type: "registry:ui", target: "components/ui/dialog.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "alert-dialog",
    title: "Alert Dialog",
    description:
      "Modal alert dialog for consequential decisions. Requires an explicit action, with alert-dialog semantics and focus management.",
    type: "registry:ui",
    dependencies: ["motion", "@base-ui/react"],
    registryDependencies: [self("core"), self("button")],
    files: [
      { path: "registry/default/ui/alert-dialog.tsx", content: src("components/ui/alert-dialog.tsx"), type: "registry:ui", target: "components/ui/alert-dialog.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "segmented-control",
    title: "Segmented Control",
    description:
      "A small set of mutually exclusive choices as one strip, with a travelling selected fill and radiogroup keyboard behaviour (roving tabindex, arrow keys select).",
    type: "registry:ui",
    dependencies: [],
    registryDependencies: [self("core")],
    files: [
      { path: "registry/default/ui/segmented-control.tsx", content: src("components/ui/segmented-control.tsx"), type: "registry:ui", target: "components/ui/segmented-control.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "select",
    title: "Select",
    description:
      "Single-select field with typeahead, spring popup, animated checkmark acknowledgment and consumer-injected options.",
    type: "registry:ui",
    dependencies: ["motion", "@base-ui/react", "class-variance-authority"],
    registryDependencies: [self("core"), self("scroll-area")],
    files: [
      { path: "registry/default/ui/select.tsx", content: src("components/ui/select.tsx"), type: "registry:ui", target: "components/ui/select.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "popover",
    title: "Popover",
    description:
      "Anchored surface for secondary content and actions. Base UI positioning, shared surface ladder, radius hierarchy and popup enter/exit choreography.",
    type: "registry:ui",
    dependencies: ["@base-ui/react"],
    registryDependencies: [self("core")],
    files: [
      { path: "registry/default/ui/popover.tsx", content: src("components/ui/popover.tsx"), type: "registry:ui", target: "components/ui/popover.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "progress",
    title: "Progress",
    description:
      "Determinate and indeterminate task progress with an accessible progressbar role, shared accent fill and reduced-motion support.",
    type: "registry:ui",
    dependencies: [],
    registryDependencies: [self("core")],
    files: [
      { path: "registry/default/ui/progress.tsx", content: src("components/ui/progress.tsx"), type: "registry:ui", target: "components/ui/progress.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "skeleton",
    title: "Skeleton",
    description:
      "Non-announced loading placeholders for known layouts, including a text-line composition. Uses the shared surface and shape tokens.",
    type: "registry:ui",
    dependencies: [],
    registryDependencies: [self("core")],
    files: [
      { path: "registry/default/ui/skeleton.tsx", content: src("components/ui/skeleton.tsx"), type: "registry:ui", target: "components/ui/skeleton.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "status-tracker",
    title: "Status Tracker",
    description:
      "A dated, read-only timeline for a submitted application or transaction. Recorded stages render in order with the latest marked current by aria-current; an attention step carries what needs action. The consumer owns stage vocabulary, timestamps and next-step copy.",
    type: "registry:ui",
    dependencies: [],
    registryDependencies: [self("core")],
    files: [
      { path: "registry/default/ui/status-tracker.tsx", content: src("components/ui/status-tracker.tsx"), type: "registry:ui", target: "components/ui/status-tracker.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "stepper",
    title: "Stepper",
    description:
      "Labelled progress for a multi-stage flow. All steps render from the start; completed steps are navigable, the current step carries aria-current, and future steps stay visible but disabled. Optional back/continue controls move through the same controlled callback. The consumer owns stage content, validation and resume.",
    type: "registry:ui",
    dependencies: [],
    registryDependencies: [self("core"), self("button")],
    files: [
      { path: "registry/default/ui/stepper.tsx", content: src("components/ui/stepper.tsx"), type: "registry:ui", target: "components/ui/stepper.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "on-this-page",
    title: "On this page",
    description:
      "Right-rail contents list for long-form pages. Scans h2 and h3 headings in a scope or renders server-known items, with a scroll spy and reduced-motion scrolling.",
    type: "registry:ui",
    dependencies: [],
    registryDependencies: [self("core")],
    files: [
      { path: "registry/default/ui/on-this-page.tsx", content: src("components/ui/on-this-page.tsx"), type: "registry:ui", target: "components/ui/on-this-page.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "file-upload",
    title: "File Upload",
    description:
      "Native file picker with a named file list, consumer-owned validation and determinate progress.",
    type: "registry:ui",
    dependencies: [],
    registryDependencies: [self("core"), self("field"), self("input"), self("button"), self("progress")],
    files: [
      { path: "registry/default/ui/file-upload.tsx", content: src("components/ui/file-upload.tsx"), type: "registry:ui", target: "components/ui/file-upload.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "calendar",
    title: "Calendar",
    description:
      "Month grid for one day or a range with one fluid hover across both months, booked days and keyboard navigation.",
    type: "registry:ui",
    dependencies: ["@daypicker/react", "motion"],
    registryDependencies: [self("core"), self("button"), self("tooltip")],
    files: [
      { path: "registry/default/ui/calendar.tsx", content: src("components/ui/calendar.tsx"), type: "registry:ui", target: "components/ui/calendar.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "sheet",
    title: "Sheet",
    description:
      "Edge-anchored panel on Base UI Drawer with side and inset modes, four backdrop treatments and reduced-motion transitions.",
    type: "registry:ui",
    dependencies: ["@base-ui/react", "motion"],
    registryDependencies: [self("core"), self("button")],
    files: [
      { path: "registry/default/ui/sheet.tsx", content: src("components/ui/sheet.tsx"), type: "registry:ui", target: "components/ui/sheet.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "date-picker",
    title: "Date Picker",
    description:
      "Field or ghost date trigger over the shared Calendar, with typeable dates, clearable values and BCP 47 locale labels.",
    type: "registry:ui",
    dependencies: ["@daypicker/react", "motion"],
    registryDependencies: [self("core"), self("button"), self("popover"), self("calendar"), self("scroll-area")],
    files: [
      { path: "registry/default/ui/date-picker.tsx", content: src("components/ui/date-picker.tsx"), type: "registry:ui", target: "components/ui/date-picker.tsx" },
      { path: "registry/default/ui/date-picker-core.tsx", content: src("components/ui/date-picker-core.tsx"), type: "registry:ui", target: "components/ui/date-picker-core.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "pagination",
    title: "Pagination",
    description:
      "Page navigation with ellipsis collapse, a labelled landmark, page info, go-to and range variants.",
    type: "registry:ui",
    dependencies: [],
    registryDependencies: [self("core"), self("button"), self("input"), self("select")],
    files: [
      { path: "registry/default/ui/pagination.tsx", content: src("components/ui/pagination.tsx"), type: "registry:ui", target: "components/ui/pagination.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "empty-state",
    title: "Empty State",
    description:
      "A standalone empty condition with a title, explanation and one next action, drawn from the shared icon slot map and shape tokens.",
    type: "registry:ui",
    dependencies: [],
    registryDependencies: [self("core")],
    files: [
      { path: "registry/default/ui/empty-state.tsx", content: src("components/ui/empty-state.tsx"), type: "registry:ui", target: "components/ui/empty-state.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "slider",
    title: "Slider",
    description:
      "Animated slider with a spring-snapped thumb, step pips, compact scrubber, range mode and Base UI keyboard support.",
    type: "registry:ui",
    dependencies: ["motion", "@base-ui/react"],
    registryDependencies: [self("core")],
    files: [
      { path: "registry/default/ui/slider.tsx", content: src("components/ui/slider.tsx"), type: "registry:ui", target: "components/ui/slider.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "code-block",
    title: "Code Block",
    description:
      "Code/output surface with language label and a copy button that composes Button + Tooltip, scrolling through ScrollArea.",
    type: "registry:ui",
    dependencies: ["motion", "sugar-high"],
    registryDependencies: [self("core"), self("button"), self("tooltip"), self("scroll-area")],
    files: [
      { path: "registry/default/ui/code-block.tsx", content: src("components/ui/code-block.tsx"), type: "registry:ui", target: "components/ui/code-block.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "location-selector",
    title: "Location Selector",
    description:
      "PSGC-aware cascading address input: region, province, city/municipality, barangay. Consumer-injected PSA data; nothing below region level is bundled.",
    type: "registry:ui",
    dependencies: [],
    registryDependencies: [self("core"), self("combobox")],
    files: [
      { path: "registry/default/ui/location-selector.tsx", content: src("components/ui/location-selector.tsx"), type: "registry:ui", target: "components/ui/location-selector.tsx" },
      { path: "registry/default/lib/psgc-regions.ts", content: src("lib/psgc-regions.ts"), type: "registry:lib", target: "lib/psgc-regions.ts" },
    ],
    categories: ["patterns"],
  },
  {
    name: "alert",
    title: "Alert",
    description:
      "Inline callout with variant-driven roles: warning and destructive announce as alert, default and success as status. Composes with an icon, title and description.",
    type: "registry:ui",
    dependencies: [],
    registryDependencies: [self("core")],
    files: [
      { path: "registry/default/ui/alert.tsx", content: src("components/ui/alert.tsx"), type: "registry:ui", target: "components/ui/alert.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "avatar",
    title: "Avatar",
    description:
      "Identity mark with image, initials or icon fallback, plus a stacked group with +N overflow. Sizes and shape follow shared tokens.",
    type: "registry:ui",
    dependencies: [],
    registryDependencies: [self("core")],
    files: [
      { path: "registry/default/ui/avatar.tsx", content: src("components/ui/avatar.tsx"), type: "registry:ui", target: "components/ui/avatar.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "accordion",
    title: "Accordion",
    description:
      "Collapsible accordion with animated height transitions, spring-animated chevron, fluid hover in grouped mode. FAQ-grade behavior for public-service pages.",
    type: "registry:ui",
    dependencies: ["motion", "@base-ui/react"],
    registryDependencies: [self("core")],
    files: [
      { path: "registry/default/ui/accordion.tsx", content: src("components/ui/accordion.tsx"), type: "registry:ui", target: "components/ui/accordion.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "badge",
    title: "Badge",
    description:
      "Compact status label with variants for info/success/warning/destructive neutrals, and queued/in-progress/resolved status pairs for public-service trackers.",
    type: "registry:ui",
    dependencies: ["class-variance-authority"],
    registryDependencies: [self("core")],
    files: [
      { path: "registry/default/ui/badge.tsx", content: src("components/ui/badge.tsx"), type: "registry:ui", target: "components/ui/badge.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "banner",
    title: "Banner",
    description:
      "Full-width citizen notice bar: info/warning/success variants with an action slot (renders a link or button). Critical-tuned by research 02 for Philippine outdoor contrast.",
    type: "registry:ui",
    dependencies: ["motion"],
    registryDependencies: [self("core"), self("button")],
    files: [
      { path: "registry/default/ui/banner.tsx", content: src("components/ui/banner.tsx"), type: "registry:ui", target: "components/ui/banner.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "checkbox",
    title: "Checkbox",
    description:
      "Checkbox with spring breathe/draw-in on check, hover fill, size variants, base-ui primitive. Built for government intake checklists and consent rows.",
    type: "registry:ui",
    dependencies: ["motion", "@base-ui/react"],
    registryDependencies: [self("core")],
    files: [
      { path: "registry/default/ui/checkbox.tsx", content: src("components/ui/checkbox.tsx"), type: "registry:ui", target: "components/ui/checkbox.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "radio-group",
    title: "Radio Group",
    description:
      "Radio with spring row highlight (fluid hover), keyboard-first, size variants. Single-select choices with long labels stay thumb-friendly.",
    type: "registry:ui",
    dependencies: ["motion", "@base-ui/react"],
    registryDependencies: [self("core")],
    files: [
      { path: "registry/default/ui/radio-group.tsx", content: src("components/ui/radio-group.tsx"), type: "registry:ui", target: "components/ui/radio-group.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "switch",
    title: "Switch",
    description:
      "Toggle switch with spring overshoot on engage, hover, off/on state colors. Enrollment/feature/consent toggles, no dependency beyond base-ui.",
    type: "registry:ui",
    dependencies: ["motion", "@base-ui/react"],
    registryDependencies: [self("core")],
    files: [
      { path: "registry/default/ui/switch.tsx", content: src("components/ui/switch.tsx"), type: "registry:ui", target: "components/ui/switch.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "card",
    title: "Card",
    description:
      "Surface card with header/body/footer slots, fluid hover optional, built on the elevated surface ladder. Dashboard tiles and result panels.",
    type: "registry:ui",
    dependencies: [],
    registryDependencies: [self("core")],
    files: [
      { path: "registry/default/ui/card.tsx", content: src("components/ui/card.tsx"), type: "registry:ui", target: "components/ui/card.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "table",
    title: "Table",
    description:
      "Data table with fluid hover rows, sortable headers, size ladder, portal dropdowns for row actions. Tables for applicants, requests, payouts.",
    type: "registry:ui",
    dependencies: [],
    registryDependencies: [self("core")],
    files: [
      { path: "registry/default/ui/table.tsx", content: src("components/ui/table.tsx"), type: "registry:ui", target: "components/ui/table.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "ph-gov-theme",
    title: "PH-GOV expression",
    description:
      "Status, trust and urgency semantics for Philippine public-service surfaces: verified, pending, unverified, official; urgent critical/high/medium/low classes for typhoon/disaster comms. Opt-in theme; contrast-calibrated with research note 02. Not a re-skin.",
    type: "registry:theme",
    dependencies: [],
    registryDependencies: [],
    cssVars: {
      theme: {
        "color-ph-status-info": "var(--ph-status-info)",
        "color-ph-status-info-bg": "var(--ph-status-info-bg)",
        "color-ph-status-success": "var(--ph-status-success)",
        "color-ph-status-success-bg": "var(--ph-status-success-bg)",
        "color-ph-status-warning": "var(--ph-status-warning)",
        "color-ph-status-warning-bg": "var(--ph-status-warning-bg)",
        "color-ph-status-error": "var(--ph-status-error)",
        "color-ph-status-error-bg": "var(--ph-status-error-bg)",
        "color-ph-trust-verified": "var(--ph-trust-verified)",
        "color-ph-trust-pending": "var(--ph-trust-pending)",
        "color-ph-trust-unverified": "var(--ph-trust-unverified)",
        "color-ph-trust-official": "var(--ph-trust-official)",
        "color-ph-urgent-critical": "var(--ph-urgent-critical)",
        "color-ph-urgent-high": "var(--ph-urgent-high)",
        "color-ph-urgent-medium": "var(--ph-urgent-medium)",
        "color-ph-urgent-low": "var(--ph-urgent-low)",
      },
      light: {
        "ph-status-info": "oklch(0.469 0.172 258)",
        "ph-status-info-bg": "oklch(0.953 0.021 262)",
        "ph-status-success": "oklch(0.519 0.135 149)",
        "ph-status-success-bg": "oklch(0.961 0.022 160)",
        "ph-status-warning": "oklch(0.628 0.133 74)",
        "ph-status-warning-bg": "oklch(0.976 0.031 93)",
        "ph-status-error": "oklch(0.506 0.188 22)",
        "ph-status-error-bg": "oklch(0.948 0.023 11)",
        "ph-trust-verified": "oklch(0.519 0.135 149)",
        "ph-trust-verified-bg": "oklch(0.961 0.022 160)",
        "ph-trust-pending": "oklch(0.628 0.133 74)",
        "ph-trust-pending-bg": "oklch(0.976 0.031 93)",
        "ph-trust-unverified": "oklch(0.580 0.000 90)",
        "ph-trust-unverified-bg": "oklch(0.922 0.000 90)",
        "ph-trust-official": "oklch(0.376 0.183 263)",
        "ph-trust-official-bg": "oklch(0.953 0.021 262)",
        "ph-urgent-critical": "oklch(0.506 0.188 22)",
        "ph-urgent-critical-bg": "oklch(0.948 0.023 11)",
        "ph-urgent-high": "oklch(0.614 0.173 46)",
        "ph-urgent-high-bg": "oklch(0.963 0.027 69)",
        "ph-urgent-medium": "oklch(0.628 0.133 74)",
        "ph-urgent-medium-bg": "oklch(0.976 0.031 93)",
        "ph-urgent-low": "oklch(0.469 0.172 258)",
        "ph-urgent-low-bg": "oklch(0.953 0.021 262)",
      },
      dark: {
        "ph-status-info": "oklch(0.706 0.153 262)",
        "ph-status-info-bg": "rgba(0, 85, 184, 0.15)",
        "ph-status-success": "oklch(0.762 0.206 147)",
        "ph-status-success-bg": "rgba(26, 125, 58, 0.15)",
        "ph-status-warning": "oklch(0.803 0.165 84)",
        "ph-status-warning-bg": "rgba(184, 122, 0, 0.15)",
        "ph-status-error": "oklch(0.675 0.213 21)",
        "ph-status-error-bg": "rgba(184, 28, 46, 0.15)",
        "ph-trust-verified": "oklch(0.762 0.206 147)",
        "ph-trust-verified-bg": "rgba(26, 125, 58, 0.15)",
        "ph-trust-pending": "oklch(0.803 0.165 84)",
        "ph-trust-pending-bg": "rgba(184, 122, 0, 0.15)",
        "ph-trust-unverified": "oklch(0.600 0.000 90)",
        "ph-trust-unverified-bg": "rgba(90, 90, 90, 0.15)",
        "ph-trust-official": "oklch(0.706 0.153 262)",
        "ph-trust-official-bg": "rgba(0, 85, 184, 0.15)",
        "ph-urgent-critical": "oklch(0.675 0.213 21)",
        "ph-urgent-critical-bg": "rgba(184, 28, 46, 0.15)",
        "ph-urgent-high": "oklch(0.750 0.167 51)",
        "ph-urgent-high-bg": "rgba(212, 90, 0, 0.15)",
        "ph-urgent-medium": "oklch(0.803 0.165 84)",
        "ph-urgent-medium-bg": "rgba(184, 122, 0, 0.15)",
        "ph-urgent-low": "oklch(0.706 0.153 262)",
        "ph-urgent-low-bg": "rgba(0, 85, 184, 0.15)",
      },
    },
    categories: ["themes"],
  },
  {
    name: "government-id-input",
    title: "Government ID Input",
    description:
      "Philippine government ID input with inline format validation: UMID, PhilHealth, SSS, GSIS, PRC, DFA passport, LTO driver's license, Postal, PhilSys. Consumer-injected type list, Filipino-first labels, aria-wired format hints.",
    type: "registry:ui",
    dependencies: [],
    registryDependencies: [self("core"), self("select"), self("input"), self("field")],
    files: [
      { path: "registry/default/ui/government-id-input.tsx", content: src("components/ui/government-id-input.tsx"), type: "registry:ui", target: "components/ui/government-id-input.tsx" },
    ],
    categories: ["patterns"],
  },
  {
    name: "provenance-note",
    title: "Provenance Note",
    description:
      "A fixed label marking nearby content as a summary, illustration or sample, with its authoritative source attached. Prevents a summary of an official document from being read as the record itself.",
    type: "registry:ui",
    dependencies: [],
    registryDependencies: [self("core")],
    files: [
      { path: "registry/default/ui/provenance-note.tsx", content: src("components/ui/provenance-note.tsx"), type: "registry:ui", target: "components/ui/provenance-note.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "document-meta",
    title: "Document Meta",
    description:
      "A document identity block as definition rows: type, number, series, signed date, issuing office and source. Fields are data; omit any field the source does not publish.",
    type: "registry:ui",
    dependencies: [],
    registryDependencies: [self("core")],
    files: [
      { path: "registry/default/ui/document-meta.tsx", content: src("components/ui/document-meta.tsx"), type: "registry:ui", target: "components/ui/document-meta.tsx" },
    ],
    categories: ["components"],
  },
  {
    name: "breadcrumb",
    title: "Breadcrumb",
    description:
      "Breadcrumb trail with overflow collapse and tooltip on truncated segments. Admin/records navigators without fixing breadcrumb art each time.",
    type: "registry:ui",
    dependencies: ["motion"],
    registryDependencies: [self("core"), self("tooltip")],
    files: [
      { path: "registry/default/ui/breadcrumb.tsx", content: src("components/ui/breadcrumb.tsx"), type: "registry:ui", target: "components/ui/breadcrumb.tsx" },
    ],
    categories: ["components"],
  },
];

// Guard: nothing may reach back out to a third-party registry.
for (const item of ITEMS) {
  for (const dep of item.registryDependencies ?? []) {
    if (!dep.startsWith(SITE_URL)) {
      throw new Error(`${item.name}: registryDependency "${dep}" does not point at ${SITE_URL}`);
    }
  }
}

// Guard: every embedded UI item must exist on disk in this repo.
const missing = UI_ITEMS.filter((name) => !ITEMS.some((item) => item.name === name));
if (missing.length > 0) {
  throw new Error(`missing registry items: ${missing.join(", ")}`);
}

for (const item of ITEMS) {
  const file = resolve(PUBLIC, `${item.name}.json`);
  writeFileSync(file, JSON.stringify(item, null, 2) + "\n");
}

const index = {
  "$schema": "https://ui.shadcn.com/schema/registry.json",
  name: "pilipinas-interface",
  homepage: "https://pilipinas.harv.computer",
  items: ITEMS.map(({ name, title, description, type, dependencies, registryDependencies, categories }) => ({
    name, title, description, type, dependencies, registryDependencies, categories,
  })),
};
writeFileSync(resolve(PUBLIC, "registry.json"), JSON.stringify(index, null, 2) + "\n");

console.log(`Wrote ${ITEMS.length} items to public/r/ (registryDependencies -> ${SITE_URL})`);
