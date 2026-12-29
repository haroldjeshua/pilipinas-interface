import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { StatesExplorer } from "./states-explorer";
import { PendingTimeline } from "./pending-timeline";
import { ValidationDemo } from "./validation-demo";

export const metadata: Metadata = {
  title: "States & Feedback",
};

export default function StatesPage() {
  return (
    <DocsArticle
      kicker="Foundation"
      title="States & Feedback"
      lede="An interface has to say where it is, what happened, and what a person can do next. These conditions are named once so components and patterns do not invent their own."
    >
      <h2 id="vocabulary">The vocabulary</h2>
      <p>
        Eight interface conditions, not component variants. A component may express several; a
        pattern composes them into a flow. Pick a condition to see its message, its recovery
        action and how it should be announced.
      </p>
      <StatesExplorer />

      <h2 id="principles">Principles</h2>
      <div className="not-typeset my-4 grid gap-2 rounded-xl border border-neutral-200 p-4 sm:grid-cols-2 dark:border-neutral-800">
        {[
          ["Say it in words", "Status color reinforces, never carries the meaning alone."],
          ["Keep recovery close", "Retry, edit or view the reference beside the message."],
          ["Preserve the input", "An error must never clear what was typed."],
          ["Announce, don't steal focus", "Validation is the exception; it links to the field."],
          ["Say when to check back", "A delayed state names its timeline and its place."],
          ["Distinguish failure types", "A network failure is not a failed submission."],
        ].map(([title, detail]) => (
          <div key={title} className="rounded-lg bg-neutral-50 p-3 dark:bg-neutral-900/40">
            <p className="m-0 text-[12px] font-semibold text-neutral-900 dark:text-neutral-100">{title}</p>
            <p className="m-0 mt-1 text-[11px] leading-4 text-neutral-600 dark:text-neutral-400">{detail}</p>
          </div>
        ))}
      </div>
      <p>
        Status hues live in <a href="/docs/foundations/colors">Colors</a>. The optional urgency
        classes for public advisories are described in{" "}
        <a href="/docs/foundations/expressions">Expressions</a>.
      </p>

      <h2 id="processing">Loading and pending</h2>
      <p>
        Loading means the outcome is not ready yet. Use a <a href="/docs/components/spinner">Spinner</a>{" "}
        when duration is unknown, <a href="/docs/components/progress">Progress</a> when completion
        is measurable, and a <a href="/docs/components/skeleton">Skeleton</a> when the layout is
        known. <code>Button</code> has a <code>loading</code> state that blocks repeat submission
        and keeps the label.
      </p>
      <p>
        Pending is different: the request was accepted, so show the reference, what happens next,
        and where to check back. Do not show a spinner for a pending decision. See the{" "}
        <a href="/patterns/loading">Loading pattern</a> for choosing the right treatment.
      </p>
      <PendingTimeline />

      <h2 id="empty-and-error">Empty and error</h2>
      <p>
        An empty state explains why the list is empty and offers the one action that fills it.{" "}
        <a href="/docs/components/empty-state">Empty State</a> covers panels and pages;{" "}
        <code>TableEmpty</code> and <code>ComboboxEmpty</code> handle their own scopes. An error
        says what failed, whether data was kept, and how to retry. Field-level errors belong in{" "}
        <code>FieldError</code>, tied to the control with <code>aria-describedby</code> and
        announced with <code>role=&quot;alert&quot;</code>.
      </p>

      <h2 id="success-and-validation">Success and validation</h2>
      <p>
        Confirm the action, then give the durable detail: a reference, a date, or the next step.
        Do not celebrate routine submissions with animation. Describe the correction in the
        sentence instead of a code or a generic &ldquo;Invalid input&rdquo;. Switch the copy below
        to see the difference.
      </p>
      <ValidationDemo />

      <h2 id="unavailable">Disabled and unavailable</h2>
      <p>
        A disabled control still needs a reason: a date, a missing prerequisite, or a permission.
        Do not rely on a grey fill alone, and do not disable a submit button without telling the
        form what is missing. <code>Checkbox</code> uses an indeterminate mark for a partial
        select-all, which is a selection state rather than a disabled one.
      </p>

      <h2 id="connectivity">Connectivity and recovery</h2>
      <p>
        Mobile, shared and interrupted use is common. Save work locally, make retry explicit, and
        distinguish a network failure from a failed submission. Evidence is in{" "}
        <a href="/research/01-context">Filipino Digital Context</a> and{" "}
        <a href="/research/05-service-flows">Service Flow UX</a>.
      </p>

      <h2 id="related">Related</h2>
      <p>
        Components implement these states: <a href="/docs/components/banner">Banner</a>,{" "}
        <a href="/docs/components/field">Text Field</a>, <a href="/docs/components/button">Button</a>,{" "}
        <a href="/docs/components/table">Table</a> and{" "}
        <a href="/docs/components/combobox">Combobox</a>. Contextual flows live under{" "}
        <a href="/patterns">Patterns</a> and <a href="/implementation">Implementation</a>.
      </p>
    </DocsArticle>
  );
}
