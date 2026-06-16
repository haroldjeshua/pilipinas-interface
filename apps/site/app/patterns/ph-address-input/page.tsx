import Link from "next/link";

export default function PHAddressInputPage() {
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
        <h1 className="text-2xl font-semibold mb-4">PH Address Input</h1>

        <div className="space-y-8" style={{ color: "var(--ph-text-secondary)", fontSize: "var(--ph-font-size-sm)", lineHeight: 1.7 }}>
          <section>
            <h2 className="text-lg font-semibold mb-3" style={{ color: "var(--ph-text-primary)" }}>Problem</h2>
            <p>Every Philippine digital service needs an address input. No canonical, maintained, open-source PSGC-aware address input exists. Teams rebuild the same cascade with different data sources, failure modes, and stale data. Filipino users encounter confusing, incomplete, or broken address forms daily.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3" style={{ color: "var(--ph-text-primary)" }}>Approach</h2>
            <p>Four-level cascade (Region → Province → City/Municipality → Barangay) using the PSGC hierarchy. Each level is an autocomplete input that filters the next. Barangay names are disambiguated with parent municipality. Labels default to Filipino with English fallback. Works on mobile budgets devices.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3" style={{ color: "var(--ph-text-primary)" }}>Reference Code</h2>
            <p>The full reference implementation is available at <code>content/patterns/forms/ph-address-input.mdx</code>. It includes:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>A single-file React component with PSGC data helpers</li>
              <li>Autocomplete combobox pattern with keyboard navigation and ARIA</li>
              <li>Cascade filtering (selecting a region filters provinces, etc.)</li>
              <li>Configurable language (Filipino/English) via a <code>lang</code> prop</li>
              <li>Data currency display</li>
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
                    ["--ph-space-1, -2, -3, -4", "Padding, gaps, margins"],
                    ["--ph-font-size-sm, -xs", "Input text, helper text"],
                    ["--ph-text-primary, -tertiary", "Labels and metadata"],
                    ["--ph-surface-page, -elevated, -page-alt", "Input, dropdown, hover backgrounds"],
                    ["--ph-border-default", "Input border"],
                    ["--ph-radius-md", "Input and dropdown corners"],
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
              <li>Every input has an associated label element</li>
              <li>Autocomplete uses <code>role=&quot;combobox&quot;</code>, <code>aria-expanded</code>, <code>aria-autocomplete</code>, and <code>role=&quot;option&quot;</code></li>
              <li>Barangay names show parent municipality in parentheses for disambiguation</li>
              <li>Labels configurable for Filipino or English via <code>lang</code> prop</li>
              <li>Keyboard: Tab through cascade, Esc to close autocomplete</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3" style={{ color: "var(--ph-text-primary)" }}>Related Research</h2>
            <Link href="/research/04-ph-address-structure" style={{ color: "var(--ph-text-link)" }}>
              Research note 04 — Philippine Address Structure: PSGC and Input UX
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
