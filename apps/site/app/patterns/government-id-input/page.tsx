import Link from "next/link";

export default function GovernmentIDInputPage() {
  return (
    <div className="min-h-dvh" style={{ backgroundColor: "var(--ph-surface-page)", color: "var(--ph-text-primary)" }}>
      <div className="max-w-3xl mx-auto px-6 py-16">
        <Link
          href="/patterns"
          className="text-xs font-medium mb-8 inline-block"
          style={{ color: "var(--ph-text-tertiary)" }}
        >
          ← Back to patterns
        </Link>

        <span
          className="text-xs font-medium px-2 py-0.5 rounded mb-4 inline-block"
          style={{ backgroundColor: "var(--ph-blue-100)", color: "var(--ph-blue-700)" }}
        >
          Forms
        </span>
        <h1 className="text-2xl font-semibold mb-4">Government ID Input</h1>

        <div className="space-y-8" style={{ color: "var(--ph-text-secondary)", fontSize: "var(--ph-font-size-sm)", lineHeight: 1.7 }}>
          <section>
            <h2 className="text-lg font-semibold mb-3" style={{ color: "var(--ph-text-primary)" }}>Problem</h2>
            <p>Philippine government and financial services require users to enter government ID information. The Philippines has 15+ commonly accepted government ID types with different formats, prefixes, and lengths. Existing implementations rarely handle more than 2–3 ID types, forcing users to have a specific ID or be blocked from proceeding.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3" style={{ color: "var(--ph-text-primary)" }}>Approach</h2>
            <p>Let the user select their ID type first, then dynamically adjust validation for the selected type. Shows format examples inline. Provides alternative ID suggestions if the user doesn't have the first choice. Serves as a single-file reference implementation covering UMID, Passport, Driver's License, PhilHealth, SSS, and National ID.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3" style={{ color: "var(--ph-text-primary)" }}>Reference Code</h2>
            <p>The full reference implementation is available at <code>content/patterns/forms/government-id-input.mdx</code>. It includes:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>A typed ID type registry with regex patterns, format descriptions, and examples</li>
              <li>Conditional validation that switches rules based on selected ID type</li>
              <li>Inline format examples (not tooltips) for each ID type</li>
              <li>Bilingual error messages via a <code>lang</code> prop</li>
              <li>ARIA-describedby linking to format hint and issuing authority</li>
              <li>Alternative ID suggestion when user doesn't have the selected type</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3" style={{ color: "var(--ph-text-primary)" }}>Token Usage</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs" style={{ color: "var(--ph-text-secondary)" }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid var(--ph-border-default)" }}>
                    <th className="text-left py-2 pr-4 font-medium" style={{ color: "var(--ph-text-primary)" }}>Token</th>
                    <th className="text-left py-2 font-medium" style={{ color: "var(--ph-text-primary)" }}>Usage</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["--ph-space-1, -2, -3, -4", "Padding and gaps"],
                    ["--ph-font-size-sm, -xs", "Labels, input text, hints, errors"],
                    ["--ph-text-primary, -tertiary", "Labels and help text"],
                    ["--ph-surface-page", "Input background"],
                    ["--ph-border-default", "Default border"],
                    ["--ph-status-error", "Error border and text"],
                    ["--ph-radius-md", "Input and select corners"],
                  ].map(([token, usage]) => (
                    <tr key={token} style={{ borderBottom: "1px solid var(--ph-border-default)" }}>
                      <td className="py-2 pr-4 font-mono">{token}</td>
                      <td className="py-2">{usage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3" style={{ color: "var(--ph-text-primary)" }}>Accessibility</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Each input has an associated label with htmlFor</li>
              <li>ID number input uses aria-describedby to link to format hint and issuing authority</li>
              <li>aria-invalid is set when validation fails</li>
              <li>Error message uses role=&quot;alert&quot; for immediate announcement</li>
              <li>ID type shown in both English and Filipino in select options</li>
              <li>Format examples are inline (not tooltips) — critical for motor-impaired users</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3" style={{ color: "var(--ph-text-primary)" }}>Related Research</h2>
            <Link href="/research/01-filipino-digital-context" style={{ color: "var(--ph-text-link)" }}>
              Research note 01 — The Filipino Digital Context
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
