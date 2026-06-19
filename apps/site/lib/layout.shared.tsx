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
        url: '/research',
      },
      {
        text: 'Experiments',
        url: '/experiments',
      },
      {
        text: 'Contributing',
        url: '/contributing',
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
