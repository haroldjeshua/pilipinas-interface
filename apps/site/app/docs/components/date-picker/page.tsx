import type { Metadata } from "next";
import { ComponentArticle } from "@/components/component-article";
import { DatePickerDemo } from "./demo";

export const metadata: Metadata = { title: "Date Picker" };

export default function DatePickerPage() {
  return (
    <ComponentArticle slug="date-picker" title="Date Picker"
      lede="Chooses one calendar date. It names the date in the language of the form instead of guessing from the browser."
    >
      <div className="not-typeset my-5">
        <DatePickerDemo />
      </div>

      <h2>Composition</h2>
      <p>
        <code>DatePicker</code> is the native Fluid component built on Base UI Popover and the
        shared <code>Calendar</code> grid. DayPicker owns the date math and keyboard model; the
        calendar replaces its rendered parts so the grid uses our surfaces and one fluid hover
        across both months. The trigger follows the shared size ladder and focus ring.
      </p>

      <h2>Props</h2>
      <ul>
        <li><code>aria-label</code>: accessible name read before the date.</li>
        <li><code>value</code> / <code>onValueChange</code>: selected date and its change handler.</li>
        <li><code>mode="single" | "range"</code>: one date or a start and end.</li>
        <li><code>variant="outline" | "ghost"</code>: a field trigger or inline text.</li>
        <li><code>locale</code>: a BCP 47 tag such as <code>fil-PH</code> or <code>en-PH</code>.</li>
        <li><code>numberOfMonths</code>: one or two months under one hover scope.</li>
        <li><code>name</code>, <code>typeable</code>, <code>clearable</code>, <code>disabled</code>: form, typing, clear and availability options.</li>
      </ul>

      <h2>Behavior and states</h2>
      <p>
        Picking a date closes the popover and reports the value. A selected field gains a clear action.
        An unselected field shows the prompt; it never silently uses today. Two months can sit side by
        side under one hover, and dates can be typed as well as picked. Month and weekday names come
        from <code>Intl</code> with the locale tag, while DayPicker owns focus, arrow keys and month
        navigation.
      </p>

      <h2>Accessibility</h2>
      <p>
        The trigger is a named button and the grid uses the calendar roles from the library. Filipino
        month names are paired with Filipino navigation and day labels; do not mix the two. Do not add
        a second focus model on top of the calendar, and keep the visible label beside the control
        through <code>Field</code>.
      </p>

      <h2>Responsive</h2>
      <p>
        The popover anchors to the trigger and keeps its own width. On narrow panels it may extend past
        the control but should stay inside the viewport; do not shrink the day buttons below their
        hit area.
      </p>

      <h2>Related</h2>
      <p>
        <a href="/docs/components/field">Text Field</a> owns label and error wiring,{" "}
        <a href="/docs/components/popover">Popover</a> supplies the surface, and{" "}
        <a href="/docs/foundations/states">States &amp; Feedback</a> defines how an unset value reads.
      </p>
    </ComponentArticle>
  );
}
