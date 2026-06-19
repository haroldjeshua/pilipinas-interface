import { contributingSource } from '@/lib/source'
import { getMDXComponents } from '@/components/mdx'
import {
  DocsBody,
  DocsPage,
} from 'fumadocs-ui/layouts/docs/page'
import { notFound } from 'next/navigation'

export default async function Page() {
  const page = contributingSource.getPage(['overview'])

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

export async function generateMetadata() {
  const page = contributingSource.getPage(['overview'])
  if (!page) return null

  return {
    title: page.data.title,
    description: page.data.description,
  }
}
