// The decisions a component owns and the boundaries consumers should not
// cross. Written from the source in components/ui, as data, so docs and checks
// describe the same contract. It is not a second implementation of the API.
// Component pages surface the customization subset; the full record is here
// for checks and for agents reading source.

export interface ComponentContract {
  /** Docs slug and registry item name. */
  readonly slug: string;
  readonly title: string;
  /** What the component owns, in one sentence. */
  readonly responsibility: string;
  readonly variants: readonly string[];
  readonly sizes: readonly string[];
  readonly states: readonly string[];
  readonly composition: readonly string[];
  /** Legitimate consumer overrides, chiefly layout and placement. */
  readonly consumerMayOverride: readonly string[];
  /** Implementation details the component keeps under its control. */
  readonly controlled: readonly string[];
  readonly accessibility: readonly string[];
  readonly note?: string;
}

export const COMPONENT_CONTRACTS: Readonly<Record<string, ComponentContract>> = {
  button: {
    slug: "button",
    title: "Button",
    responsibility: "One affirmative action in a region. Owns its fill, ring, padding, radius and press motion.",
    variants: ["primary", "secondary", "outline", "tertiary", "ghost", "link", "destructive"],
    sizes: ["default", "compact", "icon", "icon-compact"],
    states: ["hover", "active", "focus-visible", "disabled", "loading", "held while its popup is open", "forced active"],
    composition: ["children as the label", "asChild or render for the root element", "leadingIcon and trailingIcon", "icon-only"],
    consumerMayOverride: ["placement with w-full, mt-4 or shrink-0", "space around it via the parent's gap", "native button attributes"],
    controlled: ["padding and height from the size", "fill, ring and press geometry from the variant", "spinner and icon sizing", "focus ring"],
    accessibility: ["native button semantics", "aria-busy while loading", "visible focus ring", "an accessible name on the consumer when the button is icon-only"],
    note: "tertiary is a compatibility alias; sm/md/lg and icon-sm/icon-lg resolve onto the canonical sizes.",
  },
  field: {
    slug: "field",
    title: "Text Field",
    responsibility: "A label, control, description and error as one accessible row. Owns wiring and rhythm, not the control's visual identity.",
    variants: ["orientation: vertical", "orientation: horizontal", "orientation: responsive"],
    sizes: ["default", "compact", "inherited from the surrounding size context"],
    states: ["data-invalid on the row", "aria-invalid on the control", "disabled on the control", "hover and focus on the control"],
    composition: ["FieldLabel, FieldDescription, FieldError", "FieldGroup, FieldSet, FieldLegend, FieldContent, FieldTitle, FieldSeparator", "Input, Textarea, Select, Switch, Checkbox or Slider as the control"],
    consumerMayOverride: ["layout on the row and each slot", "control width", "className on any part"],
    controlled: ["htmlFor and aria-describedby wiring", "which control receives the links, through its data-slot", "label and message typography"],
    accessibility: ["label linked with htmlFor", "description and error linked with aria-describedby", "aria-invalid belongs on the control", "the row becomes a group only when named"],
    note: "The field item installs the row; input and textarea install the controls and are documented on this page.",
  },
  card: {
    slug: "card",
    title: "Card",
    responsibility: "One record or tile with a clear next step. CardGroup owns collection layout and the fluid hover highlight.",
    variants: ["CardGroup orientation: card", "CardGroup orientation: inline", "border: none", "border: outlined", "separated tiles", "fluidHover on or off"],
    sizes: ["default", "compact", "inherited from the surrounding size context"],
    states: ["selected", "disabled", "dismissible", "fluid hover active", "clickable through href or onClick"],
    composition: ["CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter", "CardMedia, CardImage, CardFeature, CardButton", "CardGroup assigns each card its index", "CardEyebrow is deprecated"],
    consumerMayOverride: ["layout with className on each part", "CardGroup columns, border, separation and hover", "content and actions inside the slots"],
    controlled: ["surface level from the Surfaces system", "the stretched click overlay and its z-layering", "title weight animation", "dividers between neighbours", "the group-injected index"],
    accessibility: ["an explicit label for the stretched link or button", "aria-pressed when selected", "visible focus ring", "a keyboard-reachable dismiss control"],
    note: "CardButton carries a small local variant set so Card still installs standalone.",
  },
  badge: {
    slug: "badge",
    title: "Badge",
    responsibility: "A short status or category label scanned before the row is read. It is not interactive.",
    variants: ["solid", "dot", "ghost", "18 fixed color options"],
    sizes: ["default", "compact", "inherited from the surrounding size context"],
    states: ["no interactive states; status is carried by the color and the label"],
    composition: ["root span", "colored dot in dot and ghost variants", "label span"],
    consumerMayOverride: ["layout with className", "the color chosen from the fixed set"],
    controlled: ["the 18 color values", "the 15% tint mixed into the background in solid", "foreground text color", "dot size and shape"],
    accessibility: ["keep a text label; color is never the only signal", "no button or link semantics"],
    note: "Gray uses the theme's neutral fill and muted text instead of a hue.",
  },
  combobox: {
    slug: "combobox",
    title: "Combobox",
    responsibility: "A searchable selection over consumer-supplied data. The primitive owns filtering, listbox semantics, positioning and dismissal; this layer owns fluid hover, spring motion and the check animation.",
    variants: ["single", "multiple", "create row through onCreate", "hideSelected in multiple mode"],
    sizes: ["default", "compact", "inherited from the surrounding size context"],
    states: ["open", "highlighted row", "selected", "disabled", "empty", "every item selected", "required"],
    composition: ["ComboboxInput", "ComboboxChips in multiple mode", "ComboboxContent", "ComboboxList", "ComboboxItem", "ComboboxEmpty", "comboboxFieldVariants for the field shell"],
    consumerMayOverride: ["items and the filter function", "item labels and createLabel", "className on the parts"],
    controlled: ["listbox wiring and aria-activedescendant", "the reserved create value and hidden form input", "popup positioning and dismissal", "fluid hover and the spring exit"],
    accessibility: ["the input keeps focus while arrows move the highlight", "listbox semantics from the primitive", "disabled rows are skipped", "the empty result is a real row"],
    note: "Keep the items array stable; the internal create value is reserved and cannot collide with a consumer's.",
  },
  alert: {
    slug: "alert",
    title: "Alert",
    responsibility: "An inline callout that states a condition inside a region. Owns its role mapping, tone tokens and icon tint.",
    variants: ["default", "warning", "destructive", "success"],
    sizes: ["inherited from the surrounding size context"],
    states: ["role=alert for warning and destructive", "role=status for default and success", "consumer role override"],
    composition: ["AlertIcon is optional", "AlertContent stacks the title and description", "a single sentence works without the content wrapper"],
    consumerMayOverride: ["layout with className", "role when the context needs it", "icon through AlertIcon"],
    controlled: ["variant-to-role mapping", "surface tint from the status token", "icon tint", "non-dismissible behavior"],
    accessibility: ["warning and destructive announce as alert", "default and success announce as status", "words carry the tone and color reinforces it", "no dismiss control"],
    note: "Alert stays in the page; a page-level advisory belongs in Banner.",
  },
  avatar: {
    slug: "avatar",
    title: "Avatar",
    responsibility: "An identity mark that degrades from image to initials to icon. Owns the fallback order, size ladder and group overlap.",
    variants: ["image", "initials", "icon", "circle", "square"],
    sizes: ["xs", "sm", "md", "default", "lg", "xl", "2xl"],
    states: ["image loaded", "image failed or missing", "group overflow"],
    composition: ["Avatar", "AvatarImage", "AvatarFallback", "AvatarIcon", "AvatarGroup with max"],
    consumerMayOverride: ["layout with className", "size and shape", "name and decorative", "image source and attributes"],
    controlled: ["fallback order", "initials derivation", "overlap and the +N chip", "size and icon scaling", "the img or hidden role switch"],
    accessibility: ["name labels the avatar as an image", "decorative hides it", "the +N chip is labelled", "actions sit outside the avatar"],
    note: "AvatarGroup applies its size and shape to its children.",
  },
  dialog: {
    slug: "dialog",
    title: "Dialog",
    responsibility: "A centered interruption for one decision. Owns the portal, backdrop, focus, dismissal and exit timing.",
    variants: ["backdrop: scrim", "backdrop: blur", "backdrop: transparent", "backdrop: none"],
    sizes: ["sm", "lg", "xl"],
    states: ["open", "closing while the exit spring finishes", "bounded region with modal=false"],
    composition: ["Dialog", "DialogTrigger", "DialogContent", "DialogHeader", "DialogTitle", "DialogDescription", "DialogFooter", "DialogClose"],
    consumerMayOverride: ["trigger through render or asChild", "layout with className", "container for a bounded region", "size and backdrop choice"],
    controlled: ["portal and z-layer", "backdrop treatments", "focus move and return", "Escape and outside press", "exit spring held until complete", "size presets"],
    accessibility: ["DialogTitle names the panel", "focus returns to the trigger", "one primary action in the footer", "no nested modal without an explicit reason"],
    note: "xl is a composed canvas; Sheet renders the same backdrop vocabulary from its own primitive.",
  },
  sheet: {
    slug: "sheet",
    title: "Sheet",
    responsibility: "An edge-anchored panel for contextual detail. Owns side, swipe, snap points and the backdrop; distinct from Dialog.",
    variants: ["side: bottom | top | left | right", "backdrop: scrim | blur | transparent | none", "modal | trap-focus | non-modal", "inset with container"],
    sizes: ["sm", "md", "lg", "custom length"],
    states: ["drag following the pointer", "snap point change", "dismissible=false", "closing exit"],
    composition: ["Sheet", "SheetTrigger", "SheetContent", "SheetHeader", "SheetTitle", "SheetDescription", "SheetFooter", "SheetClose"],
    consumerMayOverride: ["side and size", "backdrop choice", "snapPoints and dismissible", "container and className"],
    controlled: ["Drawer swipe direction and viewport", "focus move and return", "snap point wiring", "backdrop treatments", "exit timing"],
    accessibility: ["SheetTitle names the panel", "Escape and the named close button dismiss it", "reduced motion removes the slide and keeps the fade", "no nested modal without an explicit reason"],
    note: "Snap points apply to the bottom side only.",
  },
  slider: {
    slug: "slider",
    title: "Slider",
    responsibility: "A bounded numeric choice with a keyboard-operable thumb. Owns snapping, the value label, hit area and motion.",
    variants: ["pips", "scrubber", "compact", "single", "range", "discrete steps"],
    sizes: ["compact", "inherited from the surrounding size context"],
    states: ["hover preview", "pressed drag", "settled on a step", "disabled", "range thumbs held apart"],
    composition: ["Slider", "label", "value display", "track and fill", "step pips", "one or two thumbs"],
    consumerMayOverride: ["value and onChange", "min, max, step and steps", "formatValue and valuePosition", "layout with className"],
    controlled: ["thumb hit area", "step snapping and range ordering", "aria-valuenow wiring", "spring tiers and the reduced-motion fallback", "hover preview timing"],
    accessibility: ["label names the quantity", "arrow keys operate the real input", "formatValue supplies the spoken discrete value", "disabled blocks interaction"],
    note: "variant is ignored by the compact design; a discrete steps list overrides step.",
  },
  popover: {
    slug: "popover",
    title: "Popover",
    responsibility: "A small anchored surface for secondary content. Owns positioning, collision flipping and dismissal.",
    variants: ["modal=false", "modal=trap-focus", "side and align"],
    sizes: ["288px panel default", "inherited from the surrounding size context"],
    states: ["open", "flipped on collision", "outside press or Escape close", "substrate-driven surface level"],
    composition: ["Popover", "PopoverTrigger", "PopoverContent", "PopoverTitle", "PopoverDescription", "PopoverClose"],
    consumerMayOverride: ["side, align and sideOffset", "trigger through render or asChild", "content and className"],
    controlled: ["positioner and flip", "surface level from the substrate", "enter and exit choreography", "focus behavior by modal mode"],
    accessibility: ["PopoverTitle names the panel", "non-modal leaves the page interactive", "trap-focus holds focus when required", "not a home for persistent validation text"],
    note: "Use Select when the panel only lists choices.",
  },
  progress: {
    slug: "progress",
    title: "Progress",
    responsibility: "Reports how much of a task is done, or that work is underway with no known duration. Owns the role and the fill.",
    variants: ["determinate", "indeterminate"],
    sizes: ["inherited from the surrounding size context"],
    states: ["bounded fill", "pulsing indeterminate bar", "static fill under reduced motion"],
    composition: ["label row", "optional numeric value", "progressbar track", "fill"],
    consumerMayOverride: ["label and value text", "value and max", "showValue", "width with className"],
    controlled: ["progressbar role and aria values", "indeterminate aria-busy", "fill token from the accent preference", "300ms width transition and its reduced-motion removal"],
    accessibility: ["label names the bar", "increments are not announced to a live region", "pair the bar with a sentence about the task"],
    note: "Omit value for indeterminate work; never fake completion.",
  },
  skeleton: {
    slug: "skeleton",
    title: "Skeleton",
    responsibility: "Holds the shape of content while it loads. Owns aria-hidden, the pulse and the radius from the shape context.",
    variants: ["Skeleton block", "SkeletonText lines"],
    sizes: ["set by consumer className", "text lines default to h-3 with a shorter final line"],
    states: ["pulse", "static under reduced motion"],
    composition: ["Skeleton", "SkeletonText", "composed into the shape of the real content"],
    consumerMayOverride: ["width, height and radius with className", "the number of text lines"],
    controlled: ["aria-hidden", "selected fill token", "shape radius", "pulse and its reduced-motion stop"],
    accessibility: ["hidden from assistive technology", "the surrounding region carries the status", "never permanent decoration"],
    note: "Do not wrap a fully built card in a skeleton.",
  },
};
