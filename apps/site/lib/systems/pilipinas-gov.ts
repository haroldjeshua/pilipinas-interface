/**
 * Pilipinas — the first planned implementation of the registry.
 * Not a ratified brand and not an official government product: this module
 * only carries identity for navigation, the gallery card and metadata.
 * The route slug keeps its older name so existing links keep working.
 */
export const PILIPINAS_GOV = {
  slug: "pilipinas-gov",
  name: "Pilipinas",
  tagline:
    "An independent, conceptual public information experience. In design.",
  agency: "First implementation · built on the @pilipinas registry",
  /** Marker used by the gallery card and the systems rail. */
  ground: "#101114",
  foreground: "#F4F1EA",
  accent: "#C6A13B",
  disclaimer:
    "Pilipinas Interface is an open-source design system. Pilipinas is an independent, conceptual digital public information experience. It is not an official government website, portal, service or agency, and it is shown here as a placeholder while the work is in design.",
} as const;
