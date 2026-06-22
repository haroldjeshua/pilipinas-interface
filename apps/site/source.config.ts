import { defineDocs, defineCollections, defineConfig } from "fumadocs-mdx/config";
import { pageSchema } from "fumadocs-core/source/schema";
import { z } from "zod";

export const docs = defineDocs({
  dir: "content/docs",
});

const noteSchema = pageSchema.extend({
  title: z.string(),
  description: z.string().optional(),
});

export const research = defineCollections({
  type: "doc",
  dir: "content/research",
  schema: noteSchema,
});

export const experiments = defineCollections({
  type: "doc",
  dir: "content/experiments",
  schema: noteSchema,
});

export const contributing = defineCollections({
  type: "doc",
  dir: "content/contributing",
  schema: noteSchema,
});

export default defineConfig();
