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
  params: Promise<{ slug: string[] }>
}) {
  const { slug } = await params

  const page = contributingSource.getPage(slug)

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
  return contributingSource
    .getPages()
    .filter((p) => p.slugs.length > 0)
    .map((page) => ({
      slug: page.slugs,
    }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>
}) {
  const { slug } = await params
  const page = contributingSource.getPage(slug)
  if (!page) return null

  return {
    title: page.data.title,
    description: page.data.description,
  }
}
