import type { Metadata } from "next";
import { ComponentArticle, ComponentSpecimen } from "@/components/component-article";
import { InputOtpDemo } from "./demo";

export const metadata: Metadata = { title: "Input OTP" };

export default function InputOtpPage() {
  return (
    <ComponentArticle
      slug="input-otp"
      title="Input OTP"
      previewLabel="Interactive"
      lede="One-time code entry as discrete boxes over one controlled string. Typing advances, paste distributes, and the first box carries the one-time-code autocomplete."
    >
      <InputOtpDemo />

      <h2 id="behavior">Behavior</h2>
      <p>
        Each box holds one character. Typing fills the box and moves focus to the next; Backspace
        clears the current box, and on an empty box it retreats and clears the previous one. Left
        and right arrows move between boxes. Pasting a full code distributes it from the box you
        pasted into. Numeric mode (the default) strips anything that is not a digit, which is
        what SMS codes are; set <code>numeric</code> off for alphanumeric codes. The middle of an
        even-length code takes a wider gap, the way printed codes group their digits.
      </p>
      <ComponentSpecimen
        code={`const [code, setCode] = useState("");

<InputOTP value={code} onChange={setCode} />
<InputOTP value={code} onChange={setCode} invalid />
<InputOTP value={code} onChange={setCode} disabled />`}
      >
        <InputOtpDemo />
      </ComponentSpecimen>

      <h2 id="accessibility">Accessibility</h2>
      <ul>
        <li>
          The group carries the label (&quot;One-time code&quot; by default); each box is named
          by its place (&quot;Digit 3 of 6&quot;).
        </li>
        <li>
          The first box declares <code>autocomplete=&quot;one-time-code&quot;</code>, so SMS
          autofill and password managers fill the whole code, not one box.
        </li>
        <li>
          <code>invalid</code> sets <code>aria-invalid</code> on every box. Pair it with error
          text beside the control; the tint alone never carries the message.
        </li>
        <li>
          Focus shows the shared ring plus the darkened hairline, following the Input treatment.
          Nothing moves or scales, so reduced motion changes nothing.
        </li>
      </ul>

      <h2>Related</h2>
      <p>
        Wrap the control in <a href="/docs/components/field">Field</a> when one visible label and
        one error line must announce together. Plain numeric entry without boxes belongs to{" "}
        <a href="/docs/components/input">Input</a>; bounded choice to{" "}
        <a href="/docs/components/slider">Slider</a>.
      </p>
    </ComponentArticle>
  );
}
