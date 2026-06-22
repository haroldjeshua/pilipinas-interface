import { toFumadocsSource } from "fumadocs-mdx/runtime/server";
import { loader } from "fumadocs-core/source";
import { docs, research, experiments, contributing } from "collections/server";

export const source = loader({
  baseUrl: "/docs",
  source: docs.toFumadocsSource(),
});

export const researchSource = loader({
  baseUrl: "/research",
  source: toFumadocsSource(research, []),
});

export const experimentsSource = loader({
  baseUrl: "/experiments",
  source: toFumadocsSource(experiments, []),
});

export const contributingSource = loader({
  baseUrl: "/contributing",
  source: toFumadocsSource(contributing, []),
});
