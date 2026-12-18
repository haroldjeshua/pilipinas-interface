import type { Metadata } from "next";
import { ComponentArticle } from "@/components/component-article";
import { SliderDemo } from "./demo";

export const metadata: Metadata = { title: "Slider" };

export default function SliderPage() {
  return (
    <ComponentArticle slug="slider" title="Slider"
      lede="A bounded numeric choice with a thumb that springs to its step. Use it when a number has a known range and a keyboard or touch user needs to land on it precisely."
    >
      <div className="not-typeset my-5">
        <SliderDemo />
      </div>

      <h2>Composition</h2>
      <p>
        <code>Slider</code> takes a value and reports changes through <code>onChange</code>. A single
        number renders one thumb; a two-number array renders a range. The visible track is driven by
        motion values, while a Base UI primitive underneath supplies focus and arrow keys.
      </p>

      <h2>Props</h2>
      <ul>
        <li><code>label</code>: accessible name for the thumb, also shown as the value prefix.</li>
        <li><code>value</code>: <code>number</code> or <code>[number, number]</code>; <code>onChange</code> receives the same shape.</li>
        <li><code>min</code>, <code>max</code>, <code>step</code>: bounds and increment. Defaults are 0, 100 and 1.</li>
        <li><code>steps</code>: a discrete list of allowed values. Arrow keys walk the list and <code>step</code> is ignored.</li>
        <li><code>showSteps</code>, <code>showValue</code>, <code>formatValue</code>: step dots and value display options.</li>
        <li><code>valuePosition="left" | "right" | "top" | "bottom" | "tooltip"</code>: where the value label sits. Default <code>left</code>.</li>
        <li><code>variant="pips" | "scrubber"</code>: the default-step layout. Default <code>pips</code>; ignored by the compact design.</li>
        <li><code>track="pill" | "bar"</code>: the compact track treatment. Default <code>pill</code>, a thin bordered pill with a round knob. <code>bar</code> is the thick fused track with a solid fill and a pill thumb; with <code>showSteps</code> it draws tick marks instead of dots. Setting it routes to the compact design.</li>
        <li><code>size="compact"</code>: the dense scrubber with a pill track; otherwise the slider follows the surrounding size context.</li>
        <li><code>disabled</code>: blocks all interaction.</li>
      </ul>

      <h2>Behavior and states</h2>
      <p>
        A press springs the thumb to the nearest step, a drag follows the pointer, and release settles
        on the emitted value. Hover shows a preview after a short delay. The thumb stops half a thumb
        short of its neighbour in range mode so the two never swap sides. On the bar track, step
        ticks sit on the track itself, so stepped choices read at a glance without hunting for
        dots. Motion follows the shared spring tiers and drops movement under reduced motion.
      </p>

      <h2>Accessibility</h2>
      <p>
        The hidden Base UI thumb is a real slider input with <code>aria-valuenow</code>, a name and
        arrow-key support. Pass a <code>label</code> that names the quantity, not the unit. With a
        discrete <code>steps</code> list, <code>formatValue</code> also supplies the spoken value.
      </p>

      <h2>Responsive</h2>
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
