import type { Metadata } from "next";
import { ComponentArticle, ComponentSpecimen } from "@/components/component-article";
import { SegmentedControlDemo, SegmentedControlIconDemo } from "./demo";

export const metadata: Metadata = { title: "Segmented Control" };

export default function SegmentedControlPage() {
  return (
    <ComponentArticle
      slug="segmented-control"
      title="Segmented Control"
      previewLabel="Text options"
      lede="A small set of mutually exclusive choices as one strip. The selected fill travels instead of jumping, and arrow keys move the selection."
    >
      <SegmentedControlDemo />

      <h2 id="icon-only">Icon only</h2>
      <ComponentSpecimen
        code={`<SegmentedControl
  label="Section"
  options={[
    { value: "home", label: "Home", icon: <HomeIcon /> },
    { value: "records", label: "Records", icon: <FileIcon /> },
    { value: "alerts", label: "Alerts", icon: <BellIcon /> },
  ]}
  value={section}
  onChange={setSection}
/>`}
      >
        <SegmentedControlIconDemo />
      </ComponentSpecimen>
      <p>
        An icon option still names itself: the label becomes the control&apos;s accessible name
        and its tooltip, so an icon-only strip stays understandable without sighted hovering.
      </p>

      <h2 id="behavior">Behavior</h2>
      <p>
        The strip is a radiogroup. Clicking selects. Left and right arrow keys move the selection
        and the focus together, wrapping at both ends, which is the pattern radio groups promise.
        Only the selected segment is a tab stop, so the whole control costs one Tab press
        however many options it holds. Hover glides a highlight between segments on the shared
        fluid-hover machinery; the pressed fill springs between segments on the shared tiers.
      </p>
      <p>
        Keep the set small and its labels short. Two options are a toggle pair wearing a strip;
        more than five usually wants Tabs or a Select instead. The strip never wraps its options
        onto a second row: shorten the labels or pick another control.
      </p>

      <h2>Related</h2>
      <p>
        <a href="/docs/components/tabs">Tabs</a> switches whole views where each option owns a
        panel. <a href="/docs/components/radio-group">Radio Group</a> presents the same choice as
        a form list. Segmented Control is for view preferences and density-style switches that
        sit beside the content they affect.
      </p>
    </ComponentArticle>
  );
}
