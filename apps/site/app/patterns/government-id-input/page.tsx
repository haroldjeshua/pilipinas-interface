import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUTurnLeft } from "@keyline-icons/react";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { GovernmentIdDemo } from "./demo";

export const metadata: Metadata = {
  title: "Government ID Input",
};

// Prerender temporarily disabled: the demo server chunk fails under the
// static build's chunk evaluation order (Cannot access before init).
// The page renders fine at runtime; revisit when the bundler is updated.
export const dynamic = "force-dynamic";

export default function GovernmentIdInputPage() {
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
      title="Government ID Input"
      lede="Filipino government and financial services all ship their own ID picker: usually the 2 to 3 most common types, with unreliable validation and generic error copy. This pattern standardizes the list and the inline behavior."
    >
      <h2>Live example</h2>
      <p className="text-[13px] text-neutral-500 dark:text-neutral-400">
        Six types shown for demo brevity. The full list ships in the package.
      </p>
      <div className="not-typeset my-5">
        <GovernmentIdDemo />
      </div>
      <div className="not-typeset my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/government-id-input" />
      </div>

      <h2>What it ships</h2>
      <ul>
        <li>A <strong>UMID, Passport, Driver&apos;s License, PhilHealth, SSS, GSIS, PRC, Postal, PhilSys</strong> registry with per-type <code>format</code>, <code>placeholder</code>, <code>example</code>, issuing authority and <code>pattern</code> regex.</li>
        <li>Type select is an inline <code>Select</code>; the number field is a normal <code>Input</code>. Both carry <code>Field</code>-style wiring for label, description and error text.</li>
        <li>Format example is inline next to the placeholder (not in a tooltip) because hovering requires a pointer.</li>
        <li>Bilingual error copy via <code>lang=&quot;fil&quot;</code> (default) and <code>lang=&quot;en&quot;</code>.</li>
        <li>Consumer-injected type list: pass your own <code>types</code> prop to add Senior Citizen, PWD, Voter&apos;s ID or anything else your service actually accepts.</li>
      </ul>

      <h2>Validation caveat</h2>
      <p>
        Type patterns are formats, not authenticity checks; SSS numbers can be valid-shaped but
        issued to someone else. If you verify with an API, do it after this input, on submit.
      </p>

      <h2>Why this is here</h2>
      <p>
        Philippine services need government ID numbers on almost every form. Every team writes it
        from scratch: three types at best, error copy that says &quot;invalid input&quot;, validation
        blind to format differences between UMID and GSIS. By standardizing the registry and the
        inline hints, the pattern pays for itself the first time a barangay clerk on a 400-nit
        display has to tell a farmer which ID number is required.
      </p>
      <p>
        Other patterns: <Link href="/patterns">Patterns index</Link>. If you are building a service and need a new ID type, open an issue with the admission sentence: which services, which issuer, which format.
      </p>
    </DocsArticle>
  );
}
