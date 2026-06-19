import { contributingSource } from '@/lib/source'
import { getMDXComponents } from '@/components/mdx'
import { notFound } from 'next/navigation'
import defaultMdxComponents from 'fumadocs-ui/mdx'
import { InlineTOC } from 'fumadocs-ui/components/inline-toc'

export default async function Page({
  params,
}: {
  params: Promise<{ slug?: string[] }>
}) {
  const slugs = (await params).slug

  const page = contributingSource.getPage(slugs ?? [])

  if (!page) notFound()

  const MDXContent = page.data.body

  return (
    <article className="w-full max-w-3xl flex flex-col">
      <h1 className="mb-2 text-3xl font-bold">{page.data.title}</h1>
      {page.data.description && (
        <p className="mb-8 text-fd-muted-foreground text-sm">
          {page.data.description}
        </p>
      )}
      <div className="min-w-0">
        <InlineTOC items={page.data.toc} />
        <MDXContent
          components={{ ...defaultMdxComponents, ...getMDXComponents() }}
        />
      </div>
    </article>
  )
}

export function generateStaticParams() {
  const pages = contributingSource.getPages().map((page) => ({
    slug: page.slugs.length > 0 ? page.slugs : undefined,
  }))

  // Ensure root path is generated
  pages.push({ slug: undefined })

  return pages
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>
}) {
  const slugs = (await params).slug
  const page = contributingSource.getPage(slugs ?? [])
  if (!page) return null

  return {
    title: page.data.title,
    description: page.data.description,
  }
}
