import type { Metadata } from "next";
import { ComponentArticle, ComponentSpecimen } from "@/components/component-article";
import { ApiReference, type ApiPart } from "@/components/api-reference";
import {
  AvatarDemo,
  AvatarAccentThemesDemo,
  AvatarFallbacksDemo,
  AvatarGroupDemo,
  AvatarPresenceDemo,
  AvatarShapesDemo,
  AvatarSizesDemo,
} from "./demo";

export const metadata: Metadata = { title: "Avatar" };

const AVATAR_API: ApiPart[] = [
  {
    name: "Avatar",
    description: "The clipped identity mark. Circle for an individual; square for an organization or community.",
    props: [
      { prop: "size", type: '"xs" | "sm" | "md" | "default" | "lg" | "xl" | "2xl"', default: '"default"', description: "Fixed size from 24px to 64px." },
      { prop: "shape", type: '"circle" | "square"', default: "shape preference", description: "Pass explicitly when person-versus-organization meaning matters." },
      { prop: "name", type: "string", description: "Accessible name and source for derived initials." },
      { prop: "status", type: '"online" | "away" | "busy" | "offline"', description: "Adds a semantic presence dot and appends the state to the accessible name." },
      { prop: "decorative", type: "boolean", default: "false", description: "Hides the avatar and its status from assistive technology." },
      { prop: "…span props", type: "HTMLAttributes", description: "Layout belongs to the consumer; the component owns its dimensions and clipped image surface." },
    ],
  },
  {
    name: "AvatarImage",
    description: "An image that covers the fallback after it loads.",
    props: [
      { prop: "src", type: "string", description: "Local or remote image URL. A missing or failed image leaves the fallback visible. The docs demo uses a local public asset." },
      { prop: "alt", type: "string", default: '""', description: "Defaults empty because the Avatar carries the accessible name." },
      { prop: "…img props", type: "ImgHTMLAttributes", description: "Standard image attributes, including loading and fetchPriority." },
    ],
  },
  {
    name: "AvatarFallback",
    description: "Initials or a quiet placeholder while the image is unavailable.",
    props: [
      { prop: "children", type: "ReactNode", description: "Explicit content wins. Without children, derives one initial from a single-word name or the first and last initials from a longer name." },
      { prop: "variant", type: '"default" | "accent"', default: '"default"', description: "Neutral gray, or a light tint from the surrounding national, cultural-study or system accent scope." },
      { prop: "delayMs", type: "number", default: "0", description: "Waits before showing the fallback to avoid a flash on fast image loads." },
      { prop: "…span props", type: "HTMLAttributes", description: "Passed to the fallback layer." },
    ],
  },
  {
    name: "AvatarIcon",
    description: "The default user glyph, or an icon supplied by the consumer.",
    props: [
      { prop: "icon", type: "IconComponent", description: "Optional icon from the shared icon slot map." },
      { prop: "className", type: "string", description: "Styles the icon wrapper." },
    ],
  },
  {
    name: "AvatarGroup",
    description: "A stack of related identities with optional overflow count.",
    props: [
      { prop: "size", type: "AvatarSize", default: '"default"', description: "Applied to children unless they set their own size." },
      { prop: "shape", type: '"circle" | "square"', default: "shape preference", description: "Applied to children unless they set their own shape." },
      { prop: "max", type: "number", description: "Shows at most this many avatars and adds a +N overflow chip." },
      { prop: "…div props", type: "HTMLAttributes", description: "Passed to the group wrapper." },
    ],
  },
];

export default function AvatarPage() {
  return (
    <ComponentArticle
      slug="avatar"
      title="Avatar"
      previewLabel="Image and fallback"
      lede="A compact identity mark for people and organizations. Use a photo when one is available, initials when a name is known, an icon when neither applies, and a labeled presence indicator when status matters."
    >
      <AvatarDemo />

      <h2 id="fallbacks">Fallbacks</h2>
      <ComponentSpecimen
        title="derived · explicit · icon"
        code={`{/* A single initial from one word. */}
<Avatar name="Ana"><AvatarFallback /></Avatar>

{/* First and last initials from a longer name. */}
<Avatar name="Liza Ocampo"><AvatarFallback /></Avatar>

{/* Explicit initials take precedence over derived initials. */}
<Avatar name="Juan dela Cruz"><AvatarFallback>JD</AvatarFallback></Avatar>

{/* Neutral gray is the default fallback fill. */}
<Avatar name="No profile image"><AvatarIcon /></Avatar>

{/* An image avatar; the initials stay as the fallback until the image loads. */}
<Avatar name="Sample profile">
  <AvatarImage src="/images/avatar-demo-filipina.jpg" alt="" />
  <AvatarFallback />
</Avatar>`}
      >
        <AvatarFallbacksDemo />
      </ComponentSpecimen>
      <p>
        With no explicit children, <code>AvatarFallback</code> derives one initial from a
        single-word name, or the first and last initials from a longer name. Pass text when a
        product needs a different abbreviation. The default fill is the neutral gray selection
        surface. Use <code>AvatarIcon</code> when there is no useful name to abbreviate. When
        an image is available, <code>AvatarImage</code> covers the fallback; the initials stay
        as the fallback until the image loads.
      </p>

      <h2 id="shapes">Shapes</h2>
      <ComponentSpecimen
        code={`{/* Circle for an individual. */}
<Avatar name="Juan dela Cruz">
  <AvatarFallback />
</Avatar>

{/* Square for an organization or community. */}
<Avatar name="Harv Cooperative" shape="square">
  <AvatarFallback />
</Avatar>`}
      >
        <AvatarShapesDemo />
      </ComponentSpecimen>
      <p>
        Shape carries meaning, so pass it explicitly when the distinction matters. A circle is for
        an individual. A square is for an organization or community, such as a cooperative, clinic,
        or barangay office. When omitted, the shape follows the global preference. The accessible
        <code>name</code> carries identity; shape is visual only.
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
        Sizes follow the shared ladder: <code>xs</code> 24px, <code>sm</code> 28px, <code>md</code>{" "}
        32px, <code>default</code> 36px, <code>lg</code> 40px, <code>xl</code> 48px, and{" "}
        <code>2xl</code> 64px. Groups pass their size to children that do not set one directly.
      </p>

      <h2 id="color-scopes">National, cultural and sector colors</h2>
      <ComponentSpecimen
        title="accent fallback · scoped color"
        code={`{/* National color scopes. */}
<span data-accent="cobalt">
  <Avatar name="Barangay information"><AvatarFallback variant="accent">BI</AvatarFallback></Avatar>
</span>

{/* A consumer-owned cultural study scope. This Narra value is a reference preview, not a shipped theme. */}
<div style={{ "--system-accent": "oklch(0.45 0.10 70)" }}>
  <Avatar name="Narra archive"><AvatarFallback variant="accent">NA</AvatarFallback></Avatar>
</div>

{/* Sector theme. */}
<SystemTheme slug="op-ph">
  <Avatar name="Official Gazette"><AvatarFallback variant="accent">OG</AvatarFallback></Avatar>
</SystemTheme>`}
      >
        <AvatarAccentThemesDemo />
      </ComponentSpecimen>
      <p>
        <code>variant="accent"</code> mixes the active accent into the surface and keeps the text
        on the foreground token. It reads <code>--system-accent</code> when a system or custom
        cultural scope provides one, then falls back to <code>--fluid-accent</code>. National{" "}
        <code>data-accent</code> scopes and the shipped sector themes work without extra Avatar
        props. The Narra row is a reference-only preview from{" "}
        <a href="/docs/foundations/expressions#cultural-themes">Cultural studies</a>; cultural
        studies are not shipped theme tokens. Consumers can connect an admitted study to the same
        scoped accent contract.
      </p>

      <h2 id="presence">Presence</h2>
      <ComponentSpecimen
        title="online · away · busy · offline"
        code={`<Avatar name="Maria Reyes" status="online">
  <AvatarFallback variant="accent">MR</AvatarFallback>
</Avatar>

<Avatar name="Hannah Ibarra" status="away">
  <AvatarFallback variant="accent">HI</AvatarFallback>
</Avatar>

<Avatar name="Gino Rivera" status="busy">
  <AvatarFallback variant="accent">GR</AvatarFallback>
</Avatar>

<Avatar name="Team account" status="offline">
  <AvatarFallback>TA</AvatarFallback>
</Avatar>`}
      >
        <AvatarPresenceDemo />
      </ComponentSpecimen>
      <p>
        <code>status</code> adds a small dot at the lower edge. Its green, amber, red or gray fill
        comes from the semantic status tokens, not the avatar&apos;s national or sector accent. The
        status name is appended to <code>name</code> for assistive technology; the dot itself is
        decorative. Omit <code>status</code> when the state is unknown.
      </p>

      <h2 id="groups">Groups</h2>
      <ComponentSpecimen
        title="overlap · max=4"
        code={`<AvatarGroup max={4}>
  <Avatar name="Juan dela Cruz"><AvatarFallback /></Avatar>
  <Avatar name="Maria Santos"><AvatarFallback /></Avatar>
  <Avatar name="Ana Reyes"><AvatarFallback /></Avatar>
  <Avatar name="Pedro Lim"><AvatarFallback /></Avatar>
  <Avatar name="Liza Torres"><AvatarFallback /></Avatar>
</AvatarGroup>

<AvatarGroup shape="square" max={4}>
  <Avatar name="Harv Cooperative"><AvatarFallback /></Avatar>
  {/* more organizations */}
</AvatarGroup>`}
      >
        <AvatarGroupDemo />
      </ComponentSpecimen>
      <p>
        A group overlaps its children. Set <code>max</code> to replace additional members with a
        <code> +N</code> chip. The group&apos;s shape and size apply to children unless a child
        overrides them. Lower <code>max</code> in a narrow panel rather than shrinking the marks.
      </p>

      <h2 id="behavior">Behavior</h2>
      <p>
        The image appears after it loads. If the image is missing or fails, the fallback stays
        visible. <code>delayMs</code> can hold initials back briefly to avoid a flash on fast
        connections. There is no hover animation, and the component does not fetch or crop images
        itself.
      </p>
      <p>
        The preview uses a local copy of a Filipino traditional-dress portrait by{" "}
        <a href="https://www.pexels.com/photo/filipino-woman-in-traditional-dress-outdoors-34621091/">
          Kenna Evangelista-Ruzol on Pexels
        </a>{" "}
        as a sample, not as a named profile. It is served from{" "}
        <code>public/images/avatar-demo-filipina.jpg</code>. <code>AvatarImage</code> uses a native{" "}
        <code>&lt;img&gt;</code>, so the demo needs no Next.js remote-image configuration. The
        Pexels License permits use without attribution; the repository keeps the optional credit in{" "}
        <code>ATTRIBUTION.md</code>.
      </p>

      <ApiReference parts={AVATAR_API} />

      <h2 id="accessibility">Accessibility</h2>
      <p>
        Give a meaningful avatar a <code>name</code>. The wrapper announces that name as an image,
        while <code>AvatarImage</code> defaults to empty alt text to avoid repeating it. Pass{" "}
        <code>decorative</code> when the identity is already conveyed nearby. Use an icon fallback
        if initials would be misleading. Never rely on color alone for presence or status, and
        wrap the avatar in a named button or link when it is interactive.
      </p>

      <h2 id="responsive">Responsive</h2>
      <p>
        Avatar sizes are fixed, so the mark does not stretch with its container. Let groups wrap or
        reduce <code>max</code> in narrow layouts rather than shrinking the avatars or their overlap.
      </p>

      <h2>Related</h2>
      <p>
        National and sector color scopes are covered in{" "}
        <a href="/docs/foundations/expressions">Expressions</a>. See{" "}
        <a href="/docs/foundations/colors">Colors</a> for semantic surface and foreground roles,
        and <a href="/docs/foundations/accessibility">Accessibility</a> for naming and decorative
        images.
      </p>
    </ComponentArticle>
  );
}
