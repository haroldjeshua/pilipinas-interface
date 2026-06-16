import Link from "next/link";

export default function BilingualFieldLabelsPage() {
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
        <h1 className="text-2xl font-semibold mb-4">Bilingual Field Labels</h1>

        <div className="space-y-8" style={{ color: "var(--ph-text-secondary)", fontSize: "var(--ph-font-size-sm)", lineHeight: 1.7 }}>
          <section>
            <h2 className="text-lg font-semibold mb-3" style={{ color: "var(--ph-text-primary)" }}>Problem</h2>
            <p>Philippine digital interfaces nearly always operate in a bilingual or code-switching mode. A single form may shift between Filipino and English multiple times. Most implementations default to English-only labels with Filipino as an afterthought, or provide a clunky language toggle that breaks visual rhythm.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3" style={{ color: "var(--ph-text-primary)" }}>Approach</h2>
            <p>A form field wrapper that shows Filipino as the primary label with English in dimmed parentheses. Supports per-form language toggling via React context. Helper text and error messages respond to the selected language. Handles the length difference between Filipino and English labels (Filipino is 20-40% longer, per research note 03).</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3" style={{ color: "var(--ph-text-primary)" }}>Reference Code</h2>
            <p>The full reference implementation is available at <code>content/patterns/forms/bilingual-field-labels.mdx</code>. It includes:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>A BilingualField component wrapping any input with label, helper, and error slots</li>
              <li>BilingualFormProvider with React context for form-level language state</li>
              <li>Labels use the opposite language as a dimmed secondary hint</li>
              <li>Each text element carries a lang attribute for correct screen reader pronunciation</li>
              <li>Usage example showing a form with two bilingual fields</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3" style={{ color: "var(--ph-text-primary)" }}>Design Considerations</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold mb-1" style={{ color: "var(--ph-text-primary)" }}>Label Length</h3>
                <p>Filipino labels are typically 20-40% longer. Labels stack above inputs (not side by side) to handle wrapping gracefully. The secondary language hint uses flex with align-items: baseline so it doesn't push the primary label to a new line.</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold mb-1" style={{ color: "var(--ph-text-primary)" }}>Helper Text Strategy</h3>
                <p>Best practice (observed in GCash, Maya, Shopee PH): label in Filipino with English dimmed, helper text in whichever language communicates best, error messages in the user's selected language.</p>
              </div>
            </div>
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
                    ["--ph-font-size-xs, -sm", "Helper text, labels"],
                    ["--ph-text-primary, -tertiary", "Labels and hints"],
                    ["--ph-surface-page", "Form background"],
                    ["--ph-border-default", "Input borders"],
                    ["--ph-status-error", "Error text"],
                    ["--ph-radius-md", "Input corners"],
                    ["--ph-motion-*", "Toggle button hover"],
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
              <li>Each text element carries a <code>lang</code> attribute matching its content for correct pronunciation</li>
              <li>Required asterisk uses <code>aria-hidden=&quot;true&quot;</code> — required state is conveyed via <code>aria-required</code> on the input</li>
              <li>Error messages use <code>role=&quot;alert&quot;</code> for immediate announcement</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3" style={{ color: "var(--ph-text-primary)" }}>Related Research</h2>
            <Link href="/research/03-typography-filipino-english" style={{ color: "var(--ph-text-link)" }}>
              Research note 03 — Bilingual Typography: Filipino & English
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
