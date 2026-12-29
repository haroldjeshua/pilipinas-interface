import type { Metadata } from "next";
import { ComponentArticle, ComponentSpecimen } from "@/components/component-article";
import {
  ButtonBrandDemo,
  ButtonBrandNationalDemo,
  ButtonBrandPageAccentDemo,
  ButtonDemo,
  ButtonIconOnlyDemo,
  ButtonIconsDemo,
  ButtonLinkDemo,
  ButtonShapesDemo,
  ButtonSizesDemo,
  ButtonStatesDemo,
} from "./demo";

export const metadata: Metadata = { title: "Button" };

export default function ButtonPage() {
  return (
    <ComponentArticle
      slug="button"
      title="Button"
      previewLabel="Variants"
      lede="One clear action per region. Primary actions are Primary, Brand, Brand Gradient, and Brand Raised. Secondary actions are Secondary, Brand Soft, Tertiary, and Outline. Ghost, Link, and Destructive cover the rest. Utilities cover icons, sizes, shape, and state."
    >
      <ButtonDemo />

      <h2 id="brand">Brand</h2>
      <ComponentSpecimen
        code={`<Button variant="brand">Default accent</Button>

<span data-accent="cobalt" className="inline-flex">
  <Button variant="brand">National · Cobalt</Button>
</span>

<span data-accent="crimson" className="inline-flex">
  <Button variant="brand">National · Crimson</Button>
</span>

<span data-accent="kahel" className="inline-flex">
  <Button variant="brand">Kahel accent</Button>
</span>

<SystemTheme slug="op-ph">
  <Button variant="brand">Sector · OP PH</Button>
</SystemTheme>

<SystemTheme slug="pilipinas-gov">
  <Button variant="brand">Sector · Pilipinas</Button>
</SystemTheme>`}
      >
        <ButtonBrandDemo />
      </ComponentSpecimen>
      <p>
        Brand is not a colour picked per button. The <code>brand</code> variant fills from the
        accent pair the surrounding scope declares and inks itself with the paired ink, so the
        same control dresses correctly under every theme source. There are four Brand sources,
        and they all land on the same two tokens:{" "}
        <code>--system-accent</code> / <code>--system-accent-ink</code> for a themed subtree, or{" "}
        <code>--fluid-accent</code> / <code>--fluid-accent-ink</code> for the interface accent.
      </p>
      <ul>
        <li>
          <strong>Expressions and the preference accent.</strong> The interface accent switcher
          sets <code>--fluid-accent</code> and its ink on the root: neutral, kahel, cobalt
          and crimson scopes. See <a href="/docs/foundations/expressions">Expressions</a> for how
          an accent becomes a reusable colour language.
        </li>
        <li>
          <strong>National colors.</strong> The <code>--ph-*</code> ramps on{" "}
          <a href="/docs/foundations/colors">Colors</a> are reference values. They reach a button
          only when a scope maps one into the accent pair, as the cobalt and crimson scopes do
          above; the ramps themselves never style a control.
        </li>
        <li>
          <strong>Custom themes.</strong> A wrapper declares{" "}
          <code>--system-accent</code> and <code>--system-accent-ink</code> together. Any scope
          that recolours the fill must declare the ink pair. That is the contract that keeps
          the label readable.
        </li>
        <li>
          <strong>Sector themes.</strong> Each <a href="/systems">System</a> declares its pair in
          a <code>.system-theme-&lt;slug&gt;</code> scope, so a sector doorway dresses the same
          registry button without forking it.
        </li>
      </ul>

      <h2 id="brand-treatments">Brand treatments</h2>
      <p>
        <code>brand-gradient</code> is a flat primary button with a gradient fill.{" "}
        <code>brand-raised</code> uses the same gradient and adds a lower edge and a shadow, so
        it reads as raised. Hover lifts the shadow. Press drops it back. Disabled removes it.{" "}
        <code>brand-soft</code> is the secondary button in accent color. Use it for a supporting
        action next to a dominant button, such as Learn more under a Download.
      </p>
      <ComponentSpecimen
        title="Page accent"
        code={`<Button variant="brand-soft">Learn more</Button>
<Button variant="brand-gradient">Download now</Button>
<Button variant="brand-raised">Get started</Button>
<Button variant="brand-gradient" size="compact">Compact</Button>
<Button variant="brand-raised" loading>Working</Button>
<Button variant="brand-soft" disabled>Unavailable</Button>`}
      >
        <ButtonBrandPageAccentDemo />
      </ComponentSpecimen>
      <p>
        These follow the page accent. Change the accent in preferences and all six retint
        together, in light mode and dark mode.
      </p>
      <ComponentSpecimen
        title="National colors"
        code={`<span data-accent="cobalt" className="inline-flex">
  <Button variant="brand-gradient">Download now</Button>
</span>
<span data-accent="crimson" className="inline-flex">
  <Button variant="brand-gradient">Download now</Button>
</span>`}
      >
        <ButtonBrandNationalDemo />
      </ComponentSpecimen>
      <p>
        Wrapped in a national color, the same buttons wear that color instead. Cobalt stays blue
        and Crimson stays red whatever the page accent is set to. The wrapper sets the accent
        pair. The button only reads it.
      </p>

      <h2 id="sizes">Sizes</h2>
      <ComponentSpecimen
        code={`const icons = useIcons();
const PlusIcon = icons.plus;

<Button size="default">Default · 36px</Button>
<Button size="compact">Compact · 28px</Button>
<Button size="icon" aria-label="Add">
  <PlusIcon size={16} strokeWidth={2} aria-hidden />
</Button>
<Button size="icon-compact" aria-label="Add compact">
  <PlusIcon size={14} strokeWidth={2} aria-hidden />
</Button>`}
      >
        <ButtonSizesDemo />
      </ComponentSpecimen>
      <p>
        <code>default</code> is 36px tall, <code>compact</code> 28px; the icon sizes are square at
        the same steps. Legacy <code>sm</code>/<code>md</code>/<code>lg</code> aliases still
        resolve, and omitting <code>size</code> follows the surrounding size context.
      </p>

      <h2 id="with-icon">With icon</h2>
      <ComponentSpecimen
        code={`const icons = useIcons();
const PlusIcon = icons.plus;
const ArrowRightIcon = icons["arrow-right"];

<Button leadingIcon={PlusIcon}>Leading icon</Button>
<Button trailingIcon={ArrowRightIcon}>Trailing icon</Button>
<Button variant="secondary" leadingIcon={PlusIcon}>
  Secondary
</Button>
<Button variant="brand" trailingIcon={ArrowRightIcon}>
  Brand
</Button>
<Button variant="outline" size="compact" trailingIcon={ArrowRightIcon}>
  Compact
</Button>`}
      >
        <ButtonIconsDemo />
      </ComponentSpecimen>
      <p>
        Icons come from the slot map through <code>leadingIcon</code> and{" "}
        <code>trailingIcon</code>. An icon sits closer to its edge than text does, and its stroke
        strengthens on hover. For labeled buttons, pass the icon through these props instead of
        placing it manually inside children. The Button lays out its icon and label in fixed slots,
        so a manual icon inside the label breaks alignment.
      </p>

      <h2 id="icon-only">Icon only</h2>
      <ComponentSpecimen
        code={`const icons = useIcons();
const PlusIcon = icons.plus;
const StarIcon = icons.star;

<Button size="icon" aria-label="Add item">
  <PlusIcon size={16} strokeWidth={2} aria-hidden />
</Button>
<Button size="icon" variant="secondary" aria-label="Mark as important">
  <StarIcon size={16} strokeWidth={2} aria-hidden />
</Button>
<Button size="icon" variant="outline" aria-label="Add item outline">
  <PlusIcon size={16} strokeWidth={2} aria-hidden />
</Button>
<Button size="icon" variant="brand" aria-label="Add item brand">
  <PlusIcon size={16} strokeWidth={2} aria-hidden />
</Button>
<Button size="icon-compact" variant="ghost" aria-label="Star compact">
  <StarIcon size={14} strokeWidth={2} aria-hidden />
</Button>`}
      >
        <ButtonIconOnlyDemo />
      </ComponentSpecimen>
      <p>
        An icon-only button has no visible label, so it needs an{" "}
        <code>aria-label</code> that names the action, not the glyph.
      </p>

      <h2 id="shapes">Shapes</h2>
      <ComponentSpecimen
        code={`<ShapeProvider defaultShape="sharp">
  <Button>Sharp</Button>
</ShapeProvider>
<ShapeProvider defaultShape="rounded">
  <Button>Rounded</Button>
</ShapeProvider>
<ShapeProvider defaultShape="pill">
  <Button>Pill</Button>
</ShapeProvider>
<ShapeProvider defaultShape="pill">
  <Button variant="brand">Pill brand</Button>
</ShapeProvider>`}
      >
        <ButtonShapesDemo />
      </ComponentSpecimen>
      <p>
        Corner style comes from the shape context, so buttons follow the same sharp, rounded or
        pill hierarchy as every other control. Consumers set it once through the provider or the
        shape preference; a button never picks its own radius.
      </p>

      <h2 id="states">States</h2>
      <ComponentSpecimen
        code={`<Button>Idle</Button>
<Button loading>Working</Button>
<Button active>Active</Button>
<Button disabled>Unavailable</Button>
<Button variant="destructive">Delete draft</Button>`}
      >
        <ButtonStatesDemo />
      </ComponentSpecimen>
      <p>
        A press compresses the surface by 1px without shifting layout.{" "}
        <code>loading</code> shows the PH-INT <a href="/docs/components/spinner">Spinner</a>,
        keeps the label, and blocks repeat activation. <code>active</code> holds the pressed look
        only while a popup is open. Disabled buttons explain why in nearby text rather than
        relying on the dimmed fill. See <a href="/docs/foundations/states">States &amp; Feedback</a>{" "}
        and the <a href="/patterns/loading">Loading pattern</a>.
      </p>

      <h2 id="as-link">Button as a link</h2>
      <ComponentSpecimen
        code={`<Button render={<Link href="/docs/introduction" />}>Get started</Button>
<Button variant="brand" render={<Link href="/systems" />}>View Systems</Button>
<Button variant="secondary" render={<Link href="/roadmap" />}>See the roadmap</Button>`}
      >
        <ButtonLinkDemo />
      </ComponentSpecimen>
      <p>
        When the action navigates, render the contained styling on a real link instead of
        underlining text. <code>render</code> (or <code>asChild</code> with a single child) keeps
        the fill, press compression and focus ring, and the element stays a link for assistive
        tech and open-in-new-tab. Pass a <code>Link</code> component element rather than a plain{" "}
        <code>&lt;a&gt;</code> when the parent is a Server Component, so hydration cannot flip it
        back to a <code>&lt;button&gt;</code>. Reserve the underlined <code>link</code> variant
        for actions inside a sentence.
      </p>

      <h2 id="props">Props</h2>
      <ul>
        <li>
          <code>variant</code>; <code>primary</code> (contained neutral),{" "}
          <code>brand</code> (accent-filled from the scope pair; the dressed primary),{" "}
          <code>brand-gradient</code> (flat accent gradient with inset top highlight),{" "}
          <code>brand-raised</code> (gradient with defined edge and controlled elevation),{" "}
          <code>secondary</code> (neutral soft fill), <code>brand-soft</code> (accent wash with
          accent text; the accent counterpart of secondary), <code>tertiary</code> (soft fill
          with a border; readable on busy surfaces), <code>outline</code> (bordered,
          transparent), <code>ghost</code> (flat, for toolbars and row actions),{" "}
          <code>link</code> (underlined text for navigation inside a sentence),{" "}
          <code>destructive</code> (alert; irreversible actions, paired with a confirmation).
          All three brand treatments take every size, icon, loading, and link behavior unchanged.
        </li>
        <li><code>size</code>; default, compact, icon or icon-compact.</li>
        <li><code>loading</code>; blocks interaction while work is in flight.</li>
        <li><code>leadingIcon</code> / <code>trailingIcon</code>; icon components from the slot map.</li>
        <li><code>asChild</code> / <code>render</code>; render the styling on a link or another element.</li>
        <li><code>active</code>; forces the pressed look for an open popup. Not for selected state.</li>
      </ul>

      <h2 id="accessibility">Accessibility</h2>
      <p>
        Native <code>&lt;button&gt;</code> semantics are preserved, so Enter and Space activate it.
        Keep labels specific, for example <em>Submit application</em> rather than <em>OK</em>. An
        icon-only button needs an <code>aria-label</code>. Keep a 24px minimum target on dense
        surfaces and prefer the default step on touch layouts. A brand button is only as
        accessible as its accent pair: any scope that recolours the fill must declare an ink
        that passes contrast on it.
      </p>

      <h2>Related</h2>
      <p>
        Fills and text colors come from the <a href="/docs/foundations/colors">Colors</a>{" "}
        interaction tokens; labels use the{" "}
        <a href="/docs/foundations/typography">Typography</a> body role. Accent pairs and theme
        scopes are covered on <a href="/docs/foundations/expressions">Expressions</a>.
      </p>
    </ComponentArticle>
  );
}
