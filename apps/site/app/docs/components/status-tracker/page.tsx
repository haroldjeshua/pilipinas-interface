import type { Metadata } from "next";
import { ComponentArticle, ComponentSpecimen } from "@/components/component-article";
import { StatusTrackerDemo } from "./demo";

export const metadata: Metadata = { title: "Status Tracker" };

export default function StatusTrackerPage() {
  return (
    <ComponentArticle
      slug="status-tracker"
      title="Status Tracker"
      previewLabel="Interactive"
      lede="A dated timeline for an application already submitted. Read-only on purpose: recorded history cannot be navigated or edited."
    >
      <StatusTrackerDemo />

      <h2 id="behavior">Behavior</h2>
      <p>
        Steps render in chronological order with their timestamps. Everything before the current
        step is complete, the current step carries <code>aria-current=&quot;step&quot;</code>, and
        later steps stay visible but muted. When <code>currentStep</code> is omitted, the latest
        event is current. A step marked <code>attention</code> takes the alert marker instead,
        for the moment an application comes back with something to fix. Unlike{" "}
        <a href="/docs/components/stepper">Stepper</a>, nothing here is a control: you cannot go
        back to a submitted stage, you can only read how you got here.
      </p>
      <ComponentSpecimen
        code={`<StatusTracker
  steps={[
    { id: "submitted", label: "Application submitted", timestamp: "Nov 28, 2026" },
    { id: "documents", label: "Documents verified", timestamp: "Dec 2, 2026" },
    {
      id: "correction",
      label: "Returned for correction",
      description: "Re-upload a clearer copy of your valid ID.",
      timestamp: "Dec 5, 2026",
      attention: true,
    },
    { id: "decision", label: "Decision", timestamp: "To be announced" },
  ]}
  currentStep="correction"
/>`}
      >
        <StatusTrackerDemo />
      </ComponentSpecimen>
      <p>
        The consumer owns what each stage means: when events happen, how timestamps are
        formatted, what a correction needs, and how the reader is told. The component supplies
        no stage names, dates, or next-step instructions of its own.
      </p>

      <h2 id="accessibility">Accessibility</h2>
      <ul>
        <li>
          The list is a plain ordered list. Assistive technology reads it in chronological order
          with no landmark tricks.
        </li>
        <li>
          The current step carries <code>aria-current=&quot;step&quot;</code> on its list item.
        </li>
        <li>
          State is never colour alone. Completed steps show a check, the current step its number
          in a strong ring, and an attention step says what to fix in its description.
        </li>
        <li>
          Timestamps are real text in tabular figures, right-aligned against their labels, so
          dates stay comparable down the column.
        </li>
        <li>
          Nothing moves except colour transitions on markers. Reduced motion removes nothing the
          reader depends on.
        </li>
      </ul>

      <h2>Related</h2>
      <p>
        <a href="/docs/components/stepper">Stepper</a> covers the in-flow half of a resumable
        application; this tracker covers the days after submission. The follow-up expectations
        behind both come from <a href="/research/05-service-flows">Research 05</a>. Status words
        themselves come from the consuming service, never from the component.
      </p>
    </ComponentArticle>
  );
}
