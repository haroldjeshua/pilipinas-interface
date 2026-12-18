import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { Badge } from "@/components/ui/badge";
import { LayoutPatterns } from "./layout-patterns";
import { BreakpointPreview } from "./breakpoint-preview";

export const metadata: Metadata = {
  title: "Layout",
};

const PAGE_WIDTHS = [
  { surface: "Docs shell", width: "1232px", use: "The widest container on documentation pages." },
  { surface: "Reading column", width: "880px", use: "Article measure inside the shell. Prose still wraps near 68ch." },
  { surface: "Systems index", width: "1920px", use: "Gallery pages that trade measure for tiles." },
  { surface: "Sidebar rails", width: "240px · 224px", use: "Docs sidebar, then the right rail. Fixed so label columns align." },
  { surface: "Form field", width: "20ch", use: "Sized to the information, not the container. See the LayoutLab specimen on Spacing." },
];

const COMPOSITION = [
  {
    group: "Space",
    do: "Keep related things closer than unrelated ones. Group gaps at least double the gaps inside them; Spacing owns the scale.",
    dont: "Float controls in dead space, or separate by a border what spacing already separates.",
  },
  {
    group: "Alignment",
    do: "Align to the reading start by default; centre only short standalone text. Fewer edges, calmer screen: headings and their content share one margin line. Right-align number columns in tables, headers following their column.",
    dont: "Center a panel against left-set text, or start every row at a different edge.",
  },
  {
    group: "Hierarchy",
    do: "One primary action per screen. Squint at the page: the first thing you notice should be the important thing.",
    dont: "Nest a card in a card in a card, or add in-between sizes that compete with the headline.",
  },
];

export default function LayoutPage() {
  return (
    <DocsArticle
      kicker="Foundation"
      title="Layout"
      lede="Arrangement before decoration. Flow, flex and grid carry the page; spacing separates first, backgrounds second, borders last."
    >
      <h2 id="primitives">Layout primitives</h2>
      <p>
        No layout grid component ships here. Use the platform: normal flow for reading, flex for
        one dimension, grid for two. Registry components add behavior only where a bare element
        is not enough. Toggle the structure guides to see the box behind each pattern.
      </p>
      <LayoutPatterns />
      <p>
        <code>CardGroup</code> arranges record tiles with shared borders. <code>Table</code> owns
        wide, scannable ledgers and scrolls horizontally when needed. <code>ScrollArea</code> is
        for nested overflow with a visible edge hint, not short content. <code>FieldSet</code>
        groups related controls so the group is announced as one unit.
      </p>

      <h2 id="boundaries">Containers and content boundaries</h2>
      <p>
        The docs shell bounds the page at <code>1232px</code> and the reading column at{" "}
        <code>880px</code>; the systems index opens to <code>1920px</code>. These are layout constants
        in the app, not exported tokens. Fixed rails, a 240px sidebar and a 224px right rail,
        keep label columns aligned across rows; a trailing action must not change the width of the
        column it sits in.
      </p>
      <div className="not-typeset my-4 overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center justify-center bg-[var(--surface-0)] p-4">
          <div className="w-full max-w-[720px] rounded-lg border border-neutral-300 bg-[var(--surface-1)] p-3 dark:border-neutral-600">
            <p className="m-0 mb-2 font-mono text-[9px] uppercase tracking-[0.12em] text-neutral-400">
              app shell · max 1232px
            </p>
            <div className="flex gap-2">
              <div className="hidden w-16 shrink-0 rounded border border-dashed border-neutral-300 p-2 font-mono text-[9px] text-neutral-400 sm:block dark:border-neutral-600">
                rail 224px
              </div>
              <div className="min-w-0 flex-1 rounded border border-neutral-300 bg-[var(--surface-3)] p-3 dark:border-neutral-600">
                <p className="m-0 font-mono text-[9px] text-neutral-400">reading column · 880px</p>
                <div className="mt-2 h-2 w-[68%] rounded-sm bg-neutral-200 dark:bg-neutral-700" />
                <div className="mt-1.5 h-2 w-[55%] rounded-sm bg-neutral-200 dark:bg-neutral-700" />
                <p className="m-0 mt-2 font-mono text-[9px] text-neutral-400">measure · ~68ch</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <p>
        Bound prose by measure rather than by pixels: Filipino words run longer than English ones,
        so around 68 characters is the working limit from the{" "}
        <a href="/research/03-typography">multilingual typography research</a>.
      </p>

      <div className="not-typeset my-5 overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
        <div className="border-b border-neutral-200 bg-neutral-50 px-5 py-2 dark:border-neutral-800 dark:bg-neutral-900/40">
          <p className="m-0 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400">
            page widths in this app
          </p>
        </div>
        {PAGE_WIDTHS.map((row) => (
          <div
            key={row.surface}
            className="grid gap-1 border-b border-neutral-200 px-5 py-3 last:border-b-0 md:grid-cols-[170px_130px_1fr] md:items-baseline md:gap-6 dark:border-neutral-800"
          >
            <p className="m-0 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">{row.surface}</p>
            <p className="m-0 font-mono text-[11px] tabular-nums text-neutral-500 dark:text-neutral-400">{row.width}</p>
            <p className="m-0 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">{row.use}</p>
          </div>
        ))}
      </div>
      <p>
        Not everything stretches to fill the screen. Give each surface a limit and centre it, then
        let the platform grid divide what remains: twelve columns on desktop, eight on tablet,
        four on mobile, with gutters that grow with the breakpoint. Starting points: 16px side
        margins on phones, 24px gutters on desktop. This shell runs 24px of margin, growing to
        40px at <code>md</code> and 56px at <code>lg</code>. These are starting points for page
        grids, not a shipped grid component.
      </p>
      <p>
        Single-column forms cap near their longest field. 400 to 560px is the working range, and{" "}
        <a href="/docs/components/dialog">Dialog</a> starts narrow at 400px for a confirmation,
        widening only when the content needs it, to 540px and then 880px. State the width and its
        reason so the next person can change it deliberately.
      </p>

      <h2 id="responsive">Responsive behavior</h2>
      <p>
        Tailwind&apos;s default breakpoints apply: <code>sm</code> 40rem, <code>md</code> 48rem,{" "}
        <code>lg</code> 64rem and <code>xl</code> 80rem. Sidebars appear at <code>lg</code>, the
        secondary rail at <code>xl</code>, and the floating menu takes over below <code>md</code>.
        These are content decisions, not device names: a breakpoint belongs where the content
        stops fitting, and it should be tested on both sides. Step through the frame to see when
        each rail arrives.
      </p>
      <BreakpointPreview />
      <p>Prefer wrapping and stacking to horizontal scroll, except for tables and code.</p>
      <p>
        Mobile is not a shrunk desktop. Below about 600px, move to one column, keep 16px side
        margins, make the primary action full width and cut section spacing roughly in half.
        Inside a component that lives in a rail or panel, respond to its own width with container
        queries (<code>@container</code>) instead of viewport breakpoints; Banner and FieldSet
        already do.
      </p>

      <h2 id="overflow">Overflow, wrapping and truncation</h2>
      <p>
        Prose wraps; <code>.typeset</code> sets <code>overflow-wrap: break-word</code> so long
        Filipino words do not break the column. A <code>Badge</code> trims a long label with an
        ellipsis and keeps its box. Reference numbers stay in grouped monospace and are never
        truncated. When content genuinely exceeds a region, give it a scroll affordance; never
        hide it.
      </p>
      <div className="not-typeset my-4 grid gap-2 rounded-xl border border-neutral-200 p-4 sm:grid-cols-2 dark:border-neutral-800">
        <div className="rounded-lg border border-neutral-200 p-3 dark:border-neutral-800">
          <p className="m-0 font-mono text-[9px] uppercase tracking-[0.12em] text-neutral-400">
            wrapping
          </p>
          <p className="m-0 mt-2 break-words text-[13px] leading-5 text-neutral-700 dark:text-neutral-300">
            Pinagkakatiwalaang transaksyon para sa lahat ng mamamayan.
          </p>
        </div>
        <div className="rounded-lg border border-neutral-200 p-3 dark:border-neutral-800">
          <p className="m-0 font-mono text-[9px] uppercase tracking-[0.12em] text-neutral-400">
            truncation
          </p>
          <div className="mt-2 flex items-center gap-2">
            <Badge color="gray" variant="dot" className="max-w-[9rem]">
              Application under review
            </Badge>
          </div>
          <p className="m-0 mt-2 font-mono text-[10px] tabular-nums text-neutral-500">
            4821 0093 7716 2210
          </p>
        </div>
      </div>
      <p>
        Test with real content at its extremes: a very long name, a one-word title, a missing
        photo, zero items and a thousand. Decide what each extreme does (titles clamp at two
        lines, images hold a fixed ratio) before it ships, because placeholder text is always the
        perfect length and real content never is.
      </p>

      <h2 id="composition">Composition rules</h2>
      <p>
        The rules that keep a surface calm. They hold from a form field to a full page, and they
        apply before any component styling starts.
      </p>
      <div className="not-typeset my-5 flex flex-col gap-6">
        {COMPOSITION.map((row) => (
          <div key={row.group}>
            <p className="m-0 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">{row.group}</p>
            <div className="mt-2 border-l-2 border-neutral-900 py-0.5 pl-3 dark:border-neutral-100">
              <p className="m-0 font-mono text-[9px] uppercase tracking-[0.12em] text-neutral-400">Do</p>
              <p className="m-0 mt-0.5 text-[13px] leading-5 text-neutral-800 dark:text-neutral-200">{row.do}</p>
            </div>
            <div className="mt-2 border-l-2 border-neutral-200 py-0.5 pl-3 dark:border-neutral-800">
              <p className="m-0 font-mono text-[9px] uppercase tracking-[0.12em] text-neutral-400">Don&apos;t</p>
              <p className="m-0 mt-0.5 text-[13px] leading-5 text-neutral-400 line-through">{row.dont}</p>
            </div>
          </div>
        ))}
      </div>

      <h2 id="related">Related</h2>
      <p>
        <a href="/docs/foundations/spacing">Spacing</a> owns the scale these arrangements use.{" "}
        <a href="/docs/foundations/radius">Radius</a> covers nested corners: inner radius equals
        outer radius minus the gap. See <a href="/docs/components/card">Card</a>,{" "}
        <a href="/docs/components/table">Table</a> and{" "}
        <a href="/docs/components/scroll-area">Scroll Area</a> for the components that implement
        these rules, and <a href="/research/01-context">Filipino Digital Context</a> for the device
        and connectivity constraints behind them.
      </p>
    </DocsArticle>
  );
}
