import { source } from "@/lib/source";

export function getDocsTree() {
  const tree = source.getPageTree();

  return {
    ...tree,
    children: [
      ...tree.children,
      {
        type: "page" as const,
        name: "Patterns",
        url: "/docs/foundations/patterns",
      },
      { type: "separator" as const },
      {
        type: "page" as const,
        name: "Research",
        url: "/research",
      },
      {
        type: "page" as const,
        name: "Experiments",
        url: "/experiments",
      },
      { type: "separator" as const },
      {
        type: "folder" as const,
        name: "Contributing",
        children: [
          { type: "page" as const, name: "Overview", url: "/contributing" },
          {
            type: "page" as const,
            name: "Themes",
            url: "/contributing/themes",
          },
          {
            type: "page" as const,
            name: "Patterns",
            url: "/contributing/patterns",
          },
          {
            type: "page" as const,
            name: "Research",
            url: "/contributing/research",
          },
          {
            type: "page" as const,
            name: "Localization",
            url: "/contributing/localization",
          },
          {
            type: "page" as const,
            name: "Experiments",
            url: "/contributing/experiments",
          },
          {
            type: "page" as const,
            name: "Ideas & Backlog",
            url: "/contributing/ideas-and-backlog",
          },
          {
            type: "page" as const,
            name: "Acknowledgments",
            url: "/contributing/acknowledgments",
          },
        ],
      },
    ],
  };
}
