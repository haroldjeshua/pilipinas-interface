import type { Metadata } from "next";
import { ComponentArticle, ComponentSpecimen } from "@/components/component-article";
import {
  SliderDemo,
  SliderLayoutsDemo,
  SliderRangeDemo,
  SliderStatesDemo,
  SliderStepsDemo,
  SliderTracksDemo,
  SliderValuesDemo,
} from "./demo";

export const metadata: Metadata = { title: "Slider" };

export default function SliderPage() {
  return (
    <ComponentArticle
      slug="slider"
      title="Slider"
      lede="A bounded numeric choice with a thumb that springs to its step. Use it when a number has a known range and a keyboard or touch user needs to land on it precisely."
    >
      <SliderDemo />

      <h2 id="tracks">Tracks</h2>
      <ComponentSpecimen
        code={`<Slider size="compact" label="Peso amount" value={income} onChange={setIncome} min={0} max={500000} step={5000} />
<Slider size="compact" track="bar" label="Peso amount" value={fine} onChange={setFine} min={0} max={500000} step={5000} />`}
      >
        <SliderTracksDemo />
      </ComponentSpecimen>
      <p>
        <code>pill</code> is the default compact track: a thin bordered pill with a round knob and
        a translucent fill. <code>bar</code> is the thick fused track from settings-style
        controls: a solid fill, a pill thumb with a grip line, and step ticks in place of dots.
        Setting <code>track</code> routes to the compact design, like the other compact-only
        props. Its corners follow the shape system rather than a full pill: the track takes the
        container radius and the thumb the nested radius, so the ends stay parallel in every
        shape. See <a href="/docs/foundations/radius">Radius</a>.
      </p>

      <h2 id="steps">Step stops</h2>
      <ComponentSpecimen
        code={`<Slider track="bar" label="Count" steps={[0, 1, 2, 4, 6]} showSteps value={count} onChange={setCount} />
<Slider label="Count" steps={[0, 1, 2, 4, 6]} showSteps value={count} onChange={setCount} />`}
      >
        <SliderStepsDemo />
      </ComponentSpecimen>
      <p>
        <code>steps</code> is a discrete list of allowed values; the thumb snaps only to it,
        arrow keys walk the list, and <code>step</code> is ignored. With <code>showSteps</code>,
        the bar track draws a tick at every stop and the pill track draws a dot, so stepped
        choices read at a glance. A plain <code>step</code> grid shows the same marks at every
        increment.
      </p>

      <h2 id="range">Range</h2>
      <ComponentSpecimen
        code={`<Slider track="bar" label="Years" value={[20, 70]} onChange={setAgeRange} />
<Slider size="compact" label="Peso amount" value={[50000, 250000]} onChange={setIncomeBand} step={5000} />`}
      >
        <SliderRangeDemo />
      </ComponentSpecimen>
      <p>
        Pass a two-number array as <code>value</code> and the slider renders two thumbs;{" "}
        <code>onChange</code> receives the same shape. Each thumb stops half a thumb short of its
        neighbour, so the two never swap sides, and the thumbs are named{" "}
        <code>&lt;label&gt; minimum</code> and <code>&lt;label&gt; maximum</code> for assistive
        technology.
      </p>

      <h2 id="layouts">Layouts</h2>
      <ComponentSpecimen
        code={`<Slider variant="pips" label="Household size" value={household} onChange={setHousehold} min={1} max={10} />
<Slider variant="scrubber" label="Volume" value={volume} onChange={setVolume} formatValue={(v) => \`\${v}%\`} />`}
      >
        <SliderLayoutsDemo />
      </ComponentSpecimen>
      <p>
        At the default size step, <code>variant="pips"</code> draws a dot per step inside a
        bordered row with the label and value at its ends, and <code>variant="scrubber"</code>{" "}
        fills continuously under the cursor. Any compact-only feature (range, a steps list, value
        display, the bar track) routes to the compact design regardless of the surrounding size,
        so no capability is ever lost.
      </p>

      <h2 id="value-display">Value display</h2>
      <ComponentSpecimen
        code={`<Slider valuePosition="top" label="Peso amount" value={income} onChange={setIncome} />
<Slider valuePosition="right" label="People" value={household} onChange={setHousehold} />
<Slider valuePosition="tooltip" label="Volume" value={volume} onChange={setVolume} />`}
      >
        <SliderValuesDemo />
      </ComponentSpecimen>
      <p>
        The value label sits left, right, top, bottom, or in a bubble that follows each thumb
        while hovered or pressed (<code>tooltip</code>). <code>formatValue</code> formats every
        label and tooltip. On the compact design the label is click-to-edit: click a number,
        type, and commit with Enter or blur; Escape cancels.
      </p>

      <h2 id="states">States</h2>
      <ComponentSpecimen
        code={`<Slider track="bar" label="Volume" value={40} onChange={noop} disabled />
<Slider variant="pips" label="Household size" value={3} onChange={noop} min={1} max={10} disabled />`}
      >
        <SliderStatesDemo />
      </ComponentSpecimen>
      <p>
        A press springs the thumb to the nearest step, a drag follows the pointer step by step,
        and release settles on the emitted value. Hover shows a preview of the value a click
        would land on. <code>disabled</code> dims the control and blocks all interaction. Motion
        follows the shared spring tiers and drops movement under reduced motion. See{" "}
        <a href="/docs/foundations/states">States &amp; Feedback</a>.
      </p>

      <h2 id="props">Props</h2>
      <ul>
        <li><code>label</code>: accessible name for the thumb, also shown as the value prefix.</li>
        <li><code>value</code>: <code>number</code> or <code>[number, number]</code>; <code>onChange</code> receives the same shape.</li>
        <li><code>min</code>, <code>max</code>, <code>step</code>: bounds and increment. Defaults are 0, 100 and 1.</li>
        <li><code>steps</code>: a discrete list of allowed values. Arrow keys walk the list and <code>step</code> is ignored.</li>
        <li><code>showSteps</code>, <code>showValue</code>, <code>formatValue</code>: step marks and value display options.</li>
        <li><code>valuePosition="left" | "right" | "top" | "bottom" | "tooltip"</code>: where the value label sits. Default <code>left</code>.</li>
        <li><code>variant="pips" | "scrubber"</code>: the default-step layout. Default <code>pips</code>; ignored by the compact design.</li>
        <li><code>track="pill" | "bar"</code>: the compact track treatment. Default <code>pill</code>, a thin bordered pill with a round knob. <code>bar</code> is the thick fused track with a solid fill and a pill thumb; with <code>showSteps</code> it draws tick marks instead of dots. Setting it routes to the compact design.</li>
        <li><code>size="compact"</code>: the dense scrubber with a pill track; otherwise the slider follows the surrounding size context.</li>
        <li><code>disabled</code>: blocks all interaction.</li>
      </ul>

      <h2 id="accessibility">Accessibility</h2>
      <p>
        The hidden Base UI thumb is a real slider input with <code>aria-valuenow</code>, a name and
        arrow-key support. Pass a <code>label</code> that names the quantity, not the unit. With a
        discrete <code>steps</code> list, <code>formatValue</code> also supplies the spoken value.
      </p>

      <h2 id="responsive">Responsive</h2>
      <p>
        The track fills its container and the value label sits beside it. On narrow panels keep the
        label short; do not shrink the thumb or its hit area.
      </p>

      <h2>Related</h2>
      <p>
        <a href="/docs/foundations/motion">Motion &amp; Transitions</a> defines the spring tiers,{" "}
        <a href="/docs/foundations/layout">Layout &amp; Spacing</a> covers control sizing, and{" "}
        <a href="/docs/components/field">Text Field</a> is the other bounded control contract.
      </p>
    </ComponentArticle>
  );
}
