import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DocsArticle } from "@/components/docs-article";
import { FocusLab } from "./focus-lab";

export const metadata: Metadata = { title: "Accessibility" };

const CONTRAST_FLOORS = [
  { pair: "Normal text", need: "4.5:1", note: "Body copy, labels, help text. AAA is 7:1." },
  { pair: "Large text", need: "3:1", note: "Display and heading sizes (24px+, or 19px bold)." },
  { pair: "UI parts and focus", need: "3:1", note: "Control boundaries, icons that carry meaning, focus rings." },
  { pair: "Status by colour alone", need: "Never", note: "A dot needs its text label beside it. Colour is never the only signal." },
];

export default function AccessibilityPage() {
  return (
    <DocsArticle
      kicker="Foundation"
      title="Accessibility"
      lede="Accessibility is not a checklist added at the end. In this system it falls out of decisions already made: semantic tokens with measured contrast, native elements with working keyboards, visible focus, and motion that asks permission."
    >
      <h2 id="principles">Principles</h2>
      <p>
        Build on native elements first. A real <code>button</code>, <code>input</code> or{" "}
        <code>a</code> brings keyboard behaviour and screen reader semantics for free, which is
        why components preserve them instead of rebuilding controls from divs. State meaning in
        words, not colour alone. Keep focus visible at every step. Let motion drop out when the
        user asks for less of it. Size targets to the surface: dense panels are not touch-first
        screens.
      </p>

      <h2 id="focus">Focus and keyboard</h2>
      <p>
        Every interactive part shows focus with the <code>--focus-ring</code> token. The ring sits
        2px outside its part and takes a radius 2px larger, so pill parts get pill rings and sharp
        parts get sharp ones. Never remove the outline without replacing it. Tab order follows
        visual order. Composite widgets own their arrow-key patterns and say so on their docs
        pages: select and combobox highlight with arrows while the input keeps focus, dialogs trap
        and restore focus, and skip links jump the keyboard past repeated navigation. The docs
        shell itself ships one: press Tab on any docs page and &quot;Skip to content&quot; appears
        first.
      </p>
      <FocusLab />

      <h2 id="contrast">Contrast</h2>
      <p>
        Floors follow WCAG 2.2 and are measured on each surface&apos;s own ground, the same rule
        the Expressions contrast lab applies. The semantic roles in{" "}
        <a href="/docs/foundations/colors">Colors</a> are set against the backgrounds they pair
        with, so a token pair that passes in the foundations passes in components. A scope that
        recolours a fill, such as a brand button under a sector theme, must declare an ink pair
        that clears the same floor.
      </p>
      <div className="not-typeset my-5 overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
        {CONTRAST_FLOORS.map((row) => (
          <div
            key={row.pair}
            className="grid gap-1 border-b border-neutral-200 px-5 py-3 last:border-b-0 md:grid-cols-[200px_90px_1fr] md:items-baseline md:gap-6 dark:border-neutral-800"
          >
            <p className="m-0 text-[13px] font-semibold text-neutral-900 dark:text-neutral-100">{row.pair}</p>
            <p className="m-0 font-mono text-[12px] tabular-nums text-neutral-900 dark:text-neutral-100">{row.need}</p>
            <p className="m-0 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">{row.note}</p>
          </div>
        ))}
      </div>
      <p>
        Measure a live pair in the <a href="/docs/foundations/expressions">Expressions contrast lab</a>,
        or read the evidence in <a href="/research/02-contrast">Research 02</a>.
      </p>

      <h2 id="motion">Motion</h2>
      <p>
        The root <code>MotionConfig</code> honours the operating system setting. Transform and
        layout animation drop out; opacity and colour stay, because they carry state rather than
        decoration. A skeleton stops pulsing outright. A button spinner slows to a 2 second turn
        instead of freezing, since a frozen spinner reads as a hung page. Components that animate
        transforms check <code>useReducedMotion()</code> themselves and keep only the fade. The{" "}
        <a href="/docs/foundations/motion">Motion</a> page demonstrates each tier under both
        settings.
      </p>
      <div className="not-typeset my-5 grid gap-2.5 sm:grid-cols-2">
        <div className="rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
          <div aria-hidden className="h-14 animate-pulse rounded-lg bg-[var(--selected)] motion-reduce:animate-none" />
          <p className="m-0 mt-3 text-[12px] font-medium text-neutral-900 dark:text-neutral-100">Skeleton, full motion</p>
          <p className="m-0 mt-0.5 text-[11px] leading-4 text-neutral-500">
            Pulses while the shape is known. Under reduced motion the pulse stops entirely.
          </p>
        </div>
        <div className="flex flex-col rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
          <div className="flex h-14 items-end">
            <Button loading>Working</Button>
          </div>
          <p className="m-0 mt-3 text-[12px] font-medium text-neutral-900 dark:text-neutral-100">Spinner, reduced motion</p>
          <p className="m-0 mt-0.5 text-[11px] leading-4 text-neutral-500">
            Slows to a 2 second turn instead of stopping. A frozen spinner reads as a hung page.
          </p>
        </div>
      </div>

      <h2 id="targets">Targets and text</h2>
      <p>
        WCAG 2.2 sets a 24px minimum target. Compact controls at 28px clear it on dense surfaces
        and stay mouse-first. Touch layouts use the default 36px step or the 44px touch step from{" "}
        <a href="/docs/foundations/layout">Layout &amp; Spacing</a>. Text size scales the ladder
        by 1.15 or 1.3 through the site-wide preference and scales spacing with it, so larger text
        grows rows instead of clipping them. Browser zoom stays independent and components reflow
        rather than clip.
      </p>

      <h2 id="semantics">Semantics</h2>
      <ul>
        <li>
          <strong>Icon-only controls name the action.</strong> An <code>aria-label</code> says
          &quot;Submit application&quot;, not the glyph it sits on.
        </li>
        <li>
          <strong>Fields wire their help and errors.</strong> <code>Field</code> connects label,
          description and error through <code>aria-describedby</code>, so the error is read with
          the field instead of floating beside it.
        </li>
        <li>
          <strong>Errors are text, not tint.</strong> A red border alone never carries the
          message; the words say what to fix.
        </li>
        <li>
          <strong>Headings keep their order.</strong> One <code>h1</code>, then <code>h2</code> and{" "}
          <code>h3</code> as the document nests, per the Typography ladder.
        </li>
        <li>
          <strong>Status pairs colour with words.</strong> Badges and dots ship with text labels,
          so meaning survives greyscale and colour vision differences.
        </li>
      </ul>

      <h2 id="related">Related</h2>
      <p>
        <a href="/docs/foundations/states">States &amp; Feedback</a> names the conditions a
        component can be in. <a href="/docs/foundations/motion">Motion</a> covers reduced motion
        in depth. <a href="/research/02-contrast">Research 02</a> holds the contrast evidence
        behind the floors above.
      </p>
      <p>
        <Badge color="gray" variant="ghost">
          Living page: component-level keyboard contracts stay on each component page
        </Badge>
      </p>
    </DocsArticle>
  );
}
