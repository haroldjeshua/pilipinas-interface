import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { SelectDemo } from "./demo";

export const metadata: Metadata = { title: "Select" };

export default function SelectPage() {
  return (
    <DocsArticle
      kicker="Components"
      title="Select"
      lede="A closed set of choices with one visible value. The trigger stays compact; the list opens in place with typeahead and keyboard navigation."
    >
      <div className="not-typeset my-5">
        <SelectDemo />
      </div>

      <h2>Install</h2>
      <div className="not-typeset my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/select" />
      </div>

      <h2>Composition</h2>
      <p>
        <code>Select</code> owns the value and popup. <code>SelectTrigger</code> is the button,
        <code> SelectContent</code> holds the list, and <code>SelectItem</code> is each option.
        <code> SelectGroup</code>, <code>SelectLabel</code> and <code>SelectSeparator</code> organize
        longer lists.
      </p>

      <h2>Props</h2>
      <ul>
        <li><code>Select</code>: <code>value</code>, <code>defaultValue</code>, <code>onValueChange</code>, <code>disabled</code>, <code>name</code>, <code>required</code>, <code>size</code>.</li>
        <li><code>SelectTrigger</code>: <code>placeholder</code>, <code>icon</code>, <code>error</code>, <code>size</code>.</li>
        <li><code>SelectItem</code>: <code>index</code> (its position in the list), <code>value</code>, <code>disabled</code>, <code>icon</code>.</li>
      </ul>

      <h2>Behavior and states</h2>
      <p>
        The selected row holds the popup briefly so the checkmark can draw before it closes. Escape
        and outside presses still close immediately. The list flips on collision, supports typeahead
        and keeps a hidden form input so the value submits with a form. Disabled items stay visible
        but cannot be chosen.
      </p>

      <h2>Accessibility</h2>
      <p>
        Base UI owns the combobox roles, list navigation and typeahead. Give the control a real
        label with <code>FieldLabel</code>; a <code>placeholder</code> is not a label. Pass validation
        text to <code>FieldError</code> and link it through <code>Field</code>. The trigger is a
        native button, so Enter and Space open it and focus returns after a pick.
      </p>

      <h2>Use and avoid</h2>
      <ul>
        <li>Use for a closed set where the current value should stay visible and search is unnecessary.</li>
        <li>Use <a href="/docs/components/combobox">Combobox</a> when the set is large enough to filter.</li>
        <li>Avoid a Select for three or fewer mutually exclusive options with short labels; use Radio Group.</li>
      </ul>

      <h2>Responsive</h2>
      <p>
        The popup tracks the trigger and flips when space is tight. Set <code>size</code> on the root
        so the trigger and list share the 36px or 28px step; omit it to follow the surrounding size
        context.
      </p>

      <h2>Related</h2>
      <p>
        <a href="/docs/components/field">Text Field</a> provides the label and error wiring,{" "}
        <a href="/docs/components/radio-group">Radio Group</a> keeps all options visible, and{" "}
        <a href="/docs/components/combobox">Combobox</a> adds search.
      </p>
    </DocsArticle>
  );
}
