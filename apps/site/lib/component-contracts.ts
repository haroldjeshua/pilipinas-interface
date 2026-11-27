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
};
