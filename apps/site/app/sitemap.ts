import type { MetadataRoute } from "next";
import { DOCS_GROUPS } from "@/lib/docs-nav";

const BASE = "https://pilipinas.harv.computer";

const TOP_LEVEL = [
  "/",
  "/design.md",
  "/skills.md",
  "/docs",
  "/systems",
  "/patterns",
  "/implementation",
  "/showcase",
  "/contribute",
  "/roadmap",
  "/systems/contribute",
  "/patterns/navigation",
  "/research",
  "/patterns/bilingual-field-labels",
  "/patterns/government-id-input",
  "/patterns/multi-step-service-flow",
  "/patterns/official-receipt",
  "/patterns/ph-address-input",
  "/implementation/pilipinas-gov",
  "/implementation/scholarship-application",
  "/research/01-context",
  "/research/02-contrast",
  "/research/03-typography",
  "/research/04-psgc",
  "/research/05-service-flows",
  "/systems/op-ph",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const docsHrefs = DOCS_GROUPS.flatMap((group) => group.items.map((item) => item.href));
  const paths = Array.from(new Set([...TOP_LEVEL, ...docsHrefs]));
  return paths.map((path) => ({
    url: `${BASE}${path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}

