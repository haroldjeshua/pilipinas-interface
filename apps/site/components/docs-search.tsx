"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CommandMenu,
  CommandMenuDialog,
  CommandMenuInput,
  CommandMenuList,
  CommandMenuEmpty,
  CommandMenuFooter,
  type CommandMenuItemData,
} from "@/components/ui/command-menu";
import { useIcons } from "@/lib/icon-context";
import { KeyCaps } from "@/lib/key-cap";

const pages: readonly CommandMenuItemData[] = [
  { value: "/", label: "Home", description: "Overview and highlights", group: "Pages", keywords: ["home", "overview", "landing"] },
  { value: "/docs", label: "Overview", description: "Documentation catalog", group: "Pages", keywords: ["index", "catalog"] },
  { value: "/docs/get-started", label: "Get Started", description: "Install the CLI and your first component", group: "Foundation", keywords: ["install", "shadcn", "setup"] },
  { value: "/docs/colors", label: "Colors", description: "Surface and interaction palette", group: "Foundation", keywords: ["color", "palette", "surfaces"] },
  { value: "/docs/typography", label: "Typography", description: "Display, text and mono roles", group: "Foundation", keywords: ["fonts", "type", "scale"] },
  { value: "/docs/foundations/expressions", label: "Expressions", description: "Opt-in PH-GOV theme layer; never the default", group: "Foundation", keywords: ["theme", "tokens", "ph-gov", "sector", "expression"] },
  { value: "/docs/icons", label: "Icons", description: "HugeIcons slot map", group: "Foundation", keywords: ["icons", "glyphs"] },
  { value: "/docs/components/accordion", label: "Accordion", description: "Progressive disclosure FAQ", group: "Components", keywords: ["faq", "collapse", "question"] },
  { value: "/docs/components/badge", label: "Badge", description: "Status label with color and dot variants", group: "Components", keywords: ["status", "tag", "pill"] },
  { value: "/docs/components/banner", label: "Banner", description: "Citizen advisory bar with action slot", group: "Components", keywords: ["advisory", "alert", "notice"] },
  { value: "/docs/components/breadcrumb", label: "Breadcrumb", description: "Overflow-collapsing trail, tooltip on hidden segments", group: "Components", keywords: ["trail", "path", "navigation"] },
  { value: "/docs/components/card", label: "Card", description: "One shape for dashboard tiles and records", group: "Components", keywords: ["tile", "surface", "record"] },
  { value: "/docs/components/table", label: "Table", description: "Applicant ledger, dense by default", group: "Components", keywords: ["ledger", "rows", "sort"] },
  { value: "/docs/components/checkbox", label: "Checkbox", description: "Requirements checklists and consent rows", group: "Components", keywords: ["consent", "check", "checklist"] },
  { value: "/docs/components/scroll-area", label: "Scroll Area", description: "Bespoke shape-system scrollbar; scroll-fade edges", group: "Components", keywords: ["scroll", "scrollbar", "overflow", "fade"] },
  { value: "/docs/components/radio-group", label: "Radio Group", description: "Single-select long-label rows", group: "Components", keywords: ["radio", "choice", "select-one"] },
  { value: "/docs/components/switch", label: "Switch", description: "Boolean consent and preference toggles", group: "Components", keywords: ["toggle", "consent", "preference"] },
  { value: "/docs/components/button", label: "Button", description: "Variants, sizes, press behavior", group: "Components", keywords: ["cta", "action"] },
  { value: "/docs/components/field", label: "Text Field", description: "Label, helper, error contract", group: "Components", keywords: ["input", "form", "label"] },
  { value: "/docs/components/combobox", label: "Combobox", description: "Type to filter, keyboard highlight", group: "Components", keywords: ["filter", "select", "search"] },
  { value: "/docs/registry", label: "Registry", description: "shadcn-compatible install", group: "Resources", keywords: ["registry", "shadcn", "install"] },
  { value: "/docs/resources", label: "Resources", description: "Distribution, upstream, where the project is headed", group: "Resources", keywords: ["resources", "upstream", "roadmap", "contributing"] },
  { value: "/systems", label: "Systems", description: "Proposed design directions for citizen-facing Philippine systems", group: "Pages", keywords: ["systems", "themes", "sector", "philsys", "philhealth", "pagibig", "lto", "dfa", "dswd"] },
  { value: "/systems/pilipinas-gov", label: "pilipinas.gov", description: "The national portal — first implementation, under construction", group: "Systems", keywords: ["pilipinas.gov", "national portal", "ph-gov", "implementation", "first"] },
  { value: "/systems/philsys", label: "PhilSys", description: "National ID dossier — card stock, seal ink, bayad gold", group: "Systems", keywords: ["national id", "ephilid", "psa", "ra 11055"] },
  { value: "/systems/philhealth", label: "PhilHealth", description: "Clinical calm for contributions and claims", group: "Systems", keywords: ["health", "claims", "coverage", "ra 11223"] },
  { value: "/systems/pagibig", label: "Pag-IBIG Fund", description: "Aspirational homeward-bound savings and housing", group: "Systems", keywords: ["hdMF", "housing", "loan", "ra 9679"] },
  { value: "/systems/lto", label: "LTO", description: "Glanceable, colorblind-safe driver bureaucracy", group: "Systems", keywords: ["driver", "vehicle", "registration", "ra 4136"] },
  { value: "/systems/dfa", label: "DFA", description: "Passport appointments handled like hospitality", group: "Systems", keywords: ["passport", "appointment", "ra 8239"] },
  { value: "/systems/dswd", label: "DSWD", description: "Benefits, not charity — plain words, high contrast", group: "Systems", keywords: ["4ps", "listahanan", "ra 11310", "social"] },
  { value: "/research", label: "Research", description: "Pulled notes on Philippine audience and constraints", group: "Research", keywords: ["research", "evidence", "audience"] },
  { value: "/research/01-context", label: "01 · Filipino Digital Context", description: "Budget Android, variable LTE, data costs", group: "Research", keywords: ["devices", "network", "data"] },
  { value: "/research/02-contrast", label: "02 · Color & Contrast", description: "Outdoor contrast floors beyond WCAG minimums", group: "Research", keywords: ["contrast", "outdoor", "legibility"] },
  { value: "/research/03-typography", label: "03 · Typography", description: "Filipino word length drives measure and leading", group: "Research", keywords: ["typography", "type", "measure"] },
  { value: "/research/04-psgc", label: "04 · PSGC", description: "PSGC mechanics and their common failure modes", group: "Research", keywords: ["psgc", "address", "geographic", "barangay"] },
  { value: "/research/05-service-flows", label: "05 · Service Flow UX", description: "Five stages, save-and-resume, no trapping wizards", group: "Research", keywords: ["patterns", "flow", "wizard", "service"] },
  { value: "/implementation", label: "Implementations", description: "Worked examples built on the registry", group: "Pages", keywords: ["implementation", "example", "showcase", "gallery"] },
  { value: "/implementation/scholarship-application", label: "Scholarship Application", description: "Barangay scholarship flow, composed from the registry", group: "Pages", keywords: ["scholarship", "implementation", "form", "application", "example"] },
  { value: "/patterns", label: "Patterns", description: "PSGC location selector and friends", group: "Patterns", keywords: ["patterns", "psgc", "address"] },
  { value: "/patterns/government-id-input", label: "Government ID Input", description: "PH government ID type select + inline format validation", group: "Patterns", keywords: ["id", "government", "umid", "sss", "philhealth", "validation"] },
  { value: "/patterns/ph-address-input", label: "Location Selector", description: "PSGC cascading address input", group: "Patterns", keywords: ["psgc", "address", "barangay", "location", "cascade"] },
];

export function DocsSearch() {
  const router = useRouter();
  const icons = useIcons();
  const SearchIcon = icons.search;
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search the docs"
        className="flex h-8 w-full items-center justify-between rounded-md border border-neutral-200 bg-neutral-50 px-2 text-[12px] text-neutral-500 transition-colors hover:bg-neutral-100 focus-visible:outline-none dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-400 dark:hover:bg-neutral-800"
      >
        <span className="flex items-center gap-2">
          <SearchIcon size={13} strokeWidth={1.5} aria-hidden />
          Search
        </span>
        <KeyCaps keys="⌘+K" />
      </button>
      <CommandMenuDialog
        open={open}
        onOpenChange={setOpen}
        shortcut="mod+k"
        title="Search"
        description="Jump to any page in the documentation"
      >
        <CommandMenu
          items={pages}
          onSelect={(item) => router.push(item.value)}
        >
          <CommandMenuInput placeholder="Search the docs…" />
          <CommandMenuEmpty>No page matches that.</CommandMenuEmpty>
          <CommandMenuList />
          <CommandMenuFooter />
        </CommandMenu>
      </CommandMenuDialog>
    </>
  );
}
