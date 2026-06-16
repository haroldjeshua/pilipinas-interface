import Link from "next/link";

export default function MultiStepServiceFlowPage() {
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
        <h1 className="text-2xl font-semibold mb-4">Multi-Step Service Flow</h1>

        <div className="space-y-8" style={{ color: "var(--ph-text-secondary)", fontSize: "var(--ph-font-size-sm)", lineHeight: 1.7 }}>
          <section>
            <h2 className="text-lg font-semibold mb-3" style={{ color: "var(--ph-text-primary)" }}>Problem</h2>
            <p>Public service transactions require multi-step flows — application, document upload, verification, confirmation. Existing implementations trap users in wizards without back navigation, auto-save, or progress visibility. On mobile and variable connectivity, these flows fail: users lose progress, cannot find the back button, or don't know how many steps remain.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3" style={{ color: "var(--ph-text-primary)" }}>Approach</h2>
            <p>Five-stage flow container: Eligibility → Information → Documents → Review → Confirmation. Shows all steps from the beginning with completed steps navigable. Auto-saves to localStorage on every step change. Back navigation to any completed step. Each stage is a React child slot the consumer populates with their own content. Bilingual labels via a lang prop.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3" style={{ color: "var(--ph-text-primary)" }}>Reference Code</h2>
            <p>The full reference implementation is available at <code>content/patterns/forms/multi-step-service-flow.mdx</code>. It includes:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>A ServiceFlow container component with step navigation state</li>
              <li>Progress indicator showing all 5 stages with completed/active/future states</li>
              <li>localStorage auto-save with loadSavedState on return</li>
              <li>Styles using CSS custom properties from @pilipinas/themes</li>
              <li>Bilingual support via a <code>lang</code> prop</li>
              <li>Usage example showing how to slot content into each step</li>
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
                    ["--ph-space-2, -3, -4, -6", "Padding and gaps"],
                    ["--ph-font-size-xs, -sm", "Step labels, buttons"],
                    ["--ph-text-primary, -secondary, -tertiary", "Labels, text hierarchy"],
                    ["--ph-blue-100, -500, -600, -700", "Step indicators, primary button"],
                    ["--ph-surface-page, -card, -page-alt", "Container backgrounds"],
                    ["--ph-border-default", "Borders"],
                    ["--ph-radius-md, -lg", "Button and container corners"],
                    ["--ph-motion-duration-fast, -easing-decelerate", "Hover transitions"],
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
              <li>Progress indicator is a nav with aria-label</li>
              <li>Current step marked with aria-current=&quot;step&quot;</li>
              <li>Step content wrapped with aria-live=&quot;polite&quot; for screen reader announcements</li>
              <li>Future steps are disabled (not hidden) — preserved in Tab order</li>
              <li>Back button disabled on first step (same reason)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3" style={{ color: "var(--ph-text-primary)" }}>Related Research</h2>
            <Link href="/research/05-service-flow-ux" style={{ color: "var(--ph-text-link)" }}>
              Research note 05 — Service Flow UX for Public Contexts
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
