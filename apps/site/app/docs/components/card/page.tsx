import type { Metadata } from "next";
import { ComponentArticle, ComponentSpecimen } from "@/components/component-article";
import { ApiReference, type ApiPart } from "@/components/api-reference";
import {
  CardCtaDemo,
  CardDemo,
  CardInlineDemo,
  CardMetricsDemo,
  CardNestedDemo,
  CardServicesDemo,
  CardStatesDemo,
} from "./demo";

export const metadata: Metadata = {
  title: "Card",
};

const CARD_API: ApiPart[] = [
  {
    name: "Card",
    description: "One record or tile. A surface one step above its substrate; inert until it gets href or onClick.",
    props: [
      { prop: "href", type: "string", description: "Makes the whole card a stretched link. Requires label." },
      { prop: "onClick", type: "() => void", description: "Makes the whole card a stretched button. Requires label." },
      { prop: "label", type: "string", description: "Accessible name for the stretched link or button." },
      { prop: "external", type: "boolean", description: "Opens href in a new tab." },
      { prop: "selected", type: "boolean", default: "false", description: "Persistent selected fill; title takes semibold weight. aria-pressed on the stretched button." },
      { prop: "disabled", type: "boolean", default: "false", description: "Drops the overlay entirely, so the card leaves the tab order, not just pointer events." },
      { prop: "dismissible", type: "boolean", default: "false", description: "Shows a dismiss control in the corner." },
      { prop: "dismissOnHover", type: "boolean", default: "true", description: "Reveals the dismiss control on hover or focus instead of always showing it." },
      { prop: "onDismiss", type: "() => void", description: "Called by the dismiss control." },
      { prop: "size", type: '"default" | "compact"', description: "Pins the density step for this card and everything inside it. Omit to follow the surrounding size context." },
    ],
  },
  {
    name: "CardGroup",
    description: "Owns collection layout: columns, shared or separated frames, dividers, and the fluid hover highlight.",
    props: [
      { prop: "orientation", type: '"card" | "inline"', default: '"card"', description: "Stacked tiles, or horizontal rows with a trailing footer slot." },
      { prop: "columns", type: "number", default: "1", description: "Grid columns. Above 1, fluid hover works in two dimensions." },
      { prop: "border", type: '"none" | "outlined"', default: '"none"', description: "Borderless divided block by default; outlined draws one shared frame, or one per separated tile." },
      { prop: "separated", type: "boolean", default: "false", description: "Individually shaped tiles with a gap instead of one continuous block." },
      { prop: "fluidHover", type: "boolean", default: "true", description: "Magnetic highlight that springs to the card nearest the cursor. Only clickable cards register." },
      { prop: "size", type: '"default" | "compact"', description: "Density step for the whole group. Individual cards can still pin their own." },
    ],
  },
  {
    name: "CardHeader · CardTitle · CardDescription · CardAction",
    description: "The top stack. Title and description flow in one column; CardAction pins to the top-right and stays clickable above the stretched overlay.",
    props: [
      { prop: "className", type: "string", description: "Layout only (width, margins). Visual identity belongs to the parts." },
    ],
  },
  {
    name: "CardMedia · CardImage · CardFeature",
    description: "Media slots. CardMedia is a small leading tile or logo. CardImage is full-bleed (16/9 stacked, fixed square inline). CardFeature is an icon + title + caption row for lists inside CardContent.",
    props: [
      { prop: "icon", type: "IconComponent", description: "CardMedia and CardFeature leading glyph, from the icon slot map." },
      { prop: "logo", type: "string | [string, string]", description: "CardMedia logo image, or a connected pair joined by a hairline." },
      { prop: "title / description", type: "string", description: "CardFeature text. Title is semibold; description is caption step." },
    ],
  },
  {
    name: "CardContent · CardFooter · CardButton",
    description: "Body and actions. The footer rises above the stretched overlay. CardButton is a self-contained small action (primary, secondary, ghost, link) so Card installs without a Button dependency.",
    props: [
      { prop: "variant", type: '"primary" | "secondary" | "ghost" | "link"', default: '"ghost"', description: "CardButton local variant set." },
      { prop: "href / external", type: "string / boolean", description: "CardButton renders an anchor; external appends the outward arrow." },
    ],
  },
];

export default function CardPage() {
  return (
    <ComponentArticle
      slug="card"
      title="Card"
      previewLabel="Metric summary"
      lede="One record or tile with a clear next step. A surface, not a frame: parts separate with rhythm, and collections belong to CardGroup."
    >
      <CardDemo />

      <h2 id="metric-summary">Metric summary</h2>
      <ComponentSpecimen
        title="Metric summary"
        code={`<Card>
  <CardHeader>
    <CardTitle>Scholarship applications</CardTitle>
    <CardAction>
      <Badge color="amber" variant="dot">For review</Badge>
    </CardAction>
  </CardHeader>
  <CardContent>
    <div className="rounded-lg border border-border bg-surface-2 p-4">
      <p>214 · 96 forwarded</p>
      <p>Received this intake. The rest wait on school endorsement.</p>
    </div>
  </CardContent>
  <CardFooter className="justify-between">
    <span>Updated 2 hours ago</span>
    <Button size="compact" variant="tertiary">View list</Button>
  </CardFooter>
</Card>`}
      >
        <CardDemo />
      </ComponentSpecimen>
      <p>
        The framed step inside is one inset surface, not a second Card. A standalone card sits one
        surface step above its substrate, and anything raised inside it steps up from the card.
        Keep the inset radius concentric: shell radius minus inset minus border, per the{" "}
        <a href="/docs/foundations/radius">Radius</a> nesting law.
      </p>

      <h2 id="nested-radius">Nested radius (optional)</h2>
      <ComponentSpecimen
        title="Media-led tile"
        code={`const shape = useShape();
const innerRadius = nestedRadius(shape.classes.containerRadius, 4, 1);

<Card>
  <div className="p-1">
    <div
      className="relative flex aspect-[4/3] items-center justify-center overflow-hidden"
      style={{ borderRadius: innerRadius, backgroundImage: "…" }}
    >
      <MailIcon />
      <span className="absolute right-2 top-2 …">DEMO</span>
    </div>
  </div>
  <CardHeader>
    <CardTitle>Liham</CardTitle>
    <CardDescription>Letter templates for barangay correspondence.</CardDescription>
  </CardHeader>
</Card>`}
      >
        <CardNestedDemo />
      </ComponentSpecimen>
      <p>
        Optional, and deliberately not the default. When a tile leads with media, a thin frame
        inset (4px here) with concentric inner corners keeps the modern look without fighting the
        shell: inner radius equals outer radius minus inset minus border, clamped at zero. The
        demo computes it from the active shape variant, so pill, rounded, and sharp all stay
        concentric. Past the clamp the inner corners go square on their own. Reach for this only
        when the media is the point of the tile; every other card stays plain, because practical
        comes before a style.
      </p>

      <h2 id="collections">Collections</h2>
      <ComponentSpecimen
        title="Separated tiles"
        code={`<CardGroup columns={2} separated border="outlined">
  <Card>…</Card>
  <Card>…</Card>
</CardGroup>`}
      >
        <CardMetricsDemo />
      </ComponentSpecimen>
      <p>
        Several records stop being cards and become a group. <code>CardGroup</code> owns the grid,
        the shared frame or the separated tiles, the hairline dividers, and the fluid hover
        highlight. Each tile still holds one record: a label, one number, one next step. A full
        ledger belongs in <a href="/docs/components/table">Table</a>, not in a card.
      </p>

      <h2 id="inline-rows">Inline rows</h2>
      <ComponentSpecimen
        title="Inline orientation"
        code={`<CardGroup orientation="inline" border="outlined">
  <Card>
    <CardMedia icon={FileIcon} />
    <CardHeader>
      <CardTitle>Maria Clara Santos</CardTitle>
      <CardDescription>Barangay clearance · San Antonio · BRGY-2026-0041</CardDescription>
    </CardHeader>
    <CardFooter>
      <Badge color="emerald" variant="dot">Ready for pickup</Badge>
    </CardFooter>
  </Card>
</CardGroup>`}
      >
        <CardInlineDemo />
      </ComponentSpecimen>
      <p>
        Inline orientation turns the card into a table-like row: leading media, a flexible text
        column, and a trailing footer pinned right. Use it for request queues and record lists
        where rows need alignment more than they need height.
      </p>

      <h2 id="call-to-action">Call to action</h2>
      <ComponentSpecimen
        title="One decision"
        code={`<Card>
  <CardHeader>
    <CardTitle>Link your school records</CardTitle>
    <CardDescription>Connect your Learner Reference Number…</CardDescription>
  </CardHeader>
  <CardContent>
    <p>You can unlink anytime. The school keeps its own copy either way.</p>
  </CardContent>
  <CardFooter className="gap-2">
    <Button variant="brand" size="compact" className="flex-1">Link records</Button>
    <Button variant="secondary" size="compact" className="flex-1">Not now</Button>
  </CardFooter>
</Card>`}
      >
        <CardCtaDemo />
      </ComponentSpecimen>
      <p>
        When a card asks for a decision, it gets exactly one brand action. The secondary button is
        the honest way out. The footer rises above the stretched overlay, so both buttons stay
        independently clickable even when the card itself carries an <code>href</code>.
      </p>

      <h2 id="service-rows">Service rows</h2>
      <ComponentSpecimen
        title="Whole-card link"
        code={`<Card href="/docs/components/card" label="PSA birth certificate requests">
  <CardHeader>
    <CardMedia icon={FileIcon} />
    <CardTitle>PSA birth certificate requests</CardTitle>
    <CardAction>
      <Badge color="gray" variant="dot">Available</Badge>
    </CardAction>
  </CardHeader>
  <CardContent>
    <p>Order a copy for enrollment requirements…</p>
  </CardContent>
</Card>`}
      >
        <CardServicesDemo />
      </ComponentSpecimen>
      <p>
        An interactive card is inert until it gets <code>href</code> or <code>onClick</code>. The
        stretched overlay makes the whole tile the target while inner controls stay clickable, and{" "}
        <code>label</code> gives that overlay its accessible name. Hover only previews where a
        click lands; it never changes what the card says.
      </p>

      <h2 id="states">States</h2>
      <ComponentSpecimen
        title="Selected · disabled · dismissible"
        code={`<Card selected label="Advisory selected">…</Card>
<Card disabled>…</Card>
<Card dismissible onDismiss={…}>…</Card>`}
      >
        <CardStatesDemo />
      </ComponentSpecimen>
      <p>
        <code>selected</code> and <code>disabled</code> describe the record, not the pointer. A
        disabled card drops its overlay entirely, so it leaves the tab order instead of trapping
        focus on a dead control. The dismiss control reveals on hover or focus and stays
        keyboard-reachable; do not hide it behind hover alone on touch.
      </p>

      <h2 id="sizes">Sizes</h2>
      <p>
        Cards follow the size ladder. <code>default</code> sets the standard type and padding
        steps; <code>compact</code> tightens both for dense lists. Pin the step with{" "}
        <code>size</code> on the card or the group, or let the surrounding size context decide.
        Padding belongs to the parts, not to your <code>className</code>: override layout
        (width, margins, gaps between cards), never the card&apos;s own rhythm.
      </p>

      <h2 id="composition">Composition rules</h2>
      <ul>
        <li>One card per record. Collections go through <code>CardGroup</code>.</li>
        <li>Do not nest a Card inside a Card. One inset surface level is the nesting law&apos;s limit; deeper structure belongs in the content.</li>
        <li>Status is a <a href="/docs/components/badge">Badge</a>. Position, date, and reference lines are muted caption text, not headings.</li>
        <li>Start with <code>CardTitle</code>. <code>CardEyebrow</code> is deprecated; a card does not need a label above its name.</li>
        <li>Surface and border values come from <a href="/docs/foundations/colors">Colors</a> and the Surfaces system. Do not rebuild them with utilities.</li>
      </ul>

      <ApiReference parts={CARD_API} />
    </ComponentArticle>
  );
}
