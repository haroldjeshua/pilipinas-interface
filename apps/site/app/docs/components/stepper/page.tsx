import type { Metadata } from "next";
import { ComponentArticle, ComponentSpecimen } from "@/components/component-article";
import { StepperDemo, StepperHorizontalDemo } from "./demo";

export const metadata: Metadata = { title: "Stepper" };

export default function StepperPage() {
  return (
    <ComponentArticle
      slug="stepper"
      title="Stepper"
      previewLabel="Interactive"
      lede="Labelled progress for a multi-stage application the reader may have to leave and resume. Every stage is visible from the start."
    >
      <StepperDemo />

      <h2 id="behavior">Behavior</h2>
      <p>
        All steps render from the first paint. Completed steps are buttons, so the reader can go
        back to correct an earlier stage. With <code>showControls</code>, Back and Continue
        buttons under the list move to the neighbouring steps through the same{" "}
        <code>onStepChange</code> callback, so validation still gates movement: decline the
        change and the step stays put. The current step carries the emphasis and{" "}
        <code>aria-current=&quot;step&quot;</code>. Future steps stay visible but dimmed and are
        not controls. There is no percentage-only mode and no current-step-only indicator: on a
        shared phone, mid-application, the reader needs to see what remains before deciding
        whether to continue now or come back.
      </p>
      <ComponentSpecimen
        code={`const [current, setCurrent] = useState("documents");

<Stepper
  steps={[
    { id: "eligibility", label: "Eligibility" },
    { id: "information", label: "Information" },
    { id: "documents", label: "Documents" },
    { id: "review", label: "Review" },
    { id: "confirmation", label: "Confirmation" },
  ]}
  currentStep={current}
  onStepChange={setCurrent}
  showControls
/>`}
      >
        <StepperDemo />
      </ComponentSpecimen>
      <p>
        The component owns the step list, state treatment and keyboard access. The consumer owns
        what the steps mean: stage names, validation and error copy, autosave, storage and resume,
        and submission. Put stage vocabulary in your data, never in the component.
      </p>

      <h2 id="horizontal">Horizontal</h2>
      <p>
        <code>orientation=&quot;horizontal&quot;</code> lays the same markers in a row with centred
        labels and a connector between each pair. State treatment, keyboard access and{" "}
        <code>aria-current</code> are identical; only the arrangement changes. Use it in wide
        containers with short stage names. Long Filipino stage names and phone-first flows belong
        in the default vertical list.
      </p>
      <ComponentSpecimen
        code={`<Stepper
  orientation="horizontal"
  steps={[
    { id: "eligibility", label: "Eligibility" },
    { id: "documents", label: "Documents" },
    { id: "confirmation", label: "Confirmation" },
  ]}
  currentStep={current}
  onStepChange={setCurrent}
  showControls
/>`}
      >
        <StepperHorizontalDemo />
      </ComponentSpecimen>

      <h2 id="accessibility">Accessibility</h2>
      <ul>
        <li>
          Completed steps are native <code>button</code>s. Enter and Space activate them, and the
          focus ring follows the shared <code>--focus-ring</code> token.
        </li>
        <li>
          The current step carries <code>aria-current=&quot;step&quot;</code> on its list item, so
          assistive technology announces where the reader is in the flow.
        </li>
        <li>
          Future steps are text with <code>aria-disabled</code>, readable in browse order but
          never tab stops.
        </li>
        <li>
          State is never colour alone. Completed steps show a check, the current step shows its
          number in a strong ring, and every step keeps its written label.
        </li>
        <li>
          Motion is colour transitions only. Nothing moves or scales, so reduced motion changes
          nothing visually except removing the transition.
        </li>
      </ul>

      <h2>Related</h2>
      <p>
        After submission, <a href="/docs/components/status-tracker">Status Tracker</a> shows the
        recorded stages as a dated timeline. The five-stage shape in the demo comes from{" "}
        <a href="/research/05-service-flows">Research 05</a>: disclose scope first, expect
        interruption, resume at the last incomplete step. A staged wizard is justified only when
        the flow itself has distinct stages; the{" "}
        <a href="/patterns/ph-address-input">address pattern</a> keeps simple forms unstaged.{" "}
        <a href="/docs/foundations/motion">Motion</a> covers the shared spring tiers behind the
        surrounding controls.
      </p>
    </ComponentArticle>
  );
}
