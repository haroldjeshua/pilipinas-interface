// @ts-nocheck
import * as __fd_glob_4 from "../content/docs/themes.mdx?collection=docs"
import * as __fd_glob_3 from "../content/docs/project.mdx?collection=docs"
import * as __fd_glob_2 from "../content/docs/index.mdx?collection=docs"
import * as __fd_glob_1 from "../content/docs/how-to-use.mdx?collection=docs"
import { default as __fd_glob_0 } from "../content/docs/meta.json?collection=docs"
import { server } from 'fumadocs-mdx/runtime/server';
import type * as Config from '../source.config';

const create = server<typeof Config, import("fumadocs-mdx/runtime/types").InternalTypeConfig & {
  DocData: {
  }
}>({"doc":{"passthroughs":["extractedReferences"]}});

export const docs = await create.docs("docs", "content/docs", {"meta.json": __fd_glob_0, }, {"how-to-use.mdx": __fd_glob_1, "index.mdx": __fd_glob_2, "project.mdx": __fd_glob_3, "themes.mdx": __fd_glob_4, });