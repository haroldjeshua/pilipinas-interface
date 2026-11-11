// @ts-nocheck
import { browser } from 'fumadocs-mdx/runtime/browser';
import type * as Config from '../source.config';

const create = browser<typeof Config, import("fumadocs-mdx/runtime/types").InternalTypeConfig & {
  DocData: {
  }
}>();
const browserCollections = {
  docs: create.doc("docs", {"how-to-use.mdx": () => import("../content/docs/how-to-use.mdx?collection=docs"), "index.mdx": () => import("../content/docs/index.mdx?collection=docs"), "project.mdx": () => import("../content/docs/project.mdx?collection=docs"), "themes.mdx": () => import("../content/docs/themes.mdx?collection=docs"), }),
};
export default browserCollections;