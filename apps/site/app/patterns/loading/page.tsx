import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUTurnLeft } from "@keyline-icons/react";
import { DocsArticle } from "@/components/docs-article";
import { ComponentSpecimen } from "@/components/component-article";
import {
  ButtonLoadingDemo,
  InlineLoadingDemo,
  ProgressDemo,
  SectionLoadingDemo,
  SkeletonCompositionDemo,
} from "./demo";

export const metadata: Metadata = {
  title: "Loading",
};

export default function LoadingPatternPage() {
  return (
    <DocsArticle
      kicker={
        <Link
          href="/patterns"
          className="group inline-flex items-center gap-2 text-[13px] text-neutral-500 outline-none transition-colors hover:text-neutral-900 focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:text-neutral-400 dark:hover:text-neutral-100"
        >
          <ArrowUTurnLeft className="size-3.5" aria-hidden />
          <span>Back to patterns</span>
        </Link>
      }
      title="Loading"
      lede="How Pilipinas-Interface communicates work in progress. A shared language for states, indicators, and compositions."
    >
      <p>
        Loading should reassure people that something is happening, not make them watch
        something happen. Show the interface as early as possible, keep existing content
        visible during background updates, and give a clear next step when work finishes or
        fails.
      </p>

      <h2 id="state">Loading is a state</h2>
      <p>
        Loading is an interface condition: the result is not ready yet. A spinner, a progress
        bar, and a skeleton are ways to show that condition. They are not the state itself.
        See <Link href="/docs/foundations/states">States &amp; Feedback</Link> for the full
        state model.
      </p>

      <h2 id="choose">Choose the right indicator</h2>
      <div className="not-prose my-4 overflow-x-auto">
        <table className="w-full text-left text-[13px]">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th className="py-2 pr-4 font-medium">Use</th>
              <th className="py-2 pr-4 font-medium">When</th>
              <th className="py-2 font-medium">Example</th>
            </tr>
          </thead>
          <tbody className="align-top">
            <tr className="border-b border-border/60">
              <td className="py-2 pr-4 font-medium text-foreground"><Link href="/docs/components/spinner" className="underline underline-offset-4">Spinner</Link></td>
              <td className="py-2 pr-4 text-muted-foreground">Duration unknown, no honest percentage.</td>
              <td className="py-2 text-muted-foreground">Checking a reference number.</td>
            </tr>
            <tr className="border-b border-border/60">
              <td className="py-2 pr-4 font-medium text-foreground"><Link href="/docs/components/progress" className="underline underline-offset-4">Progress</Link></td>
              <td className="py-2 pr-4 text-muted-foreground">Completion is measurable or steps are known.</td>
              <td className="py-2 text-muted-foreground">Uploading a document.</td>
            </tr>
            <tr>
              <td className="py-2 pr-4 font-medium text-foreground"><Link href="/docs/components/skeleton" className="underline underline-offset-4">Skeleton</Link></td>
              <td className="py-2 pr-4 text-muted-foreground">The layout is known and can hold the shape.</td>
              <td className="py-2 text-muted-foreground">Loading a profile or record list.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>Never fake a percentage. If you do not know progress, use a spinner.</p>

      <h2 id="inline">Inline loading</h2>
      <ComponentSpecimen code={`<div aria-live="polite">\n  <Spinner size="sm" decorative />\n  <span>Checking your reference number</span>\n</div>`}>
        <InlineLoadingDemo />
      </ComponentSpecimen>
      <p>
        Place the indicator next to the message it explains. Use <code>aria-live="polite"</code>{" "}
        when the status text changes.
      </p>

      <h2 id="button">Button loading</h2>
      <ComponentSpecimen code={`<Button loading>Submit application</Button>`}>
        <ButtonLoadingDemo />
      </ComponentSpecimen>
      <p>
        The button keeps its label and width. The PH-INT <Link href="/docs/components/spinner">Spinner</Link>{" "}
        replaces the label visually, the button becomes <code>aria-busy</code>, and repeat
        activation is blocked. Do not swap the label for a different action name.
      </p>

      <h2 id="section">Section loading</h2>
      <ComponentSpecimen code={`<div aria-live="polite">\n  <Spinner size="sm" decorative />\n  <span>Loading records</span>\n</div>`}>
        <SectionLoadingDemo />
      </ComponentSpecimen>
      <p>
        Scope the indicator to the region that is changing. Keep surrounding content usable
        when it does not depend on the loading result.
      </p>

      <h2 id="skeleton-screen">Skeleton screen</h2>
      <ComponentSpecimen code={`<div aria-busy="true" aria-label="Loading profile">\n  <Skeleton className="h-10 w-10 rounded-full" />\n  <SkeletonText lines={3} />\n</div>`}>
        <SkeletonCompositionDemo />
      </ComponentSpecimen>
      <p>
        A skeleton screen is a composition of <Link href="/docs/components/skeleton">Skeleton</Link>{" "}
        primitives, not a separate component. Show the expected structure, not invented data.
        Do not use a skeleton for actions that finish almost immediately.
      </p>

      <h2 id="progress">Progress</h2>
      <ComponentSpecimen code={`<Progress label="Uploading document" value={40} max={100} showValue />\n<Progress label="Checking your reference" />`}>
        <ProgressDemo />
      </ComponentSpecimen>
      <p>
        Use determinate progress for real completion. Use indeterminate progress when work is
        ongoing but not measurable. See <Link href="/docs/components/progress">Progress</Link>.
      </p>

      <h2 id="page-level">Page-level loading and preloaders</h2>
      <p>
        A page-level loader is a composition: a Spinner, an optional message, and the page
        context. Prefer rendering the page shell and loading data inside it. Use a full
        preloader only when the application cannot show useful content yet, and keep it brief.
      </p>

      <h2 id="splash">Splash screen</h2>
      <p>
        A splash screen is a branded launch surface, mainly a native-app concern. It is not a
        loading indicator and not a required web component. On the web, prefer a fast first
        render over a branded holding screen.
      </p>

      <h2 id="timing">Timing and behavior</h2>
      <ul>
        <li>Very short waits: avoid flashing a loader.</li>
        <li>Unknown waits: use a Spinner or indeterminate Progress.</li>
        <li>Known completion: use determinate Progress.</li>
        <li>Known layout: use Skeleton.</li>
        <li>Long background work: let people continue other tasks where possible.</li>
      </ul>
      <p>
        Every loading state must resolve into success, error, empty, pending, or a retry path.
        Loading means the outcome is unknown. Pending means the request was accepted and a
        later decision or result is expected.
      </p>

      <h2 id="accessibility">Accessibility</h2>
      <ul>
        <li>Give standalone spinners a visible label or <code>aria-label</code>.</li>
        <li>Mark decorative spinners <code>decorative</code> when nearby text already names the work.</li>
        <li>Use <code>aria-busy</code> on the region that is loading.</li>
        <li>Announce status text changes with a polite live region when needed.</li>
        <li>Keep motion restrained and static under reduced motion.</li>
        <li>Do not trap focus or move focus because loading started.</li>
      </ul>

      <h2 id="related">Related</h2>
      <ul>
        <li><Link href="/docs/components/spinner">Spinner</Link></li>
        <li><Link href="/docs/components/button">Button</Link></li>
        <li><Link href="/docs/components/progress">Progress</Link></li>
        <li><Link href="/docs/components/skeleton">Skeleton</Link></li>
        <li><Link href="/docs/foundations/states">States &amp; Feedback</Link></li>
        <li><Link href="/docs/foundations/motion">Motion &amp; Transitions</Link></li>
      </ul>
    </DocsArticle>
  );
}
