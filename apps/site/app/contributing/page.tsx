import Link from 'next/link'

const categories = [
  {
    title: 'Themes',
    description: 'Create and contribute color themes — default, cultural, or sector-specific. The token system supports custom overrides via data-ph-theme attributes.',
    links: [
      { href: '/docs/foundations/themes/creating-a-theme', label: 'Creating a theme' },
      { href: '/docs/foundations/themes/contributing-a-theme', label: 'Contributing a theme' },
    ],
  },
  {
    title: 'Localization',
    description: 'Extend language support beyond Filipino and English. Regional languages (Cebuano, Ilocano, Hiligaynon, and others) are a known gap — contributions here are especially welcome.',
    links: [
      { href: '/docs/foundations/localization', label: 'Localization page' },
    ],
  },
  {
    title: 'Patterns',
    description: 'Document and submit reusable UI patterns with problem statements, reasoning, reference code, and accessibility notes. Each pattern must pass the project\'s four gates before being accepted.',
    links: [
      { href: '/patterns', label: 'Pattern library' },
      { href: '/docs/foundations/themes/contributing-a-theme', label: 'Pattern submission guide (coming)' },
    ],
  },
  {
    title: 'Ideas & Future',
    description: 'The /future section tracks open ideas, companion projects, and the backlog. If you see something marked "available" or "watching" that interests you, pick it up.',
    links: [
      { href: '/docs/future', label: 'Future / open ideas' },
    ],
  },
  {
    title: 'Research',
    description: 'Publish research notes on Filipino digital context, user behavior, accessibility, or any topic that informs the project\'s design decisions. Research is the load-bearing wall — everything builds on it.',
    links: [
      { href: '/research', label: 'Research notes' },
    ],
  },
  {
    title: 'Experiments',
    description: 'Ship half-baked thinking without the pressure of a finished pattern. Experiments can graduate to full patterns when they earn it.',
    links: [
      { href: '/experiments', label: 'Experiments' },
    ],
  },
]

export default function ContributingPage() {
  return (
    <main className="flex flex-1 flex-col items-center px-6 py-16">
      <div className="w-full max-w-3xl">
        <h1 className="text-2xl font-semibold mb-2">Contributing</h1>
        <p className="text-sm mb-10 text-fd-muted-foreground">
          Pilipinas Interface is a broad ecosystem. Ways to contribute vary by layer.
        </p>

        <div className="space-y-8">
          {categories.map((cat) => (
            <article key={cat.title} className="rounded-xl border border-fd-border p-6">
              <h2 className="text-lg font-medium mb-2">{cat.title}</h2>
              <p className="text-sm leading-relaxed text-fd-muted-foreground mb-4">
                {cat.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {cat.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="inline-flex items-center gap-1 text-sm font-medium text-fd-primary hover:opacity-80 transition-opacity"
                  >
                    {link.label}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}
