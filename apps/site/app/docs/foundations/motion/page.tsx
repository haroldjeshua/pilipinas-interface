import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { CurveLab } from "./curve-lab";
import { MotionTokens } from "./motion-tokens";
import { MotionBehaviors } from "./motion-behaviors";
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
      <div className="not-typeset my-4 grid gap-2 rounded-xl border border-neutral-200 p-4 sm:grid-cols-2 dark:border-neutral-800">
        {[
          ["Give it a job", "Feedback, spatial continuity, or an explanation of change."],
          ["Restraint is the default", "A public-service form feels certain, not playful."],
          ["Fast and interruptible", "Beats smooth and staged for anything used repeatedly."],
          ["No status animation", "A confirmation reads as final the moment it appears."],
          ["Reduced motion keeps meaning", "Movement drops out; opacity and color stay."],
          ["Under 300ms", "Keep UI motion inside the shared tier scale."],
        ].map(([title, detail]) => (
          <div key={title} className="rounded-lg bg-neutral-50 p-3 dark:bg-neutral-900/40">
            <p className="m-0 text-[12px] font-semibold text-neutral-900 dark:text-neutral-100">{title}</p>
            <p className="m-0 mt-1 text-[11px] leading-4 text-neutral-600 dark:text-neutral-400">{detail}</p>
          </div>
        ))}
      </div>

      <h2 id="curves">Curves</h2>
      <p>
        Three springs cover almost everything. Hover or focus a curve and its dot travels the
        response. Select one to see its token values and a position preview on the same clock.
        Curves are traced from each tier&apos;s duration and bounce using Motion&apos;s own spring
        resolution, so the shape on screen is the shape components ship.
      </p>
      <CurveLab />

      <h2 id="tokens">Timing tokens</h2>
      <p>
        The shared <code>spring</code> object is the source for every Motion component. Each tier
        carries its own exit duration so deferred unmounts stay in step with the animation. Hover
        and press feedback stay in the 100&ndash;160ms range; CSS shape transitions use an explicit
        180ms guard.
      </p>
      <MotionTokens />

      <h2 id="behaviors">Behaviors</h2>
      <p>
        Six jobs, six small demos. Entrances are slightly stronger than exits and neither starts
        from zero scale. Shared layout IDs make one object appear to move; stagger stays between
        30 and 80ms between related rows. Replay them together, or drive each demo with its own toggle.
      </p>
      <MotionBehaviors />

      <h2 id="composition">Overlays and loading</h2>
      <p>
        Overlays and loading compose the tiers above; they do not invent a new timing language.{" "}
        <code>Dialog</code> enters and exits its backdrop and panel with <code>spring.slow</code>,
        holding the portal until the exit finishes. <code>spring.moderate</code> is critically
        damped: it lands without overshoot. <code>Popover</code> and <code>Sheet</code> stay lighter,
        with CSS opacity and transform transitions; reduced motion removes both.
      </p>
      <p>
        Loading motion describes real state. <code>Skeleton</code> pulses while the shape is known,
        <code>Progress</code> moves its fill with a 300ms width transition, and an indeterminate bar
        pulses. None should be faked to imply speed.
      </p>

      <h2 id="appropriateness">Appropriate and inappropriate</h2>
      <div className="not-typeset my-4 grid gap-2 sm:grid-cols-2">
        <div className="rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
          <p className="m-0 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--success)]">Animate</p>
          <ul className="m-0 mt-3 flex list-none flex-col gap-2 p-0 text-[12px] leading-5 text-neutral-600 dark:text-neutral-400">
            <li>A panel opening from its trigger.</li>
            <li>A list reflow after a sort.</li>
            <li>A confirmation of a rare, significant action.</li>
          </ul>
        </div>
        <div className="rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
          <p className="m-0 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--destructive)]">Do not animate</p>
          <ul className="m-0 mt-3 flex list-none flex-col gap-2 p-0 text-[12px] leading-5 text-neutral-600 dark:text-neutral-400">
            <li>A popover scaled from the viewport center.</li>
            <li>Every row of a table during scroll.</li>
            <li>A routine submission, a palette, or a shortcut used hundreds of times.</li>
          </ul>
        </div>
      </div>

      <h2 id="reduced-motion">Reduced motion</h2>
      <p>
        The root <code>MotionConfig</code> is set to <code>reducedMotion=&quot;user&quot;</code>, so
        transform and layout animations drop out when the operating system asks for less motion.
        CSS keeps opacity and color transitions and removes movement from the marquee. A component
        that starts a transform animation checks <code>useReducedMotion()</code> itself and keeps
        only the fade.
      </p>

      <h2 id="try-it">Try it</h2>
      <p>
        Choose a behavior and a tier, then replay. The timeline reads the same spring the components
        read, and the demo follows your device&apos;s reduced-motion setting.
      </p>
      <MotionLab />

      <h2 id="loading">Loading motion</h2>
      <p>
        Loading indicators are functional motion. Keep them restrained: a spinner rotates at a
        steady pace, progress fills with a short width transition, and skeletons pulse only when
        motion is allowed. Under reduced motion the indicator stays visible but static, and the
        meaning comes from the label and the busy state, not the movement. See the{" "}
        <a href="/patterns/loading">Loading pattern</a>.
      </p>

      <h2 id="related">Related</h2>
      <p>
        See <a href="/docs/components/accordion">Accordion</a>,{" "}
        <a href="/docs/components/banner">Banner</a>,{" "}
        <a href="/docs/components/progress">Progress</a>,{" "}
        <a href="/docs/components/skeleton">Skeleton</a>,{" "}
        <a href="/docs/components/spinner">Spinner</a> and{" "}
        <a href="/docs/components/scroll-area">Scroll Area</a> for motion in components,{" "}
        <a href="/docs/foundations/states">States &amp; Feedback</a> for when a state should simply
        appear, and the OP PH <a href="/systems/op-ph/foundations/motion">motion delta</a> for a
        system that deliberately uses less of it.
      </p>
    </DocsArticle>
  );
}
