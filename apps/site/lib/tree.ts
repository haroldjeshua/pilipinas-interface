export function getDocsTree() {
  return {
    name: "Docs",
    children: [
      { type: "separator" as const, name: "Start" },
      { type: "page" as const, name: "Overview", url: "/docs" },
      { type: "page" as const, name: "How to use", url: "/docs/how-to-use" },
      { type: "separator" as const, name: "Package" },
      { type: "page" as const, name: "Themes", url: "/docs/themes" },
      { type: "separator" as const, name: "Repository" },
      { type: "page" as const, name: "Project", url: "/docs/project" },
    ],
  };
}
