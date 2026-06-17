import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared'

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: 'Pilipinas Interface',
    },
    githubUrl: 'https://github.com/haroldjeshua/pilipinas-interface',
    links: [
      {
        text: 'Docs',
        url: '/docs',
      },
      {
        text: 'Research',
        url: '/docs/research',
      },
      {
        text: 'Patterns',
        url: '/docs/patterns',
      },
      {
        text: 'Foundations',
        url: '/docs/foundations',
      },
      {
        text: 'Experiments',
        url: '/docs/experiments',
      },
      {
        text: 'Future',
        url: '/docs/future',
      },
    ],
  }
}

export function docsOptions(): BaseLayoutProps {
  return {
    nav: {
      title: 'Pilipinas Interface',
    },
    githubUrl: 'https://github.com/haroldjeshua/pilipinas-interface',
  }
}
