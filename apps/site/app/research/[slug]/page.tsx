import { researchSource } from '@/lib/source'
import { getMDXComponents } from '@/components/mdx'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { InlineTOC } from 'fumadocs-ui/components/inline-toc'
import defaultMdxComponents from 'fumadocs-ui/mdx'

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const page = researchSource.getPage([slug])

  if (!page) notFound()

  const MDXContent = page.data.body

  return (
    <main className="flex flex-1 flex-col items-center px-6 py-16">
      <div className="w-full max-w-3xl">
        <Link
          href="/research"
          className="text-sm font-medium mb-8 inline-block text-fd-muted-foreground hover:text-fd-foreground transition-colors"
        >
          ← Back to research
        </Link>
      </div>
      <article className="w-full max-w-3xl flex flex-col">
        <h1 className="mb-2 text-3xl font-bold">{page.data.title}</h1>
        {page.data.description && (
          <p className="mb-8 text-fd-muted-foreground">{page.data.description}</p>
        )}
        <div className="min-w-0">
          <InlineTOC items={page.data.toc} />
          <MDXContent components={{ ...defaultMdxComponents, ...getMDXComponents() }} />
        </div>
      </article>
    </main>
  )
}

export function generateStaticParams() {
  return researchSource.getPages().filter((p) => p.slugs.length > 0).map((page) => ({
    slug: page.slugs[0],
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const page = researchSource.getPage([slug])
  if (!page) return null

  return {
    title: page.data.title,
    description: page.data.description,
  }
}
