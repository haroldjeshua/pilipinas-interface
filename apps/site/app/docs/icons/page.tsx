import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { IconGrid } from "./icon-grid";

export const metadata: Metadata = {
  title: "Icons",
};

export default function IconsPage() {
  return (
    <DocsArticle kicker="Foundation" title="Icons" lede="HugeIcons, behind the slot map. Names describe the role, never the glyph.">
      <p>
        Components never import an icon directly. They look one up by its slot name —{" "}
        <code>useIcons()[&quot;sun&quot;]</code> — and the active provider decides which library paints it. Today the
        default is HugeIcons; everything below is the slot map you can override from a single{" "}
        <code>IconProvider</code>.
      </p>
      <IconGrid />
      <p className="text-[13px] text-neutral-500">
        Map them wholesale by replacing the provider at the root, e.g. Tabler or Phosphor — no component
        source changes required.
      </p>
    </DocsArticle>
  );
}
