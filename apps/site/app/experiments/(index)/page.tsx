import { experimentsSource } from '@/lib/source'
import Link from 'next/link'

export default function ExperimentsPage() {
  const posts = experimentsSource.getPages().filter((p) => p.slugs.length > 0)

  return (
    <main className="flex flex-1 flex-col items-center px-6 py-16">
      <div className="w-full max-w-3xl">
        <h1 className="text-2xl font-semibold mb-2">Experiments</h1>
        <p className="text-sm mb-10 text-fd-muted-foreground">
          Experimental patterns, explorations, and work-in-progress ideas.
        </p>

        {posts.length === 0 ? (
          <div className="rounded-xl border border-fd-border p-12 text-center">
            <p className="text-fd-muted-foreground">
              No experiments yet. Check back soon.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {posts.map((post) => (
              <Link
                key={post.url}
                href={post.url}
                className="block rounded-xl border border-fd-border p-6 transition-all hover:border-fd-border-hover hover:shadow-sm bg-fd-card"
              >
                <article>
                  <h2 className="text-lg font-medium mb-1.5">
                    {post.data.title}
                  </h2>
                  {post.data.description && (
                    <p className="text-sm leading-relaxed text-fd-muted-foreground">
                      {post.data.description}
                    </p>
                  )}
                </article>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
