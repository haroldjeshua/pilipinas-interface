import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { NestingLab, NestingSpecimenLab, RadiusLab } from "./radius-lab";

export const metadata: Metadata = { title: "Radius" };

export default function RadiusPage() {
  return (
    <DocsArticle
      kicker="Foundation"
      title="Radius"
      lede="Corners come from the shape variant. Sharp, Rounded and Pill set every radius in the system at once, so a part never picks its own curve."
    >
      <h2 id="shapes">Shapes</h2>
      <p>
        Components read corner radius from shape roles: <code>button</code>, <code>input</code>,{" "}
        <code>item</code>, <code>mergedBg</code> and <code>container</code>. The active variant
        supplies the pixels. Rounded is the default. Sharp renders at 1px instead of 0 so corners
        still anti-alias. Pill pairs 20px items with 24px containers, which keeps nested corners
        parallel. Switch the variant and every specimen corner follows.
      </p>
      <RadiusLab />
      <p>
        Pick the class by the role of the part, not by the pixels you want today. A button and a
        field take the same radius in every variant because they sit at the same depth. Containers
        sit one step outside items, so a card corner and the row inside it stay parallel.
      </p>

      <h2 id="nesting">Nesting</h2>
      <p>
        A rounded part inside a rounded part keeps a uniform gap only when the outer radius is
        the inner radius plus the gap: <code>R = r + d</code>. Both arcs then share one centre
        and the gap measures <code>d</code> everywhere. Give both parts the same radius instead
        and the gap bulges along the corner diagonal to <code>d√2</code>, about 1.41 times the
        padding you set. The eye reads that bulge as a sloppy corner even when the padding is
        identical on the straight edges. This relation is proved in Lean in{" "}
        <a href="https://github.com/steveruizok/radius-proof" target="_blank" rel="noreferrer">
          radius-proof
        </a>
        . Our <code>nestedRadius()</code> helper rearranges the same law: inner radius equals
        outer radius minus inset and border, clamped at zero. Past that clamp no uniform inner
        corner exists, so the inner part goes square.
      </p>
      <NestingLab />
      <p>
        The same law inside a part tree. The container takes the variant radius, the nested panel
        takes <code>nestedRadius()</code> for the chosen inset, and the field and buttons inside
        keep their shape roles. Change the variant or the inset and every corner in the specimen
        follows in real time. Push the inset past the container radius and the nested panel goes
        square while the container stays round. That clamp is the law running out of room.
      </p>
      <NestingSpecimenLab />
      <p className="text-[12px] text-neutral-500 dark:text-neutral-400">
        Credit: the corner diagrams on this page follow{" "}
        <a href="https://github.com/steveruizok/radius-proof" target="_blank" rel="noreferrer">
          radius-proof
        </a>{" "}
        by steveruizok, a machine-checked Lean 4 proof that <code>R = r + d</code> is the only
        uniform option (MIT licensed). The specimen lab above applies the same law with{" "}
        <code>nestedRadius()</code>.
      </p>

      <h2 id="popups">Popups cap at Rounded</h2>
      <p>
        Menus, select lists and popovers never take the Pill variant. Pill corners distort{" "}
        <code>usePopupShape</code> padding at menu scale and skew the corner shadows. Sharp carries
        over instead, so a sharp interface gets sharp menus. The popup specimen above stays at
        Rounded in Pill mode for exactly this reason.
      </p>

      <h2 id="in-code">In code</h2>
      <p>
        <code>useShape()</code> returns the active role classes and their numeric radii for parts
        that animate individual corners. <code>usePopupShape()</code> returns the capped set for
        popup shells. <code>nestedRadius(outer, inset, borderWidth)</code> computes concentric
        corners for hand-built nesting. The provider also publishes the radius as{" "}
        <code>--shape-input-radius</code>, so plain CSS consumers like the shared focus ring stay
        in sync with the React tree.
      </p>
    </DocsArticle>
  );
}
