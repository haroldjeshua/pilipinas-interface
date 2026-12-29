import type { Metadata } from "next";
import Link from "next/link";
import { ComponentArticle, ComponentSpecimen } from "@/components/component-article";
import { InputOtpDemo } from "./demo";

export const metadata: Metadata = { title: "Input OTP" };

export default function InputOtpPage() {
  return (
    <ComponentArticle
      slug="input-otp"
      title="Input OTP"
      previewLabel="Code entry"
      lede="One-time code entry as discrete boxes over one controlled string. Typing advances, paste distributes, and the first box supports one-time-code autofill."
    >
      <InputOtpDemo />

      <h2 id="when-to-use">When to use</h2>
      <p>
        Use Input OTP for short verification codes sent by SMS, email, or an authenticator flow.
        For plain numeric or text values that are not a one-time code, use{" "}
        <Link href="/docs/components/field">Text Field</Link>.
      </p>

      <h2 id="composition">Composition</h2>
      <p>
        <code>InputOTP</code> is a controlled group of boxes. Pass <code>value</code> and <code>onChange</code>.
        Wrap it in <code>Field</code> when it needs a visible label, description, or error message.
      </p>

      <h2 id="behavior">Behavior</h2>
      <p>
        Each box holds one character. Typing fills the box and moves focus to the next. Backspace clears the
        current box, or moves back and clears the previous box when empty. Left and right arrows move between boxes.
        Pasting distributes the code from the focused box. Numeric mode is the default; set <code>numeric</code> to{" "}
        <code>false</code> for alphanumeric codes.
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
        <li>The group carries a label (<code>label</code>, default &quot;One-time code&quot;). Each box is named by its position.</li>
        <li>The first box sets <code>autoComplete=&quot;one-time-code&quot;</code> so SMS autofill and password managers can fill the code.</li>
        <li><code>invalid</code> sets <code>aria-invalid</code> on each box. Pair it with visible error text.</li>
        <li>Focus uses the shared focus ring and border treatment.</li>
      </ul>

      <h2 id="related">Related</h2>
      <p>
        <Link href="/docs/components/field">Text Field</Link> covers labels, descriptions, and validation.{" "}
        <Link href="/docs/components/input-group">Input Group</Link> handles prefixes, suffixes, and attached actions.{" "}
        <Link href="/docs/components/textarea">Textarea</Link> is for multiline text.
      </p>
    </ComponentArticle>
  );
}
