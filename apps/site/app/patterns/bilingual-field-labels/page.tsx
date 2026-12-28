import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUTurnLeft } from "@keyline-icons/react";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { BilingualLabelsDemo } from "./demo";

export const metadata: Metadata = {
  title: "Bilingual Field Labels",
};

export default function BilingualFieldLabelsPage() {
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
      title="Bilingual Field Labels"
      lede="Philippine forms code-switch. This pattern makes Filipino the primary label language with English one glance away — without a language toggle that resets the form."
    >
      <h2>Live example</h2>
      <p className="text-[13px] text-neutral-500 dark:text-neutral-400">
        One segmented control switches the whole form&apos;s language. Try submitting with the
        name empty: the error speaks the language the applicant chose.
      </p>
      <div className="not-typeset my-6 flex justify-center">
        <BilingualLabelsDemo />
      </div>
      <div className="not-typeset my-4 flex flex-col gap-2">
        <InstallCommand command="npx shadcn@latest add @pilipinas/field" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/input" />
        <InstallCommand command="npx shadcn@latest add @pilipinas/segmented-control" />
      </div>

      <h2>Where this appears</h2>
      <p>
        Barangay and LGU forms, scholarship and permit applications, PhilSys-assisted
        enrolment — anywhere the applicant reads Filipino first and official English second,
        or the reverse. The pattern is language-pair agnostic; Filipino/English is the case
        this system ships.
      </p>

      <h2>Anatomy</h2>
      <ul>
        <li><strong>Primary label</strong> in the selected language, with the <code>lang</code> attribute set so screen readers pronounce it correctly.</li>
        <li><strong>Secondary label</strong> in parentheses, dimmed — present on first encounter, ignorable afterwards.</li>
        <li><strong>Helper text</strong> in whichever language explains best (format hints often read better in English; reassurance in Filipino).</li>
        <li><strong>Error text</strong> always in the selected language. An English error on a Filipino form is a comprehension tax at the worst moment.</li>
        <li><strong>One form-level switch</strong> (segmented control), never a per-field toggle.</li>
      </ul>

      <h2>Decisions grounded in research</h2>
      <ul>
        <li>Filipino labels run 20–40% longer than English equivalents (research note 03 on bilingual typography), so labels stack above controls and wrap gracefully — never sit beside them in a flex row that breaks at phone widths.</li>
        <li>The secondary label uses <code>flex</code> with <code>align-items: baseline</code> so it never pushes the primary label onto its own line.</li>
        <li>The switch changes text only — never values, validation state, or focus. Switching language mid-form must not lose typed answers.</li>
      </ul>

      <h2>Failure and recovery</h2>
      <p>
        If the applicant flips language with an error showing, the error re-renders in the new
        language but stays associated (<code>aria-describedby</code> via Field) and focus does
        not move. If a stored value was entered under the other language&apos;s convention
        (e.g. a date), the pattern does not translate values — only chrome text.
      </p>

      <h2>Output contract</h2>
      <p>
        The consumer owns a copy pair per string (<code>{`{ fil: "…", en: "…" }`}</code>) and
        one <code>lang</code> state for the form. The pattern owns rendering, <code>lang</code>{" "}
        attributes, and showing helper XOR error. Persisting the language choice (localStorage,
        account preference) is the consumer&apos;s call.
      </p>

      <h2>When to use and when not to</h2>
      <ul>
        <li>Use when the audience genuinely code-switches and both languages are first-class.</li>
        <li>Don&apos;t use for a single-language form with a translated legal notice attached — that is one language plus a link, not bilingual chrome.</li>
        <li>Don&apos;t machine-translate the copy pairs blindly; label length and register are the hard part (see research note 03).</li>
      </ul>

      <h2>Composition</h2>
      <p>
        <code>Field</code> + <code>Input</code> carry the wiring; <code>SegmentedControl</code>{" "}
        is the switch. For address and ID fields inside a bilingual form, compose with{" "}
        <Link href="/patterns/ph-address-input">Address &amp; Location</Link> and{" "}
        <Link href="/patterns/government-id-input">Government ID Input</Link>, whose labels
        already accept a language.
      </p>

      <h2>Research basis</h2>
      <p>
        Research note 03 (multilingual typography) and the draft source
        <code> content/patterns/forms/bilingual-field-labels.mdx</code>. Draft patterns ship
        here only with a live example, per the pattern lifecycle on the{" "}
        <Link href="/patterns">Patterns index</Link>.
      </p>
    </DocsArticle>
  );
}
