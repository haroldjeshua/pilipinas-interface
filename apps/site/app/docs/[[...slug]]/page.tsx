import { source } from '@/lib/source'
import { getMDXComponents } from '@/components/mdx'
import defaultMdxComponents from 'fumadocs-ui/mdx'
import { notFound } from 'next/navigation'

export default async function Page({
  params,
}: {
  params: Promise<{ slug?: string[] }>
}) {
  const { slug } = await params
  const page = source.getPage(slug)

  if (!page) {
    notFound()
  }

  const MDXContent = page.data.body

  return (
    <MDXContent
      components={{
        ...defaultMdxComponents,
        ...(await getMDXComponents()),
      }}
    />
  )
}

export function generateStaticParams() {
  return source.getPages().map((page) => ({
    slug: page.slugs,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>
}) {
  const { slug } = await params
  const page = source.getPage(slug)
  if (!page) return null

  return {
    title: page.data.title,
    description: page.data.description,
  }
}
