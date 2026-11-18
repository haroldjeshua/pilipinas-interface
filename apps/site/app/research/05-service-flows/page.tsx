import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";

export const metadata: Metadata = {
  title: "Service Flow UX",
};

export default function Research05ServiceFlowUXPage() {
  return (
    <DocsArticle
      kicker="Research"
      title="Service Flow UX"
      lede="Multi-step flows for public service transactions: who must not be trapped, what must be saved, and why the wizard must admit it doesn't know what you need yet."
    >
      <h2>Why government flows are different from checkout</h2>
      <ul>
        <li><strong>The user does not know the process.</strong> No e-commerce benchmarks apply. The flow must disclose scope first: requirements and a time estimate before input begins.</li>
        <li><strong>High consequence per step.</strong> A mistyped name delays months of paperwork. Confirmation-by-review is not optional.</li>
        <li><strong>Asymmetric information.</strong> Civil-servant vocabulary (&quot;civil status&quot;, &quot;beneficiary designation&quot;) is a drop-off magnet; every field needs plain language first and official terminology second.</li>
        <li><strong>Session interruption is the norm.</strong> 15–45 minute flows, shared devices, step-away-for-your-ID. Auto-save to storage; 30+ minute tolerance; resumable from last incomplete step.</li>
      </ul>

      <h2>The recommended 5-stage shape</h2>
      <pre className="overflow-x-auto scroll-fade-x rounded-lg border border-black/[0.06] bg-neutral-50 p-4 text-[12px] leading-6 dark:border-white/[0.06] dark:bg-neutral-900"><code>{`Eligibility → Information → Documents → Review → Confirmation`}</code></pre>
      <ol>
        <li><strong>Eligibility (optional).</strong> Screening with no PII; save time before investment.</li>
        <li><strong>Information.</strong> The actual application content.</li>
        <li><strong>Documents.</strong> Uploads after information, when you know <em>which</em> documents apply.</li>
        <li><strong>Review.</strong> Editable summary; placement of the disclaimer that signature equals truth.</li>
        <li><strong>Confirmation.</strong> Reference number, what happens next, expected timeline, support contact.</li>
      </ol>

      <h2>Progress indication that works</h2>
      <ul>
        <li>Show all steps from the start; emphasize the current one; completed steps navigable; future steps visible but dimmed.</li>
        <li>Rejects: percentage bars without step labels; current-step-only indicators; animation-heavy transitions on slow connections.</li>
      </ul>

      <h2>Error handling</h2>
      <p>
        Inline validation pre-submission beats post-submission correction. Errors must say which
        field, what changed, and how to fix it; in the same language pair upfront. Receipts of
        submission are the only legally defensible ending; &quot;something went wrong&quot; is not an
        ending.
      </p>

      <h2>Cited by</h2>
      <ul>
        <li><Link href="/implementation/scholarship-application">Scholarship Application</Link>; the demo path of record behind every rule on this page.</li>
        <li><Link href="/patterns">Patterns</Link>; multi-step flow queued on this note.</li>
        <li><Link href="/research/01-context">01; Filipino Digital Context</Link>; the session-interruption reality behind every flow rule.</li>
      </ul>
      <p className="text-[12px] text-neutral-500">Source: initial-vision, content/research/05-service-flow-ux.mdx (2026-06-16, status draft).</p>
    </DocsArticle>
  );
}
