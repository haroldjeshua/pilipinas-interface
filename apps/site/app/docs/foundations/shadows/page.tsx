import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { ShadowLab, ShadowScale } from "./shadow-lab";

export const metadata: Metadata = { title: "Shadows" };

export default function ShadowsPage() {
  return (
    <DocsArticle
      kicker="Foundation"
      title="Shadows"
      lede="Elevation is a ladder, not a shadow tuned per part. Each level stacks one more layer, and raised parts count steps up from whatever they sit on."
    >
      <h2 id="scale">Scale</h2>
      <p>
        Eight levels, <code>--shadow-1</code> to <code>--shadow-8</code>. Level 1 is a hairline
        ring with no drop at all. Every step above it adds one soft drop layer. Pick a specimen,
        then walk the level and watch the lift change. The starting level is the one the real
        component resolves to on the page.
      </p>
      <ShadowLab />
      <ShadowScale />

      <h2 id="substrate">Substrate</h2>
      <p>
        Raised parts do not hard-code a level. They read the surface they sit on and count up from
        it. The page is level 1. Menus and popovers sit two steps above their substrate. Dialogs
        sit four steps above. The ladder stops at 8, so a menu inside a dialog inside a panel
        still resolves to a real token. Background and shadow move together: level N pairs{" "}
        <code>bg-surface-N</code> with <code>shadow-surface-N</code>, which is why a menu opened
        inside a dialog stays one step lighter than the dialog instead of melting into it.
      </p>

      <h2 id="parts">Parts</h2>
      <p>
        Every level stacks the same parts. The ring comes first, a 1px line in{" "}
        <code>--shadow-color</code>. Each step above it adds a drop layer. Blur doubles as levels
        climb: 1, 3, 6, 12, 24, 48, 96px, each offset by negative half its blur so the shadow hugs
        the part instead of sliding off it. Dark mode remaps the parts, not the classes. An inset
        highlight joins the ring, the ring and drops darken, and the same{" "}
        <code>shadow-surface-N</code> class renders correctly in both appearances with no dark
        variant at the call site.
      </p>

      <h2 id="in-code">In code</h2>
      <p>
        Reach for the level by relationship, not by pixel. <code>Elevated</code> with{" "}
        <code>offset</code> 2 is a dropdown or popover. <code>offset</code> 4 is a dialog. Select,
        combobox and date-picker menus pin <code>shadowLevel</code> 3 instead, so they read the
        same from the page or from inside a dialog while their background still tracks the
        substrate. Hover raises a surface one step through the hover surface classes. Do not tune
        a one-off shadow on a part. If no level fits, the part is probably at the wrong depth.
      </p>
    </DocsArticle>
  );
}
