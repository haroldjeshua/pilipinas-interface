import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUTurnLeft } from "@keyline-icons/react";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { MultiStepFlowDemo } from "./demo";

export const metadata: Metadata = {
  title: "Multi-Step Service Flow",
};

export default function MultiStepServiceFlowPage() {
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
      title="Multi-Step Service Flow"
      lede="Public-service applications are resumable journeys, not checkout wizards. This pattern gives applicants a visible map, saved progress, and a read-only tracker after they submit."
    >
      <h2>Live example</h2>
      <p className="text-[13px] text-neutral-500 dark:text-neutral-400">
        Completed steps stay clickable; future steps are not. Advance to Confirmation to see
        the handoff to the read-only status tracker.
      </p>
      <div className="not-typeset my-6 flex justify-center">
        <MultiStepFlowDemo />
      </div>
      <div className="not-typeset my-4 flex flex-col gap-2">
        <InstallCommand command="npx shadcn@latest add @pilipinas/stepper" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/status-tracker" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/field" />
      </div>

      <h2>Where this appears</h2>
      <p>
        Scholarship applications, permit renewals, assistance requests — any flow where the
        applicant does not know the process, each step has consequences, and interruption
        (dead battery, lost signal, a trip to the barangay hall) is the norm rather than the
        exception (research note 05).
      </p>

      <h2>Anatomy</h2>
      <ul>
        <li><strong>Eligibility first</strong> — three questions before the long form, so nobody invests only to be rejected at the end.</li>
        <li><strong>Visible map</strong> — the stepper shows all five stages upfront; completed steps remain navigable, future steps disabled.</li>
        <li><strong>Saved as you go</strong> — the consumer persists entered data per step; the pattern treats interruption as the default path.</li>
        <li><strong>Review gate</strong> — everything entered, in plain language, editable before submit.</li>
        <li><strong>Tracker handoff</strong> — after submit, editing ends and the dated <code>StatusTracker</code> takes over.</li>
      </ul>

      <h2>Decisions grounded in research</h2>
      <ul>
        <li>Five stages maximum (Eligibility → Information → Documents → Review → Confirmation): more steps and the map stops fitting a phone screen.</li>
        <li>Back is always available and never hidden; forward is gated by the current step&apos;s validation only — never by the server&apos;s mood.</li>
        <li>Documents can complete later: a missing upload pauses the flow instead of voiding it, because connectivity and scanner access are the usual failure, not the applicant.</li>
      </ul>

      <h2>Failure and recovery</h2>
      <p>
        Draft saved locally <code>→</code> resume at the exact step. Validation failure keeps
        the applicant on the step with errors inline. Session expiry restores the draft and
        says so ("Welcome back — your answers are saved"), never a blank form with an apology.
        After submission there is no edit path; corrections go through the tracker&apos;s
        returned-for-correction state, not a reopened wizard.
      </p>

      <h2>Output contract</h2>
      <p>
        The consumer owns step content, validation, persistence, and submission. The pattern
        owns stage order and navigation rules: completed steps editable, current step
        announced (<code>aria-live</code>), future steps unreachable. The tracker consumes
        dated stages the consumer supplies from their backend — the pattern never invents
        processing states.
      </p>

      <h2>When to use and when not to</h2>
      <ul>
        <li>Use when a service genuinely has sequential stages the applicant must understand or complete in order.</li>
        <li>Don&apos;t split a short form into steps for ceremony; a five-field form is one screen.</li>
        <li>Don&apos;t use for e-commerce checkout rhythms — this pattern exists because public-service failure costs the applicant days, not minutes.</li>
      </ul>

      <h2>Composition</h2>
      <p>
        <code>Stepper</code> for the map, <code>Field</code>/<code>Input</code> (and{" "}
        <Link href="/patterns/ph-address-input">Address &amp; Location</Link>,{" "}
        <Link href="/patterns/government-id-input">Government ID Input</Link>) inside steps,{" "}
        <code>StatusTracker</code> after submit. The scholarship implementation on the{" "}
        <Link href="/implementation">Implementation</Link> page is this pattern at work.
      </p>

      <h2>Research basis</h2>
      <p>
        Research note 05 (service-flow UX: save-and-resume as survival, no trapping
        wizards) and the draft source
        <code> content/patterns/forms/multi-step-service-flow.mdx</code>.
      </p>
    </DocsArticle>
  );
}
