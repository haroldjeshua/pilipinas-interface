import { defineDocs, defineConfig } from "fumadocs-mdx/config";

export const docs = defineDocs({
  dir: "content/docs",
  docs: {
    files: ["index.mdx", "how-to-use.mdx", "themes.mdx", "project.mdx"],
  },
  meta: {
    files: ["meta.json"],
  },
});

export default defineConfig();
