import type { Metadata } from "next";
import { ComponentArticle, ComponentSpecimen } from "@/components/component-article";
import { ApiReference, type ApiPart } from "@/components/api-reference";
import {
  BadgeBorderlessDemo,
  BadgeColorsDemo,
  BadgeDemo,
  BadgeIconsDemo,
  BadgeSizesDemo,
  BadgeWorkflowDemo,
} from "./demo";

export const metadata: Metadata = { title: "Badge" };

const BADGE_API: ApiPart[] = [
  {
    name: "Badge",
    description: "A non-interactive status, category or metadata label.",
    props: [
      { prop: "children", type: "ReactNode", description: "The visible label. Keep it short enough to scan in a row." },
      { prop: "variant", type: '"solid" | "dot" | "ghost"', default: '"solid"', description: "Tinted fill, outlined label with a dot, or a borderless dot and label." },
      { prop: "color", type: "BadgeColor", default: '"gray"', description: "One of 18 fixed colors. Map your own status or category to a color; custom values are not accepted." },
      { prop: "size", type: '"default" | "compact" | "sm" | "md" | "lg"', default: "SizeProvider", description: "24px or 20px tall. Legacy sm/md/lg aliases resolve to the same two steps." },
      { prop: "leadingIcon", type: "IconComponent", description: "Decorative icon from the shared slot map. Replaces the dot in dot and ghost variants." },
      { prop: "…span props", type: "HTMLAttributes", description: "className is for layout. Badge owns its fill, color, shape and internal spacing." },
    ],
  },
];

export default function BadgePage() {
  return (
    <ComponentArticle
      slug="badge"
      title="Badge"
      previewLabel="Variants"
      lede="A short label that makes a record's status or category easy to scan. Keep the text visible; color and icon reinforce it."
    >
      <BadgeDemo />

      <h2 id="workflow-states">Workflow states</h2>
      <ComponentSpecimen
        title="status · icon + label"
        code={`const icons = useIcons();

<div className="flex w-full flex-col gap-4">
  <div className="flex flex-col gap-2">
    <p className="m-0 font-mono text-micro uppercase tracking-wide text-muted-foreground">
      Review
    </p>
    <div className="flex flex-wrap items-center gap-2">
      <Badge color="gray" leadingIcon={icons.circle}>Draft</Badge>
      <Badge color="orange" leadingIcon={icons.clock}>In progress</Badge>
      <Badge color="blue" leadingIcon={icons["circle-alert"]}>In review</Badge>
      <Badge color="emerald" leadingIcon={icons.check}>Completed</Badge>
    </div>
  </div>
  <div className="flex flex-col gap-2">
    <p className="m-0 font-mono text-micro uppercase tracking-wide text-muted-foreground">
      Task
    </p>
    <div className="flex flex-wrap items-center gap-2">
      <Badge color="gray" leadingIcon={icons.circle}>Todo</Badge>
      <Badge color="orange" leadingIcon={icons.clock}>In progress</Badge>
      <Badge color="blue" leadingIcon={icons.loader}>Testing</Badge>
      <Badge color="emerald" leadingIcon={icons.check}>Done</Badge>
    </div>
  </div>
</div>`}
      >
        <BadgeWorkflowDemo />
      </ComponentSpecimen>
      <p>
        Badge does not own a workflow enum. Map the states your product uses to the fixed color set,
        a short label and, when it helps, an icon from the shared slot map. The label stays visible
        in every variant; color and icon never carry the meaning alone.
      </p>

      <h2 id="colors">Colors</h2>
      <ComponentSpecimen
        title="18 fixed colors · solid"
        code={`const colors = [
  "accent", "gray", "red", "orange", "amber", "yellow", "lime", "green",
  "emerald", "teal", "cyan", "blue", "indigo", "violet", "purple", "fuchsia",
  "pink", "rose",
];

{colors.map((color) => (
  <Badge key={color} color={color}>{color}</Badge>
))}`}
      >
        <BadgeColorsDemo />
      </ComponentSpecimen>
      <p>
        The solid variant mixes the selected hue into the page background and keeps the label on
        the foreground token. <code>gray</code> uses the neutral surface fill; <code>accent</code>{" "}
        follows the active accent token. Pick a color that reinforces your app's status mapping,
        not one that competes with it. See <a href="/docs/foundations/colors">Colors</a> before
        extending the fixed set.
      </p>

      <h2 id="sizes">Sizes</h2>
      <ComponentSpecimen
        code={`<Badge color="blue">Default · 24px</Badge>
<Badge color="blue" size="compact">Compact · 20px</Badge>
<Badge color="emerald" variant="dot">Default dot</Badge>
<Badge color="emerald" variant="dot" size="compact">Compact dot</Badge>`}
      >
        <BadgeSizesDemo />
      </ComponentSpecimen>
      <p>
        <code>default</code> is 24px tall; <code>compact</code> is 20px. Omit <code>size</code> to
        follow the surrounding size context. The older <code>sm</code>, <code>md</code> and{" "}
        <code>lg</code> values remain as aliases for the same two sizes.
      </p>

      <h2 id="icons">Leading icon</h2>
      <ComponentSpecimen
        code={`import { Tooltip, TooltipProvider } from "@/components/ui/tooltip";

const icons = useIcons();

<Badge color="emerald" leadingIcon={icons.check}>Ready</Badge>
<Badge color="amber" leadingIcon={icons.clock}>Needs review</Badge>

{/* In dot and ghost, the icon replaces the dot. */}
<Badge color="red" variant="dot" leadingIcon={icons["circle-alert"]}>Failed</Badge>

<TooltipProvider>
  <Tooltip content="Submitted November 20, 2026">
    <Badge color="blue" leadingIcon={icons.search}>Tracked</Badge>
  </Tooltip>
</TooltipProvider>`}
      >
        <BadgeIconsDemo />
      </ComponentSpecimen>
      <p>
        <code>leadingIcon</code> takes an icon from <code>useIcons()</code>. It is decorative and
        tinted to the badge color, so the text carries the meaning. In the <code>dot</code> and{" "}
        <code>ghost</code> variants it replaces the dot. Wrap a badge in a{" "}
        <a href="/docs/components/tooltip">Tooltip</a> when the short label needs a brief explanation.
      </p>

      <h2 id="rows">In a row</h2>
      <ComponentSpecimen
        title="ghost · status column"
        code={`<div className="flex w-full max-w-sm flex-col gap-2">
  <div className="flex items-center justify-between gap-4">
    <span className="text-body text-foreground">Scholarship application</span>
    <Badge color="emerald" variant="ghost">Published</Badge>
  </div>
  <div className="flex items-center justify-between gap-4">
    <span className="text-body text-foreground">Barangay clearance</span>
    <Badge color="amber" variant="ghost">For review</Badge>
  </div>
  <div className="flex items-center justify-between gap-4">
    <span className="text-body text-foreground">Old application</span>
    <Badge color="gray" variant="ghost">Archived</Badge>
  </div>
</div>

<ShapeProvider defaultShape="sharp">
  <Badge color="gray" variant="ghost">Sharp ghost</Badge>
</ShapeProvider>`}
      >
        <BadgeBorderlessDemo />
      </ComponentSpecimen>
      <p>
        <code>ghost</code> has no border or side padding, so its label lines up in dense rows and
        tables. Corners still follow the shared shape preference. Use the regular table text for
        detail; Badge is the short status column, not a sentence or a clickable control.
      </p>

      <ApiReference parts={BADGE_API} />

      <h2 id="accessibility">Accessibility</h2>
      <p>
        Keep a visible text label. The leading icon is hidden from assistive technology, and the
        color only reinforces the words. A squeezed badge trims its label with an ellipsis, so use
        short labels that remain clear in narrow columns. Badge is not interactive; wrap it in a
        named link or button when the status needs an action.
      </p>

      <h2>Related</h2>
      <p>
        Use <a href="/docs/components/table">Table</a> for status columns and{" "}
        <a href="/docs/components/card">Card</a> for record tiles. For a full message that needs
        an explanation or action, use <a href="/docs/components/alert">Alert</a> instead.
      </p>
    </ComponentArticle>
  );
}
