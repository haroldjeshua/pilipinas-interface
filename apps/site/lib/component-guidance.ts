// Short usage rules for the component pages. One line of use, then two
// concrete do / don't calls. Kept here so the pages do not drift apart.

export interface ComponentGuidance {
  usage: string;
  do: string;
  dont: string;
}

export const COMPONENT_GUIDANCE: Record<string, ComponentGuidance> = {
  alert: {
    usage: "A short inline callout that reports a condition inside a page or card.",
    do: "Keep one clear sentence under the title and let the variant carry tone.",
    dont: "Use it as a page-wide advisory with dismissal; use Banner for that.",
  },
  avatar: {
    usage: "An identity mark in a row, list or group: circle for an individual, square for an organization or community.",
    do: "Pass shape explicitly when person-versus-organization meaning matters, give meaningful avatars a name, use a scoped accent for themed initials, and use status for presence so its label is announced.",
    dont: "Use it for decorative art, rely on a colored dot alone for presence, or put actions inside the avatar.",
  },
  accordion: {
    usage: "FAQs, requirements and schedules where most readers need one section at a time.",
    do: "Keep triggers as short questions or noun phrases.",
    dont: "Hide a required step or a download behind an accordion.",
  },
  badge: {
    usage: "A status label scanned before the row is read.",
    do: "Keep the text label, map your own status enum to a color, and add a leading icon only as reinforcement.",
    dont: "Use color or icon alone, recolor outside the fixed set, or put long sentences in a badge.",
  },
  "navigation-menu": {
    usage: "A horizontal menu whose items open grouped content in one shared viewport.",
    do: "Mount one NavigationMenuViewport for all items, and keep each panel to two or three clear link groups. For distinct groups, use variant=\"framed\" with NavigationMenuGroup tiles and one gap step between them.",
    dont: "Use it for a single-level nav with no content, or mount a separate popup for every trigger.",
  },
  "provenance-note": {
    usage: "A fixed label stating that nearby content is a summary, an illustration or a sample, with its source attached.",
    do: "Put it beside the content it qualifies and name the authoritative source in sourceLabel.",
    dont: "Write a free-form disclaimer in prose, invent a source, or bury the note in a footer.",
  },
  "document-meta": {
    usage: "The identity block of a document: type, number, date, office and source as label and value rows.",
    do: "Pass only fields the source publishes, and use mono for codes and numbers that should align.",
    dont: "Fill unknown fields with placeholders, or restyle the rows into a table.",
  },
  banner: {
    usage: "One advisory that affects everyone on the page.",
    do: "Keep one primary action and let dismissal collapse the height.",
    dont: "Stack banners or use one for field validation.",
  },
  breadcrumb: {
    usage: "A locator in nested admin surfaces with real ancestor links.",
    do: "Let the middle collapse on narrow panels.",
    dont: "Repeat the main navigation or show the current page as a link.",
  },
  sheet: {
    usage: "Contextual detail that enters from an edge without replacing the page.",
    do: "Keep one titled panel, match the side to the content, and scope inset sheets to a real container.",
    dont: "Use it for a single decision; use Dialog. Do not add snap points to a side that has no drag.",
  },
  "file-upload": {
    usage: "A bounded set of files chosen through the native picker before submission.",
    do: "State the accepted types and size, keep the native picker, and pass real status only when it exists.",
    dont: "Simulate an upload, hide a rejection, or let the dropzone replace keyboard and OS file access.",
  },
  "date-picker": {
    usage: "One calendar date in a form where a free-form string would invite the wrong format.",
    do: "Set the locale explicitly and keep the label beside the control through Field.",
    dont: "Use it for a time, a range, or a date the browser could fill more honestly with a native input.",
  },
  pagination: {
    usage: "A known page count for a list or archive that cannot fit on one screen.",
    do: "Keep the current page visible and let the ends collapse into one ellipsis.",
    dont: "Shrink buttons to fit, or use it for an unknown or endless result set.",
  },
  "empty-state": {
    usage: "A region with no items yet, where the reader needs a reason and one way forward.",
    do: "Pick one variant across the product, write the title as a sentence, and keep one action.",
    dont: "Use it while loading or for an error; use Skeleton or a retry message instead.",
  },
  button: {
    usage: "The one clear action in a region.",
    do: "Use a specific label and pick one modifier per role; keep one contained action per region. Brand Soft is the accent secondary beside a dominant Brand/Gradient/Raised primary; Gradient is the flat expressive primary, Raised its tactile form.",
    dont: "Put two contained buttons (primary or brand) in one section, recolour a brand button without declaring its ink pair, use active for selection, or pass a plain host element (<a>) as an asChild child from a Server Component — it can fail the element check at hydration and flip to a <button>; pass a component element (next/link Link) instead.",
  },
  card: {
    usage: "One record, tile or summary with a clear next step.",
    do: "Use CardGroup for collections and make the card actionable only when needed.",
    dont: "Nest cards or drop a full ledger inside one.",
  },
  checkbox: {
    usage: "Independent items in a requirements list or consent row, where several options can be on at once and each stays visible.",
    do: "Pair it with Field (horizontal row, FieldLabel, FieldDescription) and use indeterminate only to report a partial select-all; name groups with FieldSet and FieldLegend.",
    dont: "Use it for mutually exclusive choices (Radio Group) or settings that apply immediately (Switch), or hide options behind a toggle.",
  },
  "code-block": {
    usage: "Short source or command snippets where the exact string matters.",
    do: "Set a language label and keep lines short enough to read on a phone.",
    dont: "Use it for prose or paste long transcripts into it.",
  },
  combobox: {
    usage: "A large option set that needs search or a create row.",
    do: "Inject verified data and keep the items array stable.",
    dont: "Use it for three short options; use Select or Radio Group.",
  },
  "command-menu": {
    usage: "One app-wide palette for navigation and actions.",
    do: "Mount one instance at the root and bind mod+k there.",
    dont: "Use it as a form control or mount two competing palettes.",
  },
  "alert-dialog": {
    usage: "A consequential decision that needs an explicit response before the user continues.",
    do: "Use for destructive or irreversible actions, name the consequence in the title/description, and make Cancel the safe default.",
    dont: "Use it for routine notices, non-destructive forms, or as a generic modal.",
  },
  dialog: {
    usage: "A short decision that needs the rest of the page to stop.",
    do: "Give it a title and keep one primary action in the footer.",
    dont: "Use it for validation or nest a second modal without a reason.",
  },
  field: {
    usage: "Every text control that needs a label, help and an error.",
    do: "Link the label and error to the control with htmlFor and aria-describedby.",
    dont: "Use the placeholder as a label or show help and error together.",
  },
  input: {
    usage: "Single-line text entry inside a Field.",
    do: "Give it an id the FieldLabel points at, and aria-invalid when its FieldError shows.",
    dont: "Ship it bare without Field, or use the placeholder as the only instruction.",
  },
  "government-id-input": {
    usage: "A Philippine government ID type plus number, with per-type format hints.",
    do: "Inject or accept the default type list, validate format on blur, and keep the hint visible beside the number field.",
    dont: "Assume one uniform ID format, invent document numbers, or claim format checks prove authenticity.",
  },
  "location-selector": {
    usage: "The PSGC cascade: region, province, city/municipality, barangay.",
    do: "Inject provinces/cities/barangays from a verified PSA export whose parentCodes match the bundled 10-digit region codes exactly; show your export's dataCurrency.",
    dont: "Bundle, invent, or mix code shapes (short '04' vs published 10-digit) — a stale or mismatched cascade is worse than none.",
  },
  popover: {
    usage: "Compact contextual content anchored to one control.",
    do: "Give it a title and keep the content short.",
    dont: "Nest popovers or use one for validation text that must stay visible.",
  },
  spinner: {
    usage: "Work is in progress and the duration is unknown.",
    do: "Pair it with a label that names what is happening, and use it inside the control or region that is busy.",
    dont: "Use it for measurable work (use Progress), for content layout (use Skeleton), or as decoration.",
  },
  progress: {
    usage: "A task whose completion can be measured, or whose duration is unknown.",
    do: "Name the bar and say what is being processed nearby.",
    dont: "Move it backwards for effect or use it for a single button action.",
  },
  "radio-group": {
    usage: "Mutually exclusive choices with labels that need more than a few words.",
    do: "Keep every option visible and use value plus onValueChange.",
    dont: "Use it for independent checks or more than seven options.",
  },
  "scroll-area": {
    usage: "Nested overflow that needs a thin thumb and an edge hint.",
    do: "Constrain the outer box and put scroll-fade on the viewport.",
    dont: "Wrap short content or hide scrollable content without an affordance.",
  },
  "input-group": {
    usage: "An input extended with icons, prefix/suffix text, or an attached action.",
    do: "Use it for search, currency, URLs, usernames, or a clear attached action. Keep the control accessible and the addon secondary.",
    dont: "Use it to decorate every field, hide the label, or turn addons into a complex toolbar.",
  },
  "input-otp": {
    usage: "A one-time code sent to the reader's phone or email, entered to confirm identity or a transaction.",
    do: "Keep one code per session, ship the error sentence beside the boxes, and let SMS autofill do the typing.",
    dont: "Use it for general numeric entry (use Input or Slider), or signal a wrong code with tint alone.",
  },
  "segmented-control": {
    usage: "A small set of mutually exclusive view choices that sit beside the content they affect, like density or section switches.",
    do: "Keep labels short and the set to five options or fewer; let the selection follow the arrows.",
    dont: "Use it for form choices with labels that need a field row (use Radio Group), for switching whole views (use Tabs), or let it wrap onto a second row.",
  },
  select: {
    usage: "A closed set where one value stays visible on the trigger.",
    do: "Label it with FieldLabel and keep option values stable.",
    dont: "Use it when the set is large enough to need search.",
  },
  skeleton: {
    usage: "A loading placeholder where the layout is already known.",
    do: "Keep a heading or status line so the region still makes sense.",
    dont: "Show it for instant responses or leave it in place permanently.",
  },
  "status-tracker": {
    usage: "The recorded stages of a submitted application or transaction the reader returns to check.",
    do: "Supply dated events in order, mark the step that needs action with attention, and write what happens next in its description.",
    dont: "Use it for in-flow navigation (use Stepper), invent office processes or dates, or imply a decision before one exists.",
  },
  stepper: {
    usage: "A multi-stage application the reader may have to leave and resume, where remaining stages must stay visible from the start.",
    do: "Supply plain stage names as data, keep completed stages navigable, turn on showControls for back/continue movement, and own validation, autosave and resume in the consumer.",
    dont: "Reduce progress to a percentage bar or current-step-only indicator, invent agency stage vocabulary in the component, or stage a form whose steps have no real order.",
  },
  "on-this-page": {
    usage: "A right-rail contents list for a long page whose headings name its sections.",
    do: "Pass explicit items when the sections are known on the server, and let scanned headings carry stable ids.",
    dont: "Use it as site navigation, or hide its links in a tooltip.",
  },
  slider: {
    usage: "A bounded numeric choice where a number has a known range and an exact step.",
    do: "Name the quantity, keep the step meaningful, use a discrete steps list for bands, and pick the bar track when the stops must read at a glance.",
    dont: "Use it for free-form numbers or as a progress indicator; use Text Field and Progress.",
  },
  switch: {
    usage: "A boolean setting that takes effect as soon as it changes, with optional state words and a description.",
    do: "Name the setting (label, or aria-label on the bare form), keep the label steady, and use readOnly instead of disabled when the value must stay readable.",
    dont: "Use it for a form tick that only matters on submit (Checkbox), for mutually exclusive choices (Radio Group), or unnamed. A bare switch still needs aria-label.",
  },
  table: {
    usage: "Wide ledgers that need scanning, selection and row actions.",
    do: "Give each row an index and use Badge for status columns.",
    dont: "Use it for tiny two-column layouts or expect a built-in sort API.",
  },
  textarea: {
    usage: "Multiline text entry for messages, notes, or descriptions.",
    do: "Use with Field for label/description/error. Set rows or limits only when the task needs them.",
    dont: "Use it for short single-line values or force a tiny fixed box for long answers.",
  },
  tabs: {
    usage: "Two to five peer views of the same record.",
    do: "Share one idPrefix between the list and its panels.",
    dont: "Use them for steps in a transaction or page-level navigation.",
  },
  tooltip: {
    usage: "A short hint that names an icon or shows a shortcut.",
    do: "Keep the control's accessible name even when a tooltip is present.",
    dont: "Put links or validation text inside the bubble.",
  },
};
