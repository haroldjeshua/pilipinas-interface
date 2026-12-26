import type { Metadata } from "next";
import { ComponentArticle, ComponentSpecimen } from "@/components/component-article";
import { ApiReference, type ApiPart } from "@/components/api-reference";
import {
  AlertDemo,
  AlertWarningDemo,
  AlertSuccessDemo,
  AlertDestructiveDemo,
  AlertNoIconDemo,
  AlertBareDemo,
  AlertActionDemo,
  AlertDefaultSizeDemo,
  AlertCompactSizeDemo,
  AlertSharpShapeDemo,
  AlertRoundedShapeDemo,
  AlertPillShapeDemo,
  AlertAccentDemo,
  AlertAccentCobaltDemo,
  AlertAccentCrimsonDemo,
  AlertAccentSectorDemo,
  AlertRightActionDemo,
  AlertDismissibleDemo,
  AlertLoadingDemo,
} from "./demo";

export const metadata: Metadata = { title: "Alert" };

const ALERT_API: ApiPart[] = [
  {
    name: "Alert",
    description: "The callout. Picks its live-region role from the variant unless you pass one.",
    props: [
      { prop: "variant", type: '"default" | "warning" | "destructive" | "success" | "accent"', default: '"default"', description: "Tone, tint and role together. accent tints from the surrounding scope's accent pair and never interrupts." },
      { prop: "loading", type: "boolean", default: "false", description: "Spinner in the icon slot, aria-busy, and a polite status role. The spin drops under reduced motion." },
      { prop: "role", type: "string", default: "from variant", description: 'Overrides the mapping: "alert" for warning and destructive, "status" otherwise.' },
      { prop: "size", type: '"default" | "compact"', default: "SizeProvider", description: "Pins the type, padding and glyph to one ladder step." },
      { prop: "…div props", type: "HTMLAttributes", description: "className is layout; the fill and border belong to the variant." },
    ],
  },
  {
    name: "AlertIcon",
    description: "Optional leading glyph. Decorative: the words carry the meaning.",
    props: [
      { prop: "icon", type: "IconComponent", description: "Replaces the variant's glyph from the slot map." },
      { prop: "variant", type: "AlertVariant", default: "inherited", description: "Overrides the tint without changing the alert's own variant." },
      { prop: "…span props", type: "HTMLAttributes", description: "Passed to the glyph wrapper." },
    ],
  },
  {
    name: "AlertContent",
    description: "Stacks the title, description and any actions in the text column.",
    props: [
      { prop: "…div props", type: "HTMLAttributes", description: "min-w-0 flex-1 column with a 2px gap." },
    ],
  },
  {
    name: "AlertTitle",
    description: "One short sentence naming the condition.",
    props: [
      { prop: "…h5 props", type: "HTMLAttributes", description: "Takes the body type role at the active size." },
    ],
  },
  {
    name: "AlertDescription",
    description: "The specific detail. Foreground on every tint, for contrast.",
    props: [
      { prop: "…p props", type: "HTMLAttributes", description: "Caption size on the body leading." },
    ],
  },
  {
    name: "AlertClose",
    description: "The dismiss affordance. Alert keeps no visibility state: your onClick removes it.",
    props: [
      { prop: "label", type: "string", default: '"Dismiss"', description: "Accessible name of the close button." },
      { prop: "onClick", type: "() => void", description: "Wire this to your state. Collapse the height with the shared spring tiers (see Dismissible)." },
      { prop: "…button props", type: "ButtonHTMLAttributes", description: "type defaults to button." },
    ],
  },
];

export default function AlertPage() {
  return (
    <ComponentArticle
      slug="alert"
      title="Alert"
      previewLabel="Default"
      lede="A condition stated inside the page: information, a warning, success, or an error. It stays in the flow and does not dismiss itself."
    >
      <AlertDemo />

      <h2 id="variants">Variants</h2>
      <ComponentSpecimen
        title="warning · role=alert"
        code={`<Alert variant="warning">
  <AlertIcon />
  <AlertContent>
    <AlertTitle>Payment window closes Friday</AlertTitle>
    <AlertDescription>Settle before the 21st to guarantee release.</AlertDescription>
  </AlertContent>
</Alert>`}
      >
        <AlertWarningDemo />
      </ComponentSpecimen>
      <ComponentSpecimen
        title="success · role=status"
        code={`<Alert variant="success">
  <AlertIcon />
  <AlertContent>
    <AlertTitle>Application received</AlertTitle>
    <AlertDescription>Reference PH-2026-0842. Keep the number for status checks.</AlertDescription>
  </AlertContent>
</Alert>`}
      >
        <AlertSuccessDemo />
      </ComponentSpecimen>
      <ComponentSpecimen
        title="destructive · role=alert"
        code={`<Alert variant="destructive">
  <AlertIcon />
  <AlertContent>
    <AlertTitle>Data did not load</AlertTitle>
    <AlertDescription>We could not load responses for this run. Retry shortly.</AlertDescription>
  </AlertContent>
</Alert>`}
      >
        <AlertDestructiveDemo />
      </ComponentSpecimen>
      <p>
        <code>warning</code> and <code>destructive</code> announce as <code>role="alert"</code>;{" "}
        <code>default</code> and <code>success</code> as <code>role="status"</code>. Pass{" "}
        <code>role</code> to override. Every variant sits on the <code>--surface-3</code> card step
        with its status token mixed in. Title and description stay foreground — like{" "}
        <a href="/docs/components/banner">Banner</a>, muted grey drops under 4.5:1 on tinted fills —
        so the words carry the tone and color only reinforces it.
      </p>

      <h2 id="accent">Accent, national and sector color</h2>
      <ComponentSpecimen
        title="accent · status"
        code={`<Alert variant="accent">
  <AlertIcon />
  <AlertContent>
    <AlertTitle>New CLI version available</AlertTitle>
    <AlertDescription>Brand accent from the surrounding scope — no status token involved.</AlertDescription>
  </AlertContent>
</Alert>`}
      >
        <AlertAccentDemo />
      </ComponentSpecimen>
      <ComponentSpecimen
        title="national · cobalt"
        code={`<div data-accent="cobalt">
  <Alert variant="accent">
    <AlertIcon />
    <AlertContent>
      <AlertTitle>National accent · Cobalt</AlertTitle>
      <AlertDescription>The data-accent scope recolours the fluid accent pair underneath.</AlertDescription>
    </AlertContent>
  </Alert>
</div>`}
      >
        <AlertAccentCobaltDemo />
      </ComponentSpecimen>
      <ComponentSpecimen
        title="national · crimson"
        code={`<div data-accent="crimson">
  <Alert variant="accent">
    <AlertIcon />
    <AlertContent>
      <AlertTitle>National accent · Crimson</AlertTitle>
      <AlertDescription>Selection, focus and brand actions follow the same scope.</AlertDescription>
    </AlertContent>
  </Alert>
</div>`}
      >
        <AlertAccentCrimsonDemo />
      </ComponentSpecimen>
      <ComponentSpecimen
        title="sector · OP PH"
        code={`<SystemTheme slug="op-ph">
  <Alert variant="accent">
    <AlertIcon />
    <AlertContent>
      <AlertTitle>Sector accent · OP PH</AlertTitle>
      <AlertDescription>The system scope declares its own accent pair — oxide here.</AlertDescription>
    </AlertContent>
  </Alert>
</SystemTheme>`}
      >
        <AlertAccentSectorDemo />
      </ComponentSpecimen>
      <p>
        <code>variant="accent"</code> is the non-semantic option: it tints from whichever accent
        pair the surrounding scope declares — the preference accent by default, a national{" "}
        <code>data-accent</code> scope (cobalt, crimson, kahel), or a sector{" "}
        <code>SystemTheme</code> (OP PH&apos;s oxide above). It announces as{" "}
        <code>status</code>, never <code>alert</code>: brand color is information, not an
        interruption. <a href="/docs/components/badge">Badge</a> carries its own palette for
        category labels; Alert deliberately does not copy it — meaning stays on the status tokens,
        identity comes from the scope. The scopes themselves are introduced on{" "}
        <a href="/docs/foundations/expressions">Expressions</a>: cultural palettes, sector themes
        and the accent switcher, all reusable here.
      </p>

      <h2 id="composition">Composition</h2>
      <ComponentSpecimen
        title="no icon"
        code={`<Alert variant="default">
  <AlertContent>
    <AlertTitle>No icon, same contract</AlertTitle>
    <AlertDescription>The icon is optional; tone still reads from the words and tint.</AlertDescription>
  </AlertContent>
</Alert>`}
      >
        <AlertNoIconDemo />
      </ComponentSpecimen>
      <ComponentSpecimen
        title="bare sentence"
        code={`<Alert variant="default">
  <AlertIcon />
  Schedules may change with the weather — check the barangay page before travelling.
</Alert>`}
      >
        <AlertBareDemo />
      </ComponentSpecimen>
      <ComponentSpecimen
        title="loading · spinner in the icon slot"
        code={`<Alert variant="default" loading>
  <AlertIcon />
  <AlertContent>
    <AlertTitle>Importing 12 pages…</AlertTitle>
    <AlertDescription>New pages appear in the sidebar as they finish.</AlertDescription>
  </AlertContent>
</Alert>`}
      >
        <AlertLoadingDemo />
      </ComponentSpecimen>
      <p>
        Every part is optional. <code>AlertContent</code> stacks title over description; a single
        sentence works bare beside the icon. <code>AlertIcon</code> inherits the variant&apos;s
        glyph and tint unless you pass <code>icon</code> or <code>variant</code>.{" "}
        <code>loading</code> swaps in a spinning loader, marks the alert <code>aria-busy</code>{" "}
        and keeps the announcement polite (<code>status</code>); the spin is dropped under reduced
        motion.
      </p>

      <h2 id="with-action">With action</h2>
      <ComponentSpecimen
        title="action in content"
        code={`<Alert variant="warning">
  <AlertIcon />
  <AlertContent>
    <AlertTitle>Refresh budget almost used</AlertTitle>
    <AlertDescription>You are near this month's limit for this category.</AlertDescription>
    <div className="mt-2 flex gap-2">
      <Button size="compact" variant="secondary">Refresh now</Button>
      <Button size="compact" variant="ghost">View usage</Button>
    </div>
  </AlertContent>
</Alert>`}
      >
        <AlertActionDemo />
      </ComponentSpecimen>
      <ComponentSpecimen
        title="action at right edge"
        code={`<Alert variant="default">
  <AlertIcon />
  <AlertContent>
    <AlertTitle>Offline editing is available</AlertTitle>
    <AlertDescription>Turn it on to keep writing when your connection drops.</AlertDescription>
  </AlertContent>
  <div className="flex shrink-0 items-center">
    <Button size="compact" variant="secondary">Enable</Button>
  </div>
</Alert>`}
      >
        <AlertRightActionDemo />
      </ComponentSpecimen>
      <p>
        Two placements, both composition: actions under the description inside{" "}
        <code>AlertContent</code>, or pinned at the right edge as a centered sibling. Keep them to
        the one next step the message implies — and never a destructive action without a
        confirmation elsewhere.
      </p>

      <h2 id="dismissible">Dismissible</h2>
      <ComponentSpecimen
        title="dismissible · AlertClose + collapse"
        code={`const [visible, setVisible] = useState(true);
const reduceMotion = useReducedMotion();

{/* Fixed stage height: no layout shift while the alert collapses. */}
<div className="flex h-28 items-center justify-center">
  <AnimatePresence initial={false} mode="wait">
    {visible ? (
      <motion.div
        key="alert"
        className="w-full overflow-hidden"
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: "auto" }}
        exit={{ opacity: 0, height: 0,
          transition: reduceMotion ? { duration: 0 }
            : { ...spring.moderate, duration: spring.moderate.exit.duration } }}
        transition={reduceMotion
          ? { duration: 0 }
          : { ...spring.moderate, opacity: { duration: 0.06 } }}
      >
        <Alert variant="warning">
          <AlertIcon />
          <AlertContent>
            <AlertTitle>API key expires soon</AlertTitle>
            <AlertDescription>Rotate it before requests start failing.</AlertDescription>
          </AlertContent>
          <AlertClose onClick={() => setVisible(false)} />
        </Alert>
      </motion.div>
    ) : (
      <Button size="compact" variant="ghost" onClick={() => setVisible(true)}>
        Show alert
      </Button>
    )}
  </AnimatePresence>
</div>`}
      >
        <AlertDismissibleDemo />
      </ComponentSpecimen>
      <p>
        Dismissal is yours: <code>AlertClose</code> renders the named close button, your state
        removes the alert from the render, and the departure is a height collapse on the shared{" "}
        <code>spring.moderate</code> tier with the body fading ahead of the clip edge. Under
        reduced motion the collapse drops and only the fade remains, per{" "}
        <a href="/docs/foundations/motion">Motion &amp; Transitions</a>. The specimen holds a
        fixed stage height so nothing shifts, and the centered restore control waits for the
        collapse (<code>mode="wait"</code>); it is demo scaffolding, not part of the component.
      </p>

      <h2 id="sizes">Sizes</h2>
      <ComponentSpecimen
        title="default · 36px rhythm"
        code={`<Alert variant="success" size="default">
  <AlertIcon />
  <AlertContent>
    <AlertTitle>Default size</AlertTitle>
    <AlertDescription>Body title, caption description at the 36px rhythm: 16px glyph.</AlertDescription>
  </AlertContent>
</Alert>`}
      >
        <AlertDefaultSizeDemo />
      </ComponentSpecimen>
      <ComponentSpecimen
        title="compact · 28px rhythm"
        code={`<Alert variant="success" size="compact">
  <AlertIcon />
  <AlertContent>
    <AlertTitle>Compact size</AlertTitle>
    <AlertDescription>One step down everywhere — type, leading and the 14px glyph.</AlertDescription>
  </AlertContent>
</Alert>`}
      >
        <AlertCompactSizeDemo />
      </ComponentSpecimen>
      <p>
        Title takes the body role, description the caption size on body leading, and the glyph
        follows the ladder icon step (16px → 14px). Omit <code>size</code> and the alert follows
        the surrounding size context.
      </p>

      <h2 id="shapes">Shapes</h2>
      <ComponentSpecimen
        title="sharp"
        code={`<ShapeProvider defaultShape="sharp">
  <Alert variant="warning">
    <AlertIcon />
    <AlertContent>
      <AlertTitle>Sharp corners</AlertTitle>
      <AlertDescription>The container role follows the shape context, like every shell.</AlertDescription>
    </AlertContent>
  </Alert>
</ShapeProvider>`}
      >
        <AlertSharpShapeDemo />
      </ComponentSpecimen>
      <ComponentSpecimen
        title="rounded"
        code={`<ShapeProvider defaultShape="rounded">
  <Alert variant="warning">
    <AlertIcon />
    <AlertContent>
      <AlertTitle>Rounded corners</AlertTitle>
      <AlertDescription>The container role follows the shape context, like every shell.</AlertDescription>
    </AlertContent>
  </Alert>
</ShapeProvider>`}
      >
        <AlertRoundedShapeDemo />
      </ComponentSpecimen>
      <ComponentSpecimen
        title="pill"
        code={`<ShapeProvider defaultShape="pill">
  <Alert variant="warning">
    <AlertIcon />
    <AlertContent>
      <AlertTitle>Pill corners</AlertTitle>
      <AlertDescription>The container role follows the shape context, like every shell.</AlertDescription>
    </AlertContent>
  </Alert>
</ShapeProvider>`}
      >
        <AlertPillShapeDemo />
      </ComponentSpecimen>
      <p>
        Corners take the container role from the shape context, so the callout nests concentrically
        inside cards and shells in every variant.
      </p>

      <ApiReference parts={ALERT_API} />

      <h2 id="accessibility">Accessibility</h2>
      <p>
        The role decides how a screen reader announces the message: <code>alert</code> interrupts,{" "}
        <code>status</code> waits. Keep the title to one short sentence and the description
        specific; the icon is decorative (<code>aria-hidden</code>) and color never replaces the
        words. The alert fills its container and wraps on narrow panels — never truncate it into a
        tooltip.
      </p>

      <h2 id="alert-vs-banner">Alert vs Banner</h2>
      <p>
        They share tone semantics on purpose; they differ in scope, and in who owns dismissal.
        Pick by scope, never stack both for the same message.
      </p>
      <div className="not-typeset my-4 overflow-hidden rounded-xl border border-border">
        <table className="w-full text-[12px] leading-5">
          <thead>
            <tr className="border-b border-border text-left text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
              <th className="px-4 py-2.5 font-medium">&nbsp;</th>
              <th className="px-4 py-2.5 font-medium"><a href="/docs/components/alert">Alert</a></th>
              <th className="px-4 py-2.5 font-medium"><a href="/docs/components/banner">Banner</a></th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Scope", "One region: a card, form or panel", "The page"],
              ["Placement", "Inline in the content", "Inline at the top, or fixed above the nav"],
              ["Dismissal", "You wire AlertClose and remove it", "Banner owns it and collapses its height"],
              ["Live region", "alert / status from the variant", "alert for warning and error, status otherwise"],
              ["Vocabulary", "5 variants incl. accent, loading", "5 statuses, 2 contrasts, actions"],
              ["Use for", "A condition inside a task", "Announcements and page advisories"],
            ].map(([label, alert, banner]) => (
              <tr key={label} className="border-b border-border last:border-b-0">
                <td className="px-4 py-2 font-medium text-foreground">{label}</td>
                <td className="px-4 py-2 text-muted-foreground">{alert}</td>
                <td className="px-4 py-2 text-muted-foreground">{banner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        The overlap is deliberate: both speak the same status language. The split is that{" "}
        <strong>Banner is the page&apos;s voice</strong> (it may sit above the nav and dismiss
        itself) while <strong>Alert is a note inside a region</strong> (it stays and hands you the
        close). If you want the collapse handled for you, use Banner.
      </p>

      <h2>Related</h2>
      <p>
        Status tokens come from <a href="/docs/foundations/colors">Colors</a>; the state vocabulary
        is in <a href="/docs/foundations/states">States &amp; Feedback</a>.
      </p>
    </ComponentArticle>
  );
}
