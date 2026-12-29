"use client";

import { useState } from "react";
import { Switch } from "@/components/ui/switch";

/** Opening canvas: immediate preferences. Both take effect the moment they
 *  change. That immediacy is what separates Switch from Checkbox. */
export function SwitchDemo() {
  const [newsletter, setNewsletter] = useState(true);
  const [accessibility, setAccessibility] = useState(false);
  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-1">
      <Switch
        checked={newsletter}
        onToggle={() => setNewsletter(!newsletter)}
        label="Receive the barangay newsletter"
      />
      <Switch
        checked={accessibility}
        onToggle={() => setAccessibility(!accessibility)}
        label="Require accessibility-statement acknowledgement on submission"
      />
    </div>
  );
}

/** Basic: the track alone. No visible words, so aria-label carries the
 *  name. The row padding stays the hit area. */
export function SwitchBasicDemo() {
  const [dark, setDark] = useState(false);
  return (
    <div className="flex flex-col items-center gap-2">
      <Switch aria-label="Dark mode" checked={dark} onToggle={() => setDark(!dark)} />
      <span className="text-micro text-muted-foreground">
        State: {dark ? "dark on" : "dark off"}
      </span>
    </div>
  );
}

/** With one label: a single word beside the track that follows the state.
 *  The words are the consumer's (On/Off, Yes/No, Enabled/Disabled), passed
 *  as the label, so they change with `checked` here. */
export function SwitchOneLabelDemo() {
  const [enabled, setEnabled] = useState(true);
  return (
    <Switch
      checked={enabled}
      onToggle={() => setEnabled(!enabled)}
      label={enabled ? "On" : "Off"}
    />
  );
}

/** With labels: state words on both sides of the track. The active side
 *  takes foreground + semibold weight; the inactive side recedes. The
 *  setting itself is named by aria-label. The words are visual state, and
 *  aria-checked announces them. */
export function SwitchLabelsDemo() {
  const [sms, setSms] = useState(false);
  return (
    <Switch
      aria-label="SMS updates"
      leadingLabel="No"
      trailingLabel="Yes"
      checked={sms}
      onToggle={() => setSms(!sms)}
    />
  );
}

/** With description: the setting named, its consequence explained. The
 *  description wraps in the remaining width and is linked to the switch
 *  with aria-describedby; the whole row toggles. */
export function SwitchDescriptionDemo() {
  const [email, setEmail] = useState(true);
  return (
    <div className="w-full max-w-md">
      <Switch
        label="Email notifications"
        description="Receive updates about important activity and announcements."
        checked={email}
        onToggle={() => setEmail(!email)}
      />
    </div>
  );
}

/** Settings row: consumer composition, not a Switch variant. Words on the
 *  left in a plain flex block, the bare switch pinned right. The switch
 *  keeps its name via aria-label and its description via aria-describedby
 *  pointing at the text block. */
export function SwitchSettingsRowDemo() {
  const [twoFactor, setTwoFactor] = useState(false);
  return (
    <div className="flex w-full max-w-md items-center justify-between gap-4">
      <div className="min-w-0">
        <p id="two-factor-label" className="m-0 text-sm leading-5 text-foreground">
          Two-factor authentication
        </p>
        <p id="two-factor-desc" className="m-0 mt-0.5 text-xs leading-4 text-muted-foreground">
          Require an additional verification step when signing in.
        </p>
      </div>
      <Switch
        aria-label="Two-factor authentication"
        aria-describedby="two-factor-desc"
        checked={twoFactor}
        onToggle={() => setTwoFactor(!twoFactor)}
      />
    </div>
  );
}

/** Bar track: Slider's thick fused treatment on a Switch. The grip thumb
 *  scales down while held instead of elongating (press and hold to feel
 *  it). Same drag commit, same springs underneath. */
export function SwitchBarDemo() {
  const [dark, setDark] = useState(false);
  const [compact, setCompact] = useState(true);
  return (
    <div className="flex flex-col gap-1">
      <Switch
        track="bar"
        label="Dark mode"
        description="Hold the thumb: the grip scales down instead of stretching."
        checked={dark}
        onToggle={() => setDark(!dark)}
      />
      <Switch
        track="bar"
        size="compact"
        label="Compact bar"
        checked={compact}
        onToggle={() => setCompact(!compact)}
      />
    </div>
  );
}

/** States: on, off, disabled in both positions, and read-only. Read-only
 *  keeps full contrast. It is a setting shown, not changed. */
export function SwitchStatesDemo() {
  const [on, setOn] = useState(true);
  return (
    <div className="flex flex-col gap-1">
      <Switch label="On" checked={on} onToggle={() => setOn(!on)} />
      <Switch label="Off" checked={false} onToggle={() => {}} />
      <Switch label="Disabled, off" checked={false} onToggle={() => {}} disabled />
      <Switch label="Disabled, on" checked onToggle={() => {}} disabled />
      <Switch label="Read-only, on" checked onToggle={() => {}} readOnly />
    </div>
  );
}
