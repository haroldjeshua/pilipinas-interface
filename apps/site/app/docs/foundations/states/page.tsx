import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { StateLab } from "./state-lab";

export const metadata: Metadata = {
  title: "States & Feedback",
};

export default function StatesPage() {
  return (
    <DocsArticle
      kicker="Foundation"
      title="States & Feedback"
      lede="An interface has to say where it is, what happened, and what a person can do next. Pilipinas Interface names those conditions once so components and patterns do not invent their own."
    >
      <h2 id="vocabulary">The vocabulary</h2>
      <p>
        These are interface conditions, not component variants. A component may express several of
        them; a pattern composes them into a flow.
      </p>
      <ul>
        <li><strong>Default</strong> — the resting condition, with the next action visible.</li>
        <li><strong>Loading</strong> — work is in progress and the result is not known yet.</li>
        <li><strong>Empty</strong> — there is legitimately nothing to show yet.</li>
        <li><strong>Error</strong> — something failed and needs correction or retry.</li>
        <li><strong>Success</strong> — the action completed; keep a reference if one exists.</li>
        <li><strong>Disabled</strong> — the control exists but cannot be used right now.</li>
        <li><strong>Offline</strong> — connectivity is interrupted; saved work is not lost.</li>
        <li><strong>Pending</strong> — accepted but not final, such as an application under review.</li>
      </ul>

      <h2 id="principles">Principles</h2>
      <ul>
        <li>Say the condition in words. Status color is reinforcement, never the only signal.</li>
        <li>Keep the recovery action next to the message: retry, edit, or view the reference.</li>
        <li>Preserve what the person typed. An error must never clear the form.</li>
        <li>Announce changes without stealing focus. Validation errors are the exception and are linked to the field.</li>
        <li>A state that takes effect later should say when and where to check back.</li>
      </ul>
      <p>
        Status hues and their semantic meaning live in <a href="/docs/foundations/colors">Colors</a>. The
        optional urgency classes for public advisories are described in{" "}
        <a href="/docs/foundations/expressions">Expressions</a>.
      </p>

      <h2 id="processing">Loading and pending</h2>
      <p>
        Use loading only while the result is genuinely unknown. <code>Button</code> has a{" "}
        <code>loading</code> state that blocks repeat submission; keep the label or add a plain
        status line rather than replacing the whole screen with a spinner. Pending is different: the
        request was accepted, so show a reference, what happens next, and where to check. A{" "}
        <code>Badge</code> can carry the short pending label.
      </p>

      <h2 id="empty-and-error">Empty and error</h2>
      <p>
        An empty state explains why the list is empty and offers the one action that fills it.{" "}
        <code>TableEmpty</code> and <code>ComboboxEmpty</code> implement this. An error says what
        failed, whether data was kept, and how to retry. Field-level errors belong in{" "}
        <code>FieldError</code>, tied to the control with <code>aria-describedby</code> and announced
        with <code>role="alert"</code>.
      </p>

      <h2 id="success-and-validation">Success and validation</h2>
      <p>
        Confirm the action, then give the durable detail: a reference number, a date, or the next
        step. Do not celebrate routine submissions with animation. For validation, describe the
        correction in the sentence (&ldquo;Enter 12 digits as printed on your card&rdquo;) instead of
        a code or a generic &ldquo;Invalid input&rdquo;.
      </p>

      <h2 id="unavailable">Disabled and unavailable</h2>
      <p>
        A disabled control still needs a reason. Put the condition beside it: a date, a missing
        prerequisite, or a permission. Do not rely on a grey fill alone, and do not disable a submit
        button without telling the form what is missing. <code>Checkbox</code> uses an indeterminate
        mark for a partial select-all, which is a selection state rather than a disabled one.
      </p>

      <h2 id="connectivity">Connectivity and recovery</h2>
      <p>
        Filipino usage is often mobile, shared and interrupted. Save work locally, make retry an
        explicit action, and distinguish &ldquo;we could not reach the service&rdquo; from
        &ldquo;your submission failed&rdquo;. The device and network constraints are recorded in{" "}
        <a href="/research/01-context">Filipino Digital Context</a>; the flow-level rules for
        progress and error handling are in{" "}
        <a href="/research/05-service-flows">Service Flow UX</a>.
      </p>

      <h2 id="try-it">Try it</h2>
      <p>
        Switch conditions on one panel. Notice that the words and the recovery action change while
        the surrounding layout stays put.
      </p>
      <StateLab />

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
