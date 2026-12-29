import type { Metadata } from "next";
import { ComponentArticle, ComponentSpecimen } from "@/components/component-article";
import { ApiReference, type ApiPart } from "@/components/api-reference";
import {
  SwitchBarDemo,
  SwitchBasicDemo,
  SwitchDemo,
  SwitchDescriptionDemo,
  SwitchLabelsDemo,
  SwitchOneLabelDemo,
  SwitchSettingsRowDemo,
  SwitchStatesDemo,
} from "./demo";

export const metadata: Metadata = {
  title: "Switch",
};

const SWITCH_API: ApiPart[] = [
  {
    name: "Switch",
    description:
      "An immediate binary setting. The parent owns `checked`; the thumb springs and can be dragged past its midpoint to commit or abandon.",
    props: [
      {
        prop: "checked",
        type: "boolean",
        description: "Controlled state, required. The switch never flips itself.",
      },
      {
        prop: "onToggle",
        type: "() => void",
        description: "Called by click, Space, Enter, or a drag released past the midpoint.",
      },
      {
        prop: "label",
        type: "string",
        description:
          "The setting's name, rendered beside the track and announced with the switch. Omit only for the bare form, which names itself with aria-label.",
      },
      {
        prop: "description",
        type: "string",
        description:
          "Explanatory text under the label, linked with aria-describedby. Never replaces the label as the accessible name.",
      },
      {
        prop: "leadingLabel · trailingLabel",
        type: "string",
        description:
          "State words flanking the track (No/Yes, Off/On). Visual emphasis follows `checked` (foreground + semibold on the active side); aria-hidden, because aria-checked announces the state. Pair with label or aria-label for the setting's name.",
      },
      {
        prop: "disabled",
        type: "boolean",
        default: "false",
        description: "Dims the row and blocks every activation path.",
      },
      {
        prop: "readOnly",
        type: "boolean",
        default: "false",
        description:
          "Blocks activation at full contrast. A setting displayed, not changeable here.",
      },
      {
        prop: "name · value · required",
        type: "string · boolean",
        description:
          "Form attributes passed to the primitive's hidden input. `value` submits when on (default \"on\").",
      },
      {
        prop: "aria-label · aria-labelledby · aria-describedby",
        type: "string",
        description:
          "Forwarded to the switch itself, not the row. Required for the bare form (aria-label). Merged with the built-in description link when both are given.",
      },
      {
        prop: "track",
        type: '"pill" | "bar"',
        default: '"pill"',
        description:
          "Pill is the Fluid track with the elongating thumb. Bar is the thicker fused track (46×28, 40×24 compact) with a pill grip thumb that scales down while pressed instead of stretching, the same treatment as Slider's bar track. Interaction, drag commit, and springs are identical.",
      },
      {
        prop: "thumbTransition",
        type: "Transition",
        description: "Overrides the thumb's spring. Default is the moderate spring token.",
      },
      {
        prop: "size",
        type: '"default" | "compact"',
        description:
          "Pins the switch to one size-ladder step (34×20 track, 28×16 compact). Omit to follow the surrounding size context. Shape (pill vs sharp) follows the shape context.",
      },
    ],
  },
];

export default function SwitchPage() {
  return (
    <ComponentArticle
      slug="switch"
      title="Switch"
      previewLabel="Immediate preferences"
      lede="A binary setting that applies the moment it changes. Drag the thumb past its midpoint to commit, release early to abandon."
    >
      <SwitchDemo />

      <h2 id="when-to-use">When to use it</h2>
      <p>
        Use Switch for one on/off setting whose effect is immediate: notifications, dark mode,
        a feature flag, an account preference. Do not use it for form ticks that matter only on
        submit, use <a href="/docs/components/checkbox">Checkbox</a>. Do not use it for
        mutually exclusive options, use{" "}
        <a href="/docs/components/radio-group">Radio Group</a>. The label names the setting, not
        the action: &ldquo;Email notifications&rdquo;, not &ldquo;Turn on email&rdquo;.
      </p>

      <h2 id="anatomy">Anatomy</h2>
      <ul>
        <li>
          <strong>Track and thumb.</strong> A pill track (34×20, 28×16 compact) in the accent
          token when on, the accent role when off; a white thumb that stretches into a pill on
          hover and further on press. Sharp shape squares both.
        </li>
        <li>
          <strong>Label.</strong> The setting&apos;s name. It brightens with the state (muted →
          foreground) and is linked to the switch with <code>aria-labelledby</code>.
        </li>
        <li>
          <strong>Description.</strong> Consequences in secondary text, linked with{" "}
          <code>aria-describedby</code>. Wraps in the remaining row width; on narrow screens the
          text block takes the space and the switch keeps its size.
        </li>
        <li>
          <strong>State words.</strong> Optional leading/trailing labels flanking the track.
          The active side takes foreground weight; they are decorative to assistive tech, where{" "}
          <code>aria-checked</code> already speaks.
        </li>
      </ul>

      <h2 id="basic">Basic</h2>
      <ComponentSpecimen
        title="Basic"
        code={`<Switch aria-label="Dark mode" checked={dark} onToggle={() => setDark(!dark)} />`}
      >
        <SwitchBasicDemo />
      </ComponentSpecimen>
      <p>
        The track alone, for compact controls and custom compositions. No visible words means{" "}
        <code>aria-label</code> is required. An unnamed switch is a silent switch. The padded
        row stays the hit area; the track itself never shrinks.
      </p>

      <h2 id="one-label">With one label</h2>
      <ComponentSpecimen
        title="With one label"
        code={`<Switch
  checked={enabled}
  onToggle={() => setEnabled(!enabled)}
  label={enabled ? "On" : "Off"}
/>`}
      >
        <SwitchOneLabelDemo />
      </ComponentSpecimen>
      <p>
        One contextual word beside the track. The word pair is yours (On/Off, Enabled/Disabled,
        Active/Inactive), passed as <code>label</code> so it follows the state. When no{" "}
        <code>label</code> is passed, <code>trailingLabel</code> renders the same single word as
        visual state next to an <code>aria-label</code>-named bare switch.
      </p>

      <h2 id="labels">With labels</h2>
      <ComponentSpecimen
        title="With labels"
        code={`<Switch
  aria-label="SMS updates"
  leadingLabel="No"
  trailingLabel="Yes"
  checked={sms}
  onToggle={() => setSms(!sms)}
/>`}
      >
        <SwitchLabelsDemo />
      </ComponentSpecimen>
      <p>
        Both state words stay visible. The active side takes foreground + semibold (
        <em>Yes</em> above), the inactive side recedes. Weight and tone together, never color
        alone, and the thumb position says the same thing a third way. The setting&apos;s name
        comes from <code>aria-label</code> (or <code>label</code>); the words themselves are
        hidden from assistive tech because <code>aria-checked</code> announces the state.
      </p>

      <h2 id="description">With description</h2>
      <ComponentSpecimen
        title="With description"
        code={`<Switch
  label="Email notifications"
  description="Receive updates about important activity and announcements."
  checked={email}
  onToggle={() => setEmail(!email)}
/>`}
      >
        <SwitchDescriptionDemo />
      </ComponentSpecimen>
      <p>
        The setting named, its consequence explained before the reader commits. The whole row
        toggles; the description is announced when the switch receives focus. On narrow screens
        the text wraps beside a fixed-size track. It never collides with or shrinks the control.
      </p>

      <h2 id="settings-row">Settings row</h2>
      <ComponentSpecimen
        title="Settings row"
        code={`<div className="flex items-center justify-between gap-4">
  <div>
    <p>Two-factor authentication</p>
    <p>Require an additional verification step when signing in.</p>
  </div>
  <Switch aria-label="Two-factor authentication" aria-describedby="desc" checked={…} onToggle={…} />
</div>`}
      >
        <SwitchSettingsRowDemo />
      </ComponentSpecimen>
      <p>
        The settings-page shape (words left, switch right) is consumer composition around the
        bare form, not a Switch variant. Keep the name in <code>aria-label</code> and point{" "}
        <code>aria-describedby</code> at the description paragraph so both are announced. When
        the switch must sit beside its own label instead, the description variant above is the
        same row without the wrapper.
      </p>

      <h2 id="bar-track">Bar track</h2>
      <ComponentSpecimen
        title="Bar track"
        code={`<Switch track="bar" label="Dark mode" checked={dark} onToggle={() => setDark(!dark)} />
<Switch track="bar" size="compact" label="Compact bar" checked={compact} onToggle={…} />`}
      >
        <SwitchBarDemo />
      </ComponentSpecimen>
      <p>
        The same fused-bar treatment as <a href="/docs/components/slider">Slider</a>&apos;s bar
        track: a thicker track (28px, 24px compact), a pill grip thumb inset 3px with concentric
        corners, radii from the shape&apos;s container role. The microinteraction differs on
        purpose. Hold the thumb and the grip scales down to 0.85 instead of elongating into a
        pill. Press, drag commit, springs, focus, and reduced motion behave exactly as the pill
        form; only the pressed shape changes. Reach for bar when switches sit in dense settings
        rows beside sliders, so the family reads as one system.
      </p>

      <h2 id="states">States</h2>
      <ComponentSpecimen
        title="States"
        code={`<Switch label="On" checked={on} onToggle={…} />
<Switch label="Disabled, off" checked={false} onToggle={…} disabled />
<Switch label="Read-only, on" checked onToggle={…} readOnly />`}
      >
        <SwitchStatesDemo />
      </ComponentSpecimen>
      <ul>
        <li>
          <strong>Hover / press.</strong> The thumb stretches into a pill on hover, further on
          press; the track darkens slightly. Mouse only, because a finger has no hover.
        </li>
        <li>
          <strong>Focus.</strong> A 1px ring in the focus token with a background-filled offset,
          on focus-visible only. Tab order follows visual order; Space and Enter both activate.
        </li>
        <li>
          <strong>Drag.</strong> The thumb follows the pointer 1:1 past a 2px dead zone;
          releasing past the midpoint commits, short of it springs back. A drag never also fires
          the click underneath it.
        </li>
        <li>
          <strong>Disabled vs read-only.</strong> Disabled dims to 50% and leaves interaction.
          Read-only keeps full contrast and blocks activation. Use it when the value must be
          shown but may not change here, and say why nearby.
        </li>
        <li>
          <strong>Reduced motion.</strong> The root motion preference stills the thumb travel
          and shape changes; state remains legible by track color, thumb position, and label tone.
        </li>
      </ul>

      <h2 id="accessibility">Accessibility</h2>
      <ul>
        <li>Role <code>switch</code> with <code>aria-checked</code> from the Base UI primitive. No duplicated ARIA.</li>
        <li>Every switch has a name: <code>label</code>, <code>aria-label</code>, or <code>aria-labelledby</code>. The description supplements, never replaces, that name.</li>
        <li>Space activates on keyup and Enter on keydown, matching native button behavior; the row click, drag, and keyboard all funnel through <code>onToggle</code> exactly once.</li>
        <li>Clicking the label or description activates the switch. One row target, no nested interactive elements fighting over the click.</li>
        <li>Track, thumb, and focus ring follow the semantic tokens in light and dark mode; active-state meaning is never carried by color alone (position, weight, and text reinforce it).</li>
      </ul>

      <ApiReference parts={SWITCH_API} />
    </ComponentArticle>
  );
}
