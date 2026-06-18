// @ts-nocheck
import * as __fd_glob_28 from "../content/docs/patterns/ph-address-input.mdx?collection=docs"
import * as __fd_glob_27 from "../content/docs/patterns/multi-step-service-flow.mdx?collection=docs"
import * as __fd_glob_26 from "../content/docs/patterns/index.mdx?collection=docs"
import * as __fd_glob_25 from "../content/docs/patterns/government-id-input.mdx?collection=docs"
import * as __fd_glob_24 from "../content/docs/patterns/bilingual-field-labels.mdx?collection=docs"
import * as __fd_glob_23 from "../content/docs/introduction/vision.mdx?collection=docs"
import * as __fd_glob_22 from "../content/docs/introduction/roadmap.mdx?collection=docs"
import * as __fd_glob_21 from "../content/docs/introduction/philosophy.mdx?collection=docs"
import * as __fd_glob_20 from "../content/docs/future/wishlist.mdx?collection=docs"
import * as __fd_glob_19 from "../content/docs/future/rfcs.mdx?collection=docs"
import * as __fd_glob_18 from "../content/docs/future/potential-packages.mdx?collection=docs"
import * as __fd_glob_17 from "../content/docs/future/open-ideas.mdx?collection=docs"
import * as __fd_glob_16 from "../content/docs/foundations/typography.mdx?collection=docs"
import * as __fd_glob_15 from "../content/docs/foundations/tokens.mdx?collection=docs"
import * as __fd_glob_14 from "../content/docs/foundations/themes.mdx?collection=docs"
import * as __fd_glob_13 from "../content/docs/foundations/localization.mdx?collection=docs"
import * as __fd_glob_12 from "../content/docs/foundations/accessibility.mdx?collection=docs"
import * as __fd_glob_11 from "../content/docs/index.mdx?collection=docs"
import { default as __fd_glob_10 } from "../content/docs/patterns/meta.json?collection=docs"
import { default as __fd_glob_9 } from "../content/docs/introduction/meta.json?collection=docs"
import { default as __fd_glob_8 } from "../content/docs/future/meta.json?collection=docs"
import { default as __fd_glob_7 } from "../content/docs/foundations/meta.json?collection=docs"
import { default as __fd_glob_6 } from "../content/docs/meta.json?collection=docs"
import * as __fd_glob_5 from "../content/research/05-service-flow-ux.mdx?collection=research"
import * as __fd_glob_4 from "../content/research/04-ph-address-structure.mdx?collection=research"
import * as __fd_glob_3 from "../content/research/03-typography-filipino-english.mdx?collection=research"
import * as __fd_glob_2 from "../content/research/02-color-contrast-outdoor.mdx?collection=research"
import * as __fd_glob_1 from "../content/research/01-filipino-digital-context.mdx?collection=research"
import * as __fd_glob_0 from "../content/experiments/index.mdx?collection=experiments"
import { server } from 'fumadocs-mdx/runtime/server';
import type * as Config from '../source.config';

const create = server<typeof Config, import("fumadocs-mdx/runtime/types").InternalTypeConfig & {
  DocData: {
  }
}>({"doc":{"passthroughs":["extractedReferences"]}});

export const docs = await create.docs("docs", "content/docs", {"meta.json": __fd_glob_6, "foundations/meta.json": __fd_glob_7, "future/meta.json": __fd_glob_8, "introduction/meta.json": __fd_glob_9, "patterns/meta.json": __fd_glob_10, }, {"index.mdx": __fd_glob_11, "foundations/accessibility.mdx": __fd_glob_12, "foundations/localization.mdx": __fd_glob_13, "foundations/themes.mdx": __fd_glob_14, "foundations/tokens.mdx": __fd_glob_15, "foundations/typography.mdx": __fd_glob_16, "future/open-ideas.mdx": __fd_glob_17, "future/potential-packages.mdx": __fd_glob_18, "future/rfcs.mdx": __fd_glob_19, "future/wishlist.mdx": __fd_glob_20, "introduction/philosophy.mdx": __fd_glob_21, "introduction/roadmap.mdx": __fd_glob_22, "introduction/vision.mdx": __fd_glob_23, "patterns/bilingual-field-labels.mdx": __fd_glob_24, "patterns/government-id-input.mdx": __fd_glob_25, "patterns/index.mdx": __fd_glob_26, "patterns/multi-step-service-flow.mdx": __fd_glob_27, "patterns/ph-address-input.mdx": __fd_glob_28, });

export const experiments = await create.doc("experiments", "content/experiments", {"index.mdx": __fd_glob_0, });

export const research = await create.doc("research", "content/research", {"01-filipino-digital-context.mdx": __fd_glob_1, "02-color-contrast-outdoor.mdx": __fd_glob_2, "03-typography-filipino-english.mdx": __fd_glob_3, "04-ph-address-structure.mdx": __fd_glob_4, "05-service-flow-ux.mdx": __fd_glob_5, });