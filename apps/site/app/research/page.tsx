import Link from "next/link";

const notes = [
  {
    slug: "01-filipino-digital-context",
    title: "The Filipino Digital Context",
    summary:
      "Device mix, connectivity patterns, data costs, and usage behaviors that define the Filipino internet experience. Foundation-level research framing every design decision.",
    date: "2026-06-16",
  },
  {
    slug: "02-color-contrast-outdoor",
    title: "Outdoor Color Contrast in Tropical Light",
    summary:
      "Contrast ratios calibrated for outdoor reading under the Philippine sun. Addresses glare, ambient light, and screen reflectance that standard WCAG ratios miss.",
    date: "2026-06-16",
  },
  {
    slug: "03-typography-filipino-english",
    title: "Bilingual Typography: Filipino & English",
    summary:
      "Type scale, line height, and readability considerations for interfaces switching between Filipino and English. Covers affixation-induced line length, vowel-heavy syllables, and font availability.",
    date: "2026-06-16",
  },
  {
    slug: "04-ph-address-structure",
    title: "Philippine Address Structure: PSGC and Input UX",
    summary:
      "How PSGC hierarchy works, the five most common failure modes in existing address inputs, and the UX requirements for a cascading address pattern that solves this once for the ecosystem.",
    date: "2026-06-16",
  },
  {
    slug: "05-service-flow-ux",
    title: "Service Flow UX for Public Contexts",
    summary:
      "Multi-step flow patterns designed for public service transactions: five-stage structure, error handling, session resilience, progress indication, and bilingual support.",
    date: "2026-06-16",
  },
];

export default function ResearchPage() {
  return (
    <div className="min-h-dvh" style={{ backgroundColor: "var(--ph-surface-page)", color: "var(--ph-text-primary)" }}>
      <div className="max-w-3xl mx-auto px-6 py-16">
        <Link
          href="/"
          className="text-xs font-medium mb-8 inline-block"
          style={{ color: "var(--ph-text-tertiary)" }}
        >
          ← Back to home
        </Link>

        <h1 className="text-2xl font-semibold mb-2">Research Notes</h1>
        <p className="text-sm mb-10" style={{ color: "var(--ph-text-secondary)" }}>
          Design research informing the Pilipinas Interface token system. These notes capture the{" "}
          <em>why</em> behind every token decision.
        </p>

        <div className="space-y-6">
          {notes.map((note) => (
            <article
              key={note.slug}
              className="rounded-xl border p-6 transition-colors duration-150 hover:border-[var(--ph-border-hover)]"
              style={{
                backgroundColor: "var(--ph-surface-card)",
                borderColor: "var(--ph-border-default)",
              }}
            >
              <div className="flex items-start justify-between mb-2">
                <h2 className="text-lg font-medium">
                  <Link
                    href={`/docs/research/${note.slug}`}
                    style={{ color: "var(--ph-text-link)" }}
                    className="hover:opacity-80 transition-opacity"
                  >
                    {note.title}
                  </Link>
                </h2>
                <span className="text-xs font-mono shrink-0 ml-4" style={{ color: "var(--ph-text-tertiary)" }}>
                  {note.date}
                </span>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "var(--ph-text-secondary)" }}>
                {note.summary}
              </p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
