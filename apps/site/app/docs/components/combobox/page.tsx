import type { Metadata } from "next";
import { ComponentArticle } from "@/components/component-article";
import { ComboboxDemo } from "./combobox-demo";
import { LocationDemo } from "./location-demo";

export const metadata: Metadata = {
  title: "Combobox",
};

export default function ComboboxPage() {
  return (
    <ComponentArticle slug="combobox" title="Combobox" lede="Type to filter, arrow to move, Enter to pick. The list opens in place; an empty query never becomes a dead end.">

      <div className="not-typeset my-5 max-w-xs">
        <ComboboxDemo />
      </div>

      <h2>Composition</h2>
      <p>
        Compose <code>Combobox</code> with <code>ComboboxInput</code>,{" "}
        <code>ComboboxContent</code>, <code>ComboboxList</code>, <code>ComboboxItem</code> and{" "}
        <code>ComboboxEmpty</code>. <code>ComboboxChips</code> renders selected values when{" "}
        <code>multiple</code> is set.
      </p>

      <h2>Props</h2>
      <ul>
        <li><code>items</code>; an array of strings or objects with a <code>value</code> and <code>label</code>.</li>
        <li><code>value</code> / <code>defaultValue</code> / <code>onValueChange</code>; a string, or string[] with <code>multiple</code>.</li>
        <li><code>filter</code>; replace the default case-insensitive label match.</li>
        <li><code>onCreate</code> / <code>createLabel</code>; offer a create row when no item matches the query.</li>
        <li><code>hideSelected</code>, <code>disabled</code>, <code>name</code>, <code>required</code>, <code>size</code>.</li>
      </ul>

      <h2>For Philippine locations</h2>
      <p>
        Region, province, city and barangay selection from the PSGC hierarchy. Values come from a
        verified PSA export (quarterly, no official API) and are never bundled by the registry.
      </p>
      <div className="not-typeset my-4 w-72">
        <LocationDemo />
      </div>

      <h2>Related</h2>
      <p>
        Shares field wiring with <a href="/docs/components/field">Text Field</a> and the same size
        ladder as the other controls. List rows use the <a href="/docs/foundations/colors">Colors</a> hover and
        selected fills.
      </p>
    </ComponentArticle>
  );
}
