import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared'

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: 'Pilipinas Interface',
    },
    githubUrl: 'https://github.com/haroldjeshua/pilipinas-interface',
    links: [
      {
        text: 'Home',
        url: '/',
      },
    ],
  }
}
