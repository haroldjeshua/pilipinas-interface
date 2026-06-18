import { researchSource } from '@/lib/source'
import Link from 'next/link'

export default function ResearchPage() {
  const posts = researchSource.getPages().filter((p) => p.slugs.length > 0)

  return (
    <main className="flex flex-1 flex-col items-center px-6 py-16">
      <div className="w-full max-w-3xl">
        <h1 className="text-2xl font-semibold mb-2">Research</h1>
        <p className="text-sm mb-10 text-fd-muted-foreground">
          Research notes informing the Pilipinas Interface design system.
        </p>

        <div className="space-y-6">
          {posts.map((post) => (
            <article
              key={post.url}
              className="rounded-xl border border-fd-border p-6 transition-colors hover:border-fd-border-hover bg-fd-card"
            >
              <div className="flex items-start justify-between mb-2">
                <h2 className="text-lg font-medium">
                  <Link href={post.url} className="hover:opacity-80 transition-opacity">
                    {post.data.title}
                  </Link>
                </h2>
              </div>
              {post.data.description && (
                <p className="text-sm leading-relaxed text-fd-muted-foreground">
                  {post.data.description}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}
