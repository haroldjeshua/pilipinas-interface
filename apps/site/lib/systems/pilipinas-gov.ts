/**
 * pilipinas.gov — the first planned implementation of the registry.
 * Not a ratified brand: the implementation is in design in Figma, and this
 * module only carries identity for navigation, the gallery card, and metadata.
 */
export const PILIPINAS_GOV = {
  slug: "pilipinas-gov",
  name: "pilipinas.gov",
  tagline:
    "The national portal — the first implementation of this registry, in design in Figma.",
  agency: "First implementation · built on the @pilipinas registry",
  /** Marker used by the gallery card and the systems rail. */
  ground: "#101114",
  foreground: "#F4F1EA",
  accent: "#C6A13B",
  disclaimer:
    "Pilipinas Interface is an open-source design system. pilipinas.gov is not an official government website or brand; it is the first implementation built on this foundation, shown here as a placeholder while the work is in design.",
} as const;
