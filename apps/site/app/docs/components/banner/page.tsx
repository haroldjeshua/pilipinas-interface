import type { Metadata } from "next";
import { ComponentArticle, ComponentSpecimen } from "@/components/component-article";
import { ApiReference, type ApiPart } from "@/components/api-reference";
import {
  BannerDemo,
  BannerStatusDefaultDemo,
  BannerStatusInfoDemo,
  BannerStatusSuccessDemo,
  BannerStatusWarningDemo,
  BannerStatusErrorDemo,
  BannerContrastLowDemo,
  BannerContrastHighDemo,
  BannerAnnouncementDemo,
  BannerDismissibleDemo,
  BannerActionsDemo,
  BannerLinkActionDemo,
  BannerDefaultSizeDemo,
  BannerCompactSizeDemo,
  BannerSystemDemo,
} from "./demo";

export const metadata: Metadata = {
  title: "Banner",
};

const BANNER_API: ApiPart[] = [
  {
    name: "Banner",
    description: "The bar. Owns its dismissal: closing collapses the height, then unmounts.",
    props: [
      { prop: "status", type: '"default" | "info" | "success" | "warning" | "error"', default: '"default"', description: "Sets the icon and the tone. warning and error announce as alert." },
      { prop: "contrast", type: '"low" | "high"', default: '"low"', description: "Low colors only the icon; high tints the whole bar." },
      { prop: "variant", type: '"inline" | "fixed"', default: '"inline"', description: "Inline in the page flow, or full-bleed and sticky above the nav." },
      { prop: "dismissible", type: "boolean", default: "false", description: "Shows the ✕. Dismissing collapses the height so content below slides up." },
      { prop: "open", type: "boolean", description: "Controls visibility. Omitted, the ✕ hides the banner itself." },
      { prop: "onDismiss", type: "() => void", description: "Called when the ✕ is pressed, before visibility changes." },
      { prop: "dismissLabel", type: "string", default: '"Dismiss"', description: "Accessible name for the ✕." },
      { prop: "icon", type: "IconComponent", description: "Replaces the status glyph from the slot map." },
      { prop: "size", type: '"default" | "compact"', default: "SizeProvider", description: "Steps inset, glyph and type down one rung." },
      { prop: "motion", type: "BannerMotionConfig", default: "bannerMotion", description: "Overrides the appear and dismiss values for this banner." },
    ],
  },
  {
    name: "BannerTitle",
    description: "The one-line message.",
    props: [{ prop: "…p props", type: "HTMLAttributes", description: "Semibold subtitle role at the active size." }],
  },
  {
    name: "BannerDescription",
    description: "Optional detail under the title.",
    props: [{ prop: "…p props", type: "HTMLAttributes", description: "Foreground text, like the title: muted grey fails contrast on tinted fills." }],
  },
  {
    name: "BannerActions",
    description: "Up to three BannerAction. Drops under the text when there is a description or the bar is narrower than 24rem.",
    props: [{ prop: "…div props", type: "HTMLAttributes", description: "Flex row with the ladder gap." }],
  },
  {
    name: "BannerAction",
    description: "The library Button at compact size, or a link.",
    props: [
      { prop: "variant", type: '"primary" | "secondary" | "ghost"', default: '"secondary"', description: "Button style. Primary is ink on every status." },
      { prop: "href", type: "string", description: "Renders an anchor instead of a button." },
      { prop: "external", type: "boolean", default: "false", description: "Opens the href in a new tab." },
      { prop: "onClick", type: "(event) => void", description: "Called on click." },
    ],
  },
];

export default function BannerPage() {
  return (
    <ComponentArticle
      slug="banner"
      title="Banner"
      previewLabel="Inline advisory"
      lede="A page-level status bar: an announcement above the nav, or an advisory at the top of the content. It owns its dismiss, and dismissing collapses the height instead of leaving a dead overlay."
    >
      <BannerDemo />

      <h2 id="announcement">Announcement bar</h2>
      <ComponentSpecimen
        title="fixed · above nav"
        code={`<Banner status="info" contrast="high" variant="fixed" dismissible>
  <BannerTitle>Pilipinas Interface v0.1 is out</BannerTitle>
  <BannerDescription>Read the release notes.</BannerDescription>
  <BannerActions>
    <BannerAction variant="ghost" href="#release-notes">Release notes</BannerAction>
  </BannerActions>
</Banner>
<SiteNav />`}
      >
        <BannerAnnouncementDemo />
      </ComponentSpecimen>
      <p>
        <code>variant="fixed"</code> is the announcement bar: full-bleed, square corners, no
        frame, sticking to the top of its scroll container above the main nav. Use it for offers,
        release news and service notices that belong to the whole site. <code>inline</code> is the
        advisory that sits in the page content.
      </p>

      <h2 id="statuses">Statuses</h2>
      <ComponentSpecimen title="default" code={`<Banner status="default">…</Banner>`}>
        <BannerStatusDefaultDemo />
      </ComponentSpecimen>
      <ComponentSpecimen title="info" code={`<Banner status="info">…</Banner>`}>
        <BannerStatusInfoDemo />
      </ComponentSpecimen>
      <ComponentSpecimen title="success" code={`<Banner status="success">…</Banner>`}>
        <BannerStatusSuccessDemo />
      </ComponentSpecimen>
      <ComponentSpecimen title="warning" code={`<Banner status="warning">…</Banner>`}>
        <BannerStatusWarningDemo />
      </ComponentSpecimen>
      <ComponentSpecimen title="error" code={`<Banner status="error">…</Banner>`}>
        <BannerStatusErrorDemo />
      </ComponentSpecimen>
      <p>
        The status sets the icon and the tone. <code>warning</code> and <code>error</code> announce
        as <code>role="alert"</code>; the rest wait as <code>status</code>. Pass <code>role</code>{" "}
        to override. Text stays foreground on every status, so contrast does not depend on the hue.
      </p>

      <h2 id="contrast">Contrast</h2>
      <ComponentSpecimen title="low" code={`<Banner status="warning" contrast="low">…</Banner>`}>
        <BannerContrastLowDemo />
      </ComponentSpecimen>
      <ComponentSpecimen title="high" code={`<Banner status="warning" contrast="high">…</Banner>`}>
        <BannerContrastHighDemo />
      </ComponentSpecimen>
      <p>
        Low keeps a neutral fill and colors only the icon. High adds a light wash of the status
        color behind the text. Reserve high for when the notice is the point of the page.
      </p>

      <h2 id="dismissible">Dismissible</h2>
      <ComponentSpecimen
        title="dismissible · collapse"
        code={`<Banner status="warning" contrast="high" dismissible
  open={open} onDismiss={() => setOpen(false)}>
  <BannerTitle>API key expires soon</BannerTitle>
  <BannerDescription>Rotate it before requests start failing.</BannerDescription>
</Banner>`}
      >
        <BannerDismissibleDemo />
      </ComponentSpecimen>
      <p>
        The ✕ collapses the banner&apos;s height so the content below slides up, then removes it;
        keyboard focus inside is handed to a neighbour. Omitting <code>open</code> lets the banner
        hide itself; controlling it keeps the decision in your state. Public advisories and
        emergency notices are never dismissed automatically.
      </p>

      <h2 id="actions">Actions</h2>
      <ComponentSpecimen
        title="primary · secondary · ghost"
        code={`<BannerActions>
  <BannerAction variant="primary">Review changes</BannerAction>
  <BannerAction variant="secondary">Changelog</BannerAction>
  <BannerAction variant="ghost">Ignore</BannerAction>
</BannerActions>`}
      >
        <BannerActionsDemo />
      </ComponentSpecimen>
      <ComponentSpecimen
        title="link action"
        code={`<BannerAction variant="primary" href="#release-notes">
  Read notes
</BannerAction>`}
      >
        <BannerLinkActionDemo />
      </ComponentSpecimen>
      <p>
        Up to three actions. The primary sits at the edge on a title row and leads when the row
        drops under a description. <code>href</code> renders a link; <code>external</code> opens it
        in a new tab.
      </p>

      <h2 id="sizes">Sizes</h2>
      <ComponentSpecimen title="default" code={`<Banner status="info" size="default">…</Banner>`}>
        <BannerDefaultSizeDemo />
      </ComponentSpecimen>
      <ComponentSpecimen title="compact" code={`<Banner status="info" size="compact">…</Banner>`}>
        <BannerCompactSizeDemo />
      </ComponentSpecimen>
      <p>
        Compact steps the inset, glyph and type down one rung for dense surfaces. Omit{" "}
        <code>size</code> to follow the surrounding size context.
      </p>

      <h2 id="in-a-system">In a system</h2>
      <ComponentSpecimen
        title="OP PH"
        code={`<SystemTheme slug="op-ph">
  <Banner status="default">
    <BannerTitle>Summaries are labelled</BannerTitle>
    <BannerDescription>Type, number and signed date travel with each issuance.</BannerDescription>
  </Banner>
</SystemTheme>`}
      >
        <BannerSystemDemo />
      </ComponentSpecimen>
      <p>
        A System dresses the same banner: voice, spacing and accent come from the theme scope,
        while the status mapping and collapse stay inherited.
      </p>

      <ApiReference parts={BANNER_API} />

      <h2 id="banner-vs-alert">Banner vs Alert</h2>
      <p>
        Banner is page-level and owns its dismissal: the announcement above the nav, or the
        advisory at the top of the content, with a height collapse when closed.{" "}
        <a href="/docs/components/alert">Alert</a> is region-level: a callout inside a card or
        form that stays in flow and keeps no visibility state of its own. The{" "}
        <a href="/docs/components/alert#alert-vs-banner">side-by-side table</a> lives on the Alert
        page. Pick by scope; never stack both for the same message.
      </p>

      <h2 id="accessibility">Accessibility</h2>
      <p>
        Warning and error interrupt a screen reader as <code>alert</code>; the rest announce as{" "}
        <code>status</code>. The dismiss button is named. Color reinforces the status but never
        replaces the words, and dismissal is always a user action.
      </p>

      <h2>Related</h2>
      <p>
        Status colors map to <a href="/docs/foundations/colors">Colors</a>; motion follows{" "}
        <a href="/docs/foundations/motion">Motion &amp; Transitions</a>. Urgency semantics belong
        to the optional civic expression, described in{" "}
        <a href="/docs/foundations/expressions">Expressions</a>.
      </p>
    </ComponentArticle>
  );
}
