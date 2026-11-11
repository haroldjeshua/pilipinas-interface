// source.config.ts
import { defineDocs, defineConfig } from "fumadocs-mdx/config";
var docs = defineDocs({
  dir: "content/docs",
  docs: {
    files: ["index.mdx", "how-to-use.mdx", "themes.mdx", "project.mdx"]
  },
  meta: {
    files: ["meta.json"]
  }
});
var source_config_default = defineConfig();
export {
  source_config_default as default,
  docs
};
