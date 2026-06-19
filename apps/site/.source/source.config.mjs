// source.config.ts
import { defineDocs, defineCollections, defineConfig } from "fumadocs-mdx/config";
import { pageSchema } from "fumadocs-core/source/schema";
import { z } from "zod";
var docs = defineDocs({
  dir: "content/docs"
});
var noteSchema = pageSchema.extend({
  title: z.string(),
  description: z.string().optional()
});
var research = defineCollections({
  type: "doc",
  dir: "content/research",
  schema: noteSchema
});
var experiments = defineCollections({
  type: "doc",
  dir: "content/experiments",
  schema: noteSchema
});
var contributing = defineCollections({
  type: "doc",
  dir: "content/contributing",
  schema: noteSchema
});
var source_config_default = defineConfig();
export {
  contributing,
  source_config_default as default,
  docs,
  experiments,
  research
};
