import { contributingSource } from '@/lib/source'
import { getMDXComponents } from '@/components/mdx'
import {
  DocsBody,
  DocsPage,
} from 'fumadocs-ui/layouts/docs/page'
import { notFound } from 'next/navigation'

export default async function Page({
  params,
}: {
  params: Promise<{ slug?: string[] }>
}) {
  const slugs = (await params).slug
  const page = contributingSource.getPage(slugs ?? ['overview'])

  if (!page) notFound()

  const MDXContent = page.data.body

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      <DocsBody>
        <MDXContent
          components={getMDXComponents()}
        />
      </DocsBody>
    </DocsPage>
  )
}

export function generateStaticParams() {
  return contributingSource.getPages().map((page) => ({
    slug: page.slugs.length > 0 ? page.slugs : undefined,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>
}) {
  const slugs = (await params).slug
  const page = contributingSource.getPage(slugs ?? ['overview'])
  if (!page) return null

  return {
    title: page.data.title,
    description: page.data.description,
  }
}
