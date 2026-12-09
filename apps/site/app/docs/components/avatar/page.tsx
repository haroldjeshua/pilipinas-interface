import type { Metadata } from "next";
import { ComponentArticle } from "@/components/component-article";
import { AvatarDemo } from "./demo";

export const metadata: Metadata = { title: "Avatar" };

export default function AvatarPage() {
  return (
    <ComponentArticle
      slug="avatar"
      title="Avatar"
      lede="An identity mark with an image, initials or an icon fallback. Group handles overlap and the +N overflow."
    >
      <AvatarDemo />

      <h2>Anatomy</h2>
      <p>
        <code>Avatar</code> is the container. <code>AvatarImage</code> shows once it loads and hides
        on error. <code>AvatarFallback</code> or <code>AvatarIcon</code> sits underneath and appears
        when there is no image. <code>AvatarGroup</code> arranges several avatars with overlap and a
        +N chip.
      </p>

      <h2>Variants</h2>
      <ul>
        <li><strong>Image.</strong> A real image, with initials underneath if it fails.</li>
        <li><strong>Initials.</strong> Two letters from a name, sized to the avatar.</li>
        <li><strong>Icon.</strong> A generic person glyph when there is no name.</li>
        <li><strong>Shape.</strong> Circle by default. Square follows a sharp shape preference, or pass <code>shape="square"</code>.</li>
      </ul>

      <h2>Sizes</h2>
      <p>
        <code>xs</code> 24px, <code>sm</code> 28px, <code>md</code> 32px, <code>default</code> 36px,{" "}
        <code>lg</code> 40px, <code>xl</code> 48px and <code>2xl</code> 64px. Group accepts the same
        size values and applies them to its children.
      </p>

      <h2>Props</h2>
      <ul>
        <li><code>Avatar</code>: <code>size</code>, <code>shape</code>, <code>name</code>, <code>decorative</code>.</li>
        <li><code>AvatarImage</code>: standard image attributes; <code>alt</code> defaults to empty.</li>
        <li><code>AvatarGroup</code>: <code>size</code>, <code>shape</code>, <code>max</code>.</li>
      </ul>

      <h2>Behavior and states</h2>
      <p>
        The image shows once it loads; an error or a missing <code>src</code> reveals the initials or
        icon fallback underneath. There is no loading placeholder and no hover animation. A group
        overlaps its children and collapses extras into a +N chip when <code>max</code> is set.
      </p>

      <h2>Responsive</h2>
      <p>
        Sizes are fixed pixels from the shared ladder, so an avatar never stretches with its
        container. In a narrow group, lower <code>max</code> or let the group wrap rather than
        shrinking the avatars or their overlap.
      </p>

      <h2>Accessibility</h2>
      <p>
        A meaningful avatar uses <code>name</code> so it is announced as an image with a label. A
        decorative avatar passes <code>decorative</code> and is hidden. A group&apos;s +N chip has an
        accessible label. Never put actions inside an avatar; wrap it in a button if it must be
        clickable.
      </p>

      <h2>Related</h2>
      <p>
        Shape follows <a href="/docs/foundations/expressions">Expressions</a> and the global shape
        preference. Sizes follow the ladder in{" "}
        <a href="/docs/foundations/layout">Layout &amp; Spacing</a>.
      </p>
    </ComponentArticle>
  );
}
