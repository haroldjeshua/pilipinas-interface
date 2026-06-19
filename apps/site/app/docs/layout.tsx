import { DocsLayout } from 'fumadocs-ui/layouts/docs'
import type { ReactNode } from 'react'
import { docsOptions } from '@/lib/layout.shared'
import { source } from '@/lib/source'

export default function Layout({ children }: { children: ReactNode }) {
  const tree = source.getPageTree()

  const enhancedTree = {
    ...tree,
    children: [
      ...tree.children,
      { type: 'separator' as const },
      {
        type: 'page' as const,
        name: 'Research',
        url: '/research',
      },
      {
        type: 'page' as const,
        name: 'Experiments',
        url: '/experiments',
      },
      { type: 'separator' as const },
      {
        type: 'page' as const,
        name: 'Contributing',
        url: '/contributing',
      },
    ],
  }

  return (
    <DocsLayout
      {...docsOptions()}
      tree={enhancedTree}
      tabs={false}
      sidebar={{
        defaultOpenLevel: 0,
      }}
    >
      {children}
    </DocsLayout>
  )
}
