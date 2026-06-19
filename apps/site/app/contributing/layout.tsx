import { HomePageLayout } from '@/components/home-layout'
import type { ReactNode } from 'react'

export default function ContributingLayout({ children }: { children: ReactNode }) {
  return <HomePageLayout>{children}</HomePageLayout>
}
