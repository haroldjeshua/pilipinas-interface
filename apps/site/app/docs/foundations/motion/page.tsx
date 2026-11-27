import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { MotionLab } from "./motion-lab";

export const metadata: Metadata = {
  title: "Motion & Transitions",
};

export default function MotionPage() {
  return (
    <DocsArticle
      kicker="Foundation"
      title="Motion & Transitions"
      lede="Motion confirms, locates and explains. It never asks for attention on behalf of a form, and it is never the only way to understand a state."
    >
      <h2 id="principles">Principles</h2>
      <ul>
        <li>Give motion a job: feedback, spatial continuity, or explaining a change.</li>
        <li>Restraint is the default. A public-service form should feel certain, not playful.</li>
        <li>Fast and interruptible beats smooth and staged for anything used repeatedly.</li>
        <li>Do not animate a status change. A confirmation should read as final the moment it appears.</li>
        <li>Reduced motion removes movement, not meaning: opacity and color cues remain.</li>
      </ul>

      <h2 id="tokens">Timing tokens</h2>
      <p>
        The shared <code>spring</code> object is the source for Motion components. Each tier carries
        its own exit duration so deferred unmounts stay in step with the animation.
      </p>
      <div className="not-typeset my-4 scroll-fade-x overflow-x-auto rounded-lg border border-neutral-200 dark:border-neutral-800">
        <table className="w-full text-left text-[12px]">
          <thead>
            <tr className="text-neutral-500">
              <th className="px-3 py-2 font-medium">Tier</th>
              <th className="px-3 py-2 font-medium">Enter</th>
              <th className="px-3 py-2 font-medium">Exit</th>
              <th className="px-3 py-2 font-medium">Bounce</th>
              <th className="px-3 py-2 font-medium">Typical use</th>
            </tr>
          </thead>
          <tbody className="align-top">
            <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="px-3 py-2 font-mono">fast</td><td className="px-3 py-2 tabular-nums">80ms</td><td className="px-3 py-2 tabular-nums">60ms</td><td className="px-3 py-2 tabular-nums">0</td><td className="px-3 py-2">Highlights, selection fills, active pills</td></tr>
            <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="px-3 py-2 font-mono">moderate</td><td className="px-3 py-2 tabular-nums">160ms</td><td className="px-3 py-2 tabular-nums">120ms</td><td className="px-3 py-2 tabular-nums">0</td><td className="px-3 py-2">Popovers, panels, small reveals</td></tr>
            <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="px-3 py-2 font-mono">slow</td><td className="px-3 py-2 tabular-nums">240ms</td><td className="px-3 py-2 tabular-nums">160ms</td><td className="px-3 py-2 tabular-nums">0.12</td><td className="px-3 py-2">Rare, deliberate accents such as a drag settle</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        CSS transitions use an explicit 180ms guard on <code>border-radius</code>,{" "}
        <code>background-color</code>, <code>color</code>, <code>border-color</code>,{" "}
        <code>fill</code> and <code>stroke</code> when the shape or appearance changes. Hover and
        press feedback stay in the 100&ndash;160ms range. Keep UI motion under 300ms.
      </p>

      <h2 id="behaviors">Behaviors</h2>
      <ul>
        <li><strong>Enter and exit</strong> use <code>AnimatePresence</code>. Entrances are slightly stronger than exits; neither starts from zero scale.</li>
        <li><strong>Continuity</strong> uses shared layout IDs, such as the sliding pill in the navigation, so the same object appears to move between places.</li>
        <li><strong>Press feedback</strong> compresses a button by one pixel or scales it to 0.96. It never shifts surrounding layout.</li>
        <li><strong>Reveal</strong> animates height or opacity in <code>Accordion</code>; a <code>Banner</code> collapses its height on dismiss instead of unmounting abruptly.</li>
        <li><strong>Crossfades</strong> between two strings can use a 2px blur so the eye reads one change rather than two objects.</li>
        <li><strong>Stagger</strong> is 30&ndash;80ms between related rows when several enter together.</li>
      </ul>

      <h2 id="composition">Overlays and loading</h2>
      <p>
        Overlays and loading states compose the tiers above; they do not invent a new timing
        language. <code>Dialog</code> enters and exits its backdrop and panel with{" "}
        <code>spring.slow</code>. A close holds the portal mounted until the exit finishes, with a
        fallback timer derived from the tier's exit duration. That is why a dialog never snaps shut
        when the tab is throttled.
      </p>
      <p>
        <code>spring.moderate</code> is critically damped: it lands without overshoot. The tier is
        intended for short travel and panels that must settle precisely. <code>Popover</code> stays
        lighter, using a short CSS opacity and transform transition rather than a spring.
        <code>Sheet</code> follows the same CSS route: its panel transitions with a 240ms eased
        transform and a 160ms backdrop fade, and the transform tracks the drag through the
        primitive&apos;s swipe variables. Reduced motion removes both transitions. It shares the
        overlay vocabulary with Dialog but renders its own backdrop, so no second motion primitive
        is needed.
      </p>
      <p>
        Loading motion describes real state. <code>Skeleton</code> pulses while the shape is known
        and stops under reduced motion. <code>Progress</code> moves its fill with a 300ms width
        transition, the upper bound of the UI range; an indeterminate bar pulses and stops under
        reduced motion. <code>Banner</code> composes tiers for its height collapse instead of
        adding a separate timing value. None of these states should be faked to imply speed, and a
        loading delay is not a reason to add a splash screen to an informational page.
      </p>

      <h2 id="appropriateness">Appropriate and inappropriate</h2>
      <ul>
        <li>Animate a panel opening from its trigger; do not scale a popover from the viewport center.</li>
        <li>Animate a list reflow after a sort; do not animate every row of a table during scroll.</li>
        <li>Animate a confirmation of a rare, significant action; do not celebrate a routine submission.</li>
        <li>Do not animate command palette open or close, keyboard shortcuts, or anything used hundreds of times a day.</li>
        <li>Do not use a spring for a status that must read as committed.</li>
      </ul>

      <h2 id="reduced-motion">Reduced motion</h2>
      <p>
        The root <code>MotionConfig</code> is set to <code>reducedMotion=&quot;user&quot;</code>, so
        transform and layout animations drop out when the operating system asks for less motion.
        CSS keeps opacity and color transitions and removes movement from the marquee. A component
        that starts a transform animation must check <code>useReducedMotion()</code> itself and keep
        only the fade.
      </p>

      <h2 id="try-it">Try it</h2>
      <p>
        Replay a reveal or a text swap. The demo uses the moderate spring and reads the reduced
        motion setting from your device.
      </p>
      <MotionLab />

      <h2 id="related">Related</h2>
      <p>
        See <a href="/docs/components/accordion">Accordion</a>,{" "}
        <a href="/docs/components/banner">Banner</a>,{" "}
        <a href="/docs/components/progress">Progress</a>,{" "}
        <a href="/docs/components/skeleton">Skeleton</a> and{" "}
        <a href="/docs/components/scroll-area">Scroll Area</a> for motion in components,{" "}
        <a href="/docs/foundations/states">States &amp; Feedback</a> for when a state should simply
        appear, and the PhilSys <a href="/systems/philsys/foundations/motion">motion delta</a> for a
        system that deliberately uses less of it.
      </p>
    </DocsArticle>
  );
}
