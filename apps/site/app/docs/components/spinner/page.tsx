import type { Metadata } from "next";
import Link from "next/link";
import { ComponentArticle, ComponentSpecimen } from "@/components/component-article";
import { SpinnerDemo, SpinnerLabelDemo, SpinnerContextDemo, FluidSpinnerDemo } from "./demo";

export const metadata: Metadata = { title: "Spinner" };

export default function SpinnerPage() {
  return (
    <ComponentArticle
      slug="spinner"
      title="Spinner"
      previewLabel="Sizes"
      lede="A restrained circular indicator for work with no known completion. The PH-INT default loading indicator."
    >
      <SpinnerDemo />

      <h2 id="label">Visible label</h2>
      <ComponentSpecimen
        code={`<Spinner label="Checking your application" />`}
      >
        <SpinnerLabelDemo />
      </ComponentSpecimen>
      <p>
        When the spinner stands alone, give it a visible label or an{" "}
        <code>aria-label</code>. Do not rely on the animation by itself to explain the
        operation.
      </p>

      <h2 id="inline">Inline context</h2>
      <ComponentSpecimen
        code={`<div aria-live="polite">
  <Spinner size="sm" decorative />
  <span>Checking your reference number</span>
</div>`}
      >
        <SpinnerContextDemo />
      </ComponentSpecimen>
      <p>
        Inside a region that already names the work, mark the spinner <code>decorative</code>{" "}
        and announce the status text once.
      </p>

      <h2 id="fluid">Fluid alternative</h2>
      <ComponentSpecimen
        code={`import { FluidSpinner } from "@/components/ui/fluid-spinner";

<FluidSpinner aria-label="Loading" />`}
      >
        <FluidSpinnerDemo />
      </ComponentSpecimen>
      <p>
        The Fluid Functionalism two-arc spinner is retained as an alternative. It uses the
        same accessible contract and the same <code>currentColor</code> inheritance. Spinner
        is the default for new PH-INT work.
      </p>

      <h2 id="motion">Motion</h2>
      <p>
        The arc rotates at a restrained pace. Under <code>prefers-reduced-motion</code> the
        indicator stays static but visible. The Fluid alternative slows its cycle instead of
        stopping, because its shape change carries the meaning.
      </p>

      <h2 id="choose">Choosing an indicator</h2>
      <ul>
        <li><strong>Spinner</strong>: duration unknown, result not ready yet.</li>
        <li><strong><Link href="/docs/components/progress">Progress</Link></strong>: completion is measurable. Never fake a percentage.</li>
        <li><strong><Link href="/docs/components/skeleton">Skeleton</Link></strong>: the content layout is known and can hold the shape.</li>
      </ul>
      <p>
        See <Link href="/patterns/loading">Loading pattern</Link> for the full decision
        guide and compositions.
      </p>
    </ComponentArticle>
  );
}
