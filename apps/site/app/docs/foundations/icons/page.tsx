import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { IconGrid } from "./icon-grid";

export const metadata: Metadata = {
  title: "Icons",
};

export default function IconsPage() {
  return (
    <DocsArticle
      kicker="Foundation"
      title="Icons"
      lede="One icon set behind a role-based slot map. Components ask for a role, never a glyph, and the provider at the root decides what paints it."
    >
      <h2 id="how-it-works">How it works</h2>
      <p>
        A component reads <code>useIcons()</code> and looks up a slot such as{" "}
        <code>icons[&quot;arrow-right&quot;]</code>. Slot names describe the role the icon plays,
        not the shape of the drawing. Replacing the map on <code>IconProvider</code> at the root
        changes every component at once; no component source is edited.
      </p>
      <p>
        The default set draws on a 24px grid with a 2px keyline, and the site's interface uses its
        stroke treatment with rounded corners. Components scale the glyph with
        their own size step: 16px at default, 14px at compact. The gallery below renders every slot
        at 16, 24 or 32px: 16 matches controls and dense rows, 24 is the baseline, and 32 suits a
        standalone icon. A 44px minimum belongs to the touch target of the control, not the glyph.
        Decorative icons are hidden from assistive technology; an icon-only control still needs an
        accessible name from its label.
      </p>

      <h2 id="slot-map">Slot map</h2>
      <p>
        Search by slot name, then click a tile to copy the expression a component would use. The
        Style and Corners filters change only the preview. They start on the treatment this site
        ships; the slot name never changes with the drawing.
      </p>
      <IconGrid />

      <h2 id="related">Related</h2>
      <p>
        Icon slots are consumed by controls such as <code>Button</code>, <code>Badge</code> and{" "}
        <code>Banner</code>. Their sizes follow the shared size context; see{" "}
        <a href="/docs/foundations/typography">Typography</a> for the type roles those controls pair with.
      </p>

      <h2 id="credit">Source and credit</h2>
      <p>
        The default drawings come from <a href="https://keylineicons.com/">Keyline Icons</a>, used
        under the MIT license. The slot map in this repository is our own: it names roles, not the
        set&rsquo;s glyph names, so a different icon set can be swapped in without editing any
        component. Brand marks are the exception and stay brand marks. The GitHub logo is drawn as
        its own filled SVG rather than borrowed from the icon set.
      </p>
      <p>
        The full license and attribution inventory for every font, icon and upstream component
        lives in <code>ATTRIBUTION.md</code> at the repository root. That file is the canonical
        record, kept accurate as dependencies change; this page is the reader-friendly pointer to it.
      </p>
    </DocsArticle>
  );
}
