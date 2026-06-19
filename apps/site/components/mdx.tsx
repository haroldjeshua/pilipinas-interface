import defaultMdxComponents from 'fumadocs-ui/mdx'
import type { MDXComponents } from 'mdx/types'
import {
  BarangayCard,
  WeatherBulletin,
  ServiceStatus,
  GovernmentIdInput,
  ShowcaseWrapper,
} from './theme-showcase'

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    BarangayCard,
    WeatherBulletin,
    ServiceStatus,
    GovernmentIdInput,
    ShowcaseWrapper,
    ...components,
  }
}
