import Link from "next/link";

const patterns = [
  {
    slug: "ph-address-input",
    title: "PH Address Input",
    category: "Forms",
    summary:
      "PSGC-aware cascading address input with autocomplete, Filipino-first labels, barangay disambiguation, and mobile-friendly UX. Ships with reference data.",
    date: "2026-06-16",
  },
  {
    slug: "government-id-input",
    title: "Government ID Input",
    category: "Forms",
    summary:
      "Validated ID number input supporting 6+ Philippine government ID types with format-specific validation, inline examples, and bilingual error messages.",
    date: "2026-06-16",
  },
  {
    slug: "multi-step-service-flow",
    title: "Multi-Step Service Flow",
    category: "Forms",
    summary:
      "Five-stage flow container for public service transactions: Eligibility → Information → Documents → Review → Confirmation, with auto-save and progress indication.",
    date: "2026-06-16",
  },
  {
    slug: "bilingual-field-labels",
    title: "Bilingual Field Labels",
    category: "Forms",
    summary:
      "Form field wrapper with Filipino/English labels, helper text, and error messages. Supports per-form language toggle with contextual language hints.",
    date: "2026-06-16",
  },
];

export default function PatternsPage() {
  return (
    <div
      className="min-h-dvh"
      style={{ backgroundColor: "var(--ph-surface-page)", color: "var(--ph-text-primary)" }}
    >
      <div className="max-w-3xl mx-auto px-6 py-16">
        <Link
          href="/"
          className="text-xs font-medium mb-8 inline-block"
          style={{ color: "var(--ph-text-tertiary)" }}
        >
          ← Back to home
        </Link>

        <h1 className="text-2xl font-semibold mb-2">Patterns</h1>
        <p className="text-sm mb-10" style={{ color: "var(--ph-text-secondary)" }}>
          Copy-and-adapt reference implementations for common Philippine digital service needs. Each
          pattern ships with a problem statement, reasoning, reference code, token usage callouts,
          and accessibility notes.
        </p>

        <div className="space-y-4">
          {patterns.map((pattern) => (
            <article
              key={pattern.slug}
              className="rounded-xl border p-6 transition-colors duration-150 hover:border-[var(--ph-border-hover)]"
              style={{
                backgroundColor: "var(--ph-surface-card)",
                borderColor: "var(--ph-border-default)",
              }}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-3">
                  <span
                    className="text-xs font-medium px-2 py-0.5 rounded"
                    style={{
                      backgroundColor: "var(--ph-blue-100)",
                      color: "var(--ph-blue-700)",
                    }}
                  >
                    {pattern.category}
                  </span>
                  <h2 className="text-lg font-medium">
                    <Link
                      href={`/docs/foundations/patterns/${pattern.slug}`}
                      style={{ color: "var(--ph-text-link)" }}
                      className="hover:opacity-80 transition-opacity"
                    >
                      {pattern.title}
                    </Link>
                  </h2>
                </div>
                <span
                  className="text-xs font-mono shrink-0 ml-4"
                  style={{ color: "var(--ph-text-tertiary)" }}
                >
                  {pattern.date}
                </span>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "var(--ph-text-secondary)" }}>
                {pattern.summary}
              </p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
