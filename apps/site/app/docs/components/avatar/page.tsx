import type { Metadata } from "next";
import { ComponentArticle, ComponentSpecimen } from "@/components/component-article";
import {
  AvatarDemo,
  AvatarGroupDemo,
  AvatarPersonDemo,
  AvatarShapesDemo,
  AvatarSizesDemo,
} from "./demo";

export const metadata: Metadata = { title: "Avatar" };

export default function AvatarPage() {
  return (
    <ComponentArticle
      slug="avatar"
      title="Avatar"
      previewLabel="Types"
      lede="An identity mark for a person or an organization: an image, derived initials, or an icon fallback. Circle means individual; square means organization or community."
    >
      <AvatarDemo />

      <h2 id="shapes">Shapes</h2>
      <ComponentSpecimen
        code={`{/* Circle: an individual person. */}
<Avatar name="Juan dela Cruz">
  <AvatarFallback />
</Avatar>

{/* Square: an organization or community. */}
<Avatar name="Harv Cooperative" shape="square">
  <AvatarFallback />
</Avatar>`}
      >
        <AvatarShapesDemo />
      </ComponentSpecimen>
      <p>
        Shape carries meaning, so it is part of the variant contract, not decoration. A{" "}
        <strong>circle</strong> (fully rounded) avatar is for an <strong>individual</strong>{" "}
        person. A <strong>square</strong> avatar is for an <strong>organization or
        community</strong> — a cooperative, clinic, barangay office or group account. By default
        the shape follows the global shape preference (a sharp preference resolves square), but
        when the distinction matters, pass <code>shape</code> explicitly: a preference is a
        rendering choice, and a person-versus-organization distinction should never depend on
        it. Shape is visual only; the accessible <code>name</code> carries the identity itself.
      </p>

      <h2 id="sizes">Sizes</h2>
      <ComponentSpecimen
        code={`<Avatar size="xs" name="Size xs"><AvatarFallback /></Avatar>
<Avatar size="sm" name="Size sm"><AvatarFallback /></Avatar>
<Avatar size="md" name="Size md"><AvatarFallback /></Avatar>
<Avatar size="default" name="Size default"><AvatarFallback /></Avatar>
<Avatar size="lg" name="Size lg"><AvatarFallback /></Avatar>
<Avatar size="xl" name="Size xl"><AvatarFallback /></Avatar>
<Avatar size="2xl" name="Size 2xl"><AvatarFallback /></Avatar>`}
      >
        <AvatarSizesDemo />
      </ComponentSpecimen>
      <p>
        Sizes follow the shared ladder in pixels: <code>xs</code> 24, <code>sm</code> 28,{" "}
        <code>md</code> 32, <code>default</code> 36, <code>lg</code> 40, <code>xl</code> 48 and{" "}
        <code>2xl</code> 64. Fallback type is sized to the step, and a group accepts the same
        values for its children. See{" "}
        <a href="/docs/foundations/layout">Layout &amp; Spacing</a>.
      </p>

      <h2 id="individuals">Individuals</h2>
      <ComponentSpecimen
        code={`{/* The person pattern: small, round, named. */}
<Avatar size="sm" name="Maria Santos">
  <AvatarFallback />
</Avatar>
<Avatar size="sm" name="Ana Reyes">
  <AvatarIcon />
</Avatar>`}
      >
        <AvatarPersonDemo />
      </ComponentSpecimen>
      <p>
        For a person, compose a small circle instead of reaching for a separate preset:{" "}
        <code>size="xs"</code> or <code>"sm"</code> for dense rows, <code>name</code> for the
        accessible label, derived initials when there is no image, and{" "}
        <code>AvatarIcon</code> when there is no name either. The initials derive from the same{" "}
        <code>name</code>, so the label and the fallback can never disagree.
      </p>

      <h2 id="groups">Groups</h2>
      <ComponentSpecimen
        code={`<AvatarGroup max={4}>
  <Avatar name="Juan dela Cruz"><AvatarFallback /></Avatar>
  <Avatar name="Maria Santos"><AvatarFallback /></Avatar>
  {/* more */}
</AvatarGroup>

<AvatarGroup shape="square" max={4}>
  <Avatar name="Harv Cooperative"><AvatarFallback /></Avatar>
  {/* more organizations */}
</AvatarGroup>`}
      >
        <AvatarGroupDemo />
      </ComponentSpecimen>
      <p>
        A group overlaps its children and collapses extras into a +N chip when{" "}
        <code>max</code> is set. The group&apos;s <code>shape</code> applies to every member and
        to the chip, so a group of organizations stays square. Lower <code>max</code> on narrow
        panels rather than shrinking the avatars.
      </p>

      <h2>Behavior and states</h2>
      <p>
        The image shows once it loads; an error or a missing <code>src</code> reveals the
        fallback underneath — derived initials when the fallback has no children, explicit
        children when it does, and the flat fill alone when there is neither. While an image is
        loading its element is transparent, so the fallback itself is the placeholder; pass{" "}
        <code>delayMs</code> on <code>AvatarFallback</code> to hold the initials back briefly
        and avoid a flash on fast loads. There is no hover animation.
      </p>

      <h2>Props</h2>
      <div className="not-typeset my-4 overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-left text-caption">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th className="px-3 py-2 font-medium">Prop</th>
              <th className="px-3 py-2 font-medium">Type</th>
              <th className="px-3 py-2 font-medium">Description</th>
            </tr>
          </thead>
          <tbody className="align-top [&_tr]:border-b [&_tr]:border-border [&_tr:last-child]:border-0">
            <tr>
              <td className="px-3 py-2 font-mono">Avatar.size</td>
              <td className="px-3 py-2 font-mono">size ladder</td>
              <td className="px-3 py-2">Step size in pixels, <code>xs</code> 24 to <code>2xl</code> 64. Default <code>default</code> (36).</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-mono">Avatar.shape</td>
              <td className="px-3 py-2 font-mono">"circle" | "square"</td>
              <td className="px-3 py-2">Circle for an individual, square for an organization or community. Defaults to the shape preference (sharp resolves square).</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-mono">Avatar.name</td>
              <td className="px-3 py-2 font-mono">string</td>
              <td className="px-3 py-2">Accessible label, and the source of derived fallback initials.</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-mono">Avatar.decorative</td>
              <td className="px-3 py-2 font-mono">boolean</td>
              <td className="px-3 py-2">Hides the avatar from assistive technology. Default <code>false</code>.</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-mono">AvatarImage</td>
              <td className="px-3 py-2 font-mono">img attributes</td>
              <td className="px-3 py-2"><code>src</code> and the standard image attributes; <code>alt</code> defaults to empty because the container carries the label. Set <code>loading="eager"</code> or <code>fetchPriority</code> when the mark matters above the fold.</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-mono">AvatarFallback</td>
              <td className="px-3 py-2 font-mono">ReactNode, delayMs</td>
              <td className="px-3 py-2">Children win; with none, initials derive from <code>name</code> (up to two letters). <code>delayMs</code> holds the fallback back to avoid a flash before the image loads.</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-mono">AvatarIcon</td>
              <td className="px-3 py-2 font-mono">icon</td>
              <td className="px-3 py-2">Optional icon component; defaults to the slot map user glyph.</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-mono">AvatarGroup</td>
              <td className="px-3 py-2 font-mono">size, shape, max</td>
              <td className="px-3 py-2">Applies size and shape to its children; <code>max</code> collapses extras into a labelled +N chip.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Accessibility</h2>
      <p>
        A meaningful avatar uses <code>name</code> so it is announced as an image with a label;{" "}
        <code>AvatarImage</code> alt text defaults to empty so the label is not announced twice.
        A decorative avatar passes <code>decorative</code> and is hidden. A group&apos;s +N chip
        has an accessible label. Shape meaning is visual only — an organization announced by
        name is still an organization. Never put actions inside an avatar; wrap it in a button
        if it must be clickable.
      </p>

      <h2>Responsive</h2>
      <p>
        Sizes are fixed pixels from the shared ladder, so an avatar never stretches with its
        container. In a narrow group, lower <code>max</code> or let the group wrap rather than
        shrinking the avatars or their overlap.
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
