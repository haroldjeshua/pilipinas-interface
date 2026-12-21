"use client";

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { SystemTheme } from "@/components/systems/system-theme";
import { useIcons } from "@/lib/icon-context";
import { ShapeProvider } from "@/lib/shape-context";


const FAQ = [
  {
    value: "schedules",
    label: "When is my barangay on the caravan?",
    body: "Schedules are posted at your barangay hall and on the barangay page. Most provinces finish the round in two weekends.",
  },
  {
    value: "requirements",
    label: "Ano ang daladala ko?",
    body: "Any government-issued ID — UMID, PhilHealth, driver's license or passport — plus one copy of the project brief.",
  },
  {
    value: "forms",
    label: "Where do I get the form set?",
    body: "From the barangay Secretary, or print the PDFs linked under Services on this site.",
  },
] as const;

/** Opening canvas: single mode, one open, leading glyphs. */
export function AccordionDemo() {
  const icons = useIcons();
  const glyphs = [icons.calendar, icons.file, icons.folder];
  return (
    <div className="mx-auto w-full max-w-md">
      <Accordion type="single" defaultValue="schedules" className="w-full">
        {FAQ.map((item, i) => (
          <AccordionItem key={item.value} value={item.value}>
            <AccordionTrigger leadingIcon={glyphs[i]}>{item.label}</AccordionTrigger>
            <AccordionContent>{item.body}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

export function AccordionSingleModeDemo() {
  return (
    <div className="mx-auto w-80 max-w-full">
      <Accordion type="single" defaultValue="a" className="w-full">
        <AccordionItem value="a">
          <AccordionTrigger>Single — opening closes the rest</AccordionTrigger>
          <AccordionContent>Policy text most readers need once, start to finish.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="b">
          <AccordionTrigger>Second item</AccordionTrigger>
          <AccordionContent>Opening this closes the first.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

export function AccordionMultipleModeDemo() {
  return (
    <div className="mx-auto w-80 max-w-full">
      <Accordion type="multiple" defaultValue={["a", "b"]} className="w-full">
        <AccordionItem value="a">
          <AccordionTrigger>Multiple — items stay open</AccordionTrigger>
          <AccordionContent>Compare two requirements side by side without re-opening.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="b">
          <AccordionTrigger>Second item</AccordionTrigger>
          <AccordionContent>Both panels can read at once.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

/** Filled blocks: surface-3 at rest, surface-4 + shadow-2 open, 8px gaps. */
export function AccordionFilledDemo() {
  const icons = useIcons();
  const glyphs = [icons.calendar, icons.file, icons.users];
  return (
    <div className="mx-auto w-full max-w-md">
      <Accordion type="single" variant="filled" defaultValue="schedules" className="w-full">
        {FAQ.map((item, i) => (
          <AccordionItem key={item.value} value={item.value}>
            <AccordionTrigger leadingIcon={glyphs[i]}>{item.label}</AccordionTrigger>
            <AccordionContent>{item.body}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

export function AccordionIconsLeadingDemo() {
  const icons = useIcons();
  return (
    <div className="mx-auto w-80 max-w-full">
      <Accordion type="single" defaultValue="a" className="w-full">
        <AccordionItem value="a">
          <AccordionTrigger leadingIcon={icons.calendar}>Leading icon, indicator right</AccordionTrigger>
          <AccordionContent>The left slot is the item's; the right edge stays the toggle's.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="b">
          <AccordionTrigger leadingIcon={icons.file}>Second requirement</AccordionTrigger>
          <AccordionContent>Chevron rotates 90° when open.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

export function AccordionIconsPlusMinusDemo() {
  return (
    <div className="mx-auto w-80 max-w-full">
      <Accordion type="single" defaultValue="a" className="w-full">
        <AccordionItem value="a">
          <AccordionTrigger indicator="plus-minus">Plus swaps to minus</AccordionTrigger>
          <AccordionContent>The glyph swaps instead of rotating.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="b">
          <AccordionTrigger indicator="plus-minus">Second question</AccordionTrigger>
          <AccordionContent>The shadcn-style affordance, on the same spring.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

export function AccordionIconsLeftDemo() {
  return (
    <div className="mx-auto w-80 max-w-full">
      <Accordion type="single" defaultValue="a" className="w-full">
        <AccordionItem value="a">
          <AccordionTrigger indicatorPosition="left">Indicator on the left</AccordionTrigger>
          <AccordionContent>For lists that scan like a tree — chevron first, then the label.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="b">
          <AccordionTrigger indicatorPosition="left">Second section</AccordionTrigger>
          <AccordionContent>Leave the leading slot empty when the indicator moves.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

export function AccordionHighlightItemDemo() {
  return (
    <div className="mx-auto w-80 max-w-full">
      <Accordion type="single" defaultValue="a" className="w-full">
        <AccordionItem value="a" highlight="item">
          <AccordionTrigger>Item — tints row and panel</AccordionTrigger>
          <AccordionContent>The open block reads as one surface.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="b" highlight="item">
          <AccordionTrigger>Closed row</AccordionTrigger>
          <AccordionContent>Hover fill only.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

export function AccordionHighlightTriggerDemo() {
  return (
    <div className="mx-auto w-80 max-w-full">
      <Accordion type="single" defaultValue="a" className="w-full">
        <AccordionItem value="a" highlight="trigger">
          <AccordionTrigger>Trigger — tints the row only</AccordionTrigger>
          <AccordionContent>The panel keeps the page surface, like a sidebar sub-tree.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="b" highlight="trigger">
          <AccordionTrigger>Closed row</AccordionTrigger>
          <AccordionContent>Hover fill only.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

function SizeRow({ size }: { size: "default" | "compact" }) {
  return (
    <div className="mx-auto w-80 max-w-full">
      <Accordion type="single" size={size} defaultValue="a" className="w-full">
        <AccordionItem value="a">
          <AccordionTrigger>
            {size === "default" ? "Default rows · 36px" : "Compact rows · 28px"}
          </AccordionTrigger>
          <AccordionContent>Same contract, denser rhythm for toolbars and side panels.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="b">
          <AccordionTrigger>Second row</AccordionTrigger>
          <AccordionContent>One open at a time.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

export function AccordionDefaultSizeDemo() {
  return <SizeRow size="default" />;
}

export function AccordionCompactSizeDemo() {
  return <SizeRow size="compact" />;
}

function ShapeRow({ shape, label }: { shape: "sharp" | "rounded" | "pill"; label: string }) {
  return (
    <div className="mx-auto w-80 max-w-full">
      <ShapeProvider defaultShape={shape}>
        <Accordion type="single" defaultValue="a" className="w-full">
          <AccordionItem value="a">
            <AccordionTrigger>{label}</AccordionTrigger>
            <AccordionContent>Corners come from the shape context, not the accordion.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="b">
            <AccordionTrigger>Second row</AccordionTrigger>
            <AccordionContent>One open at a time.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </ShapeProvider>
    </div>
  );
}

export function AccordionSharpShapeDemo() {
  return <ShapeRow shape="sharp" label="Sharp" />;
}

export function AccordionRoundedShapeDemo() {
  return <ShapeRow shape="rounded" label="Rounded" />;
}

export function AccordionPillShapeDemo() {
  return <ShapeRow shape="pill" label="Pill" />;
}

export function AccordionStatesDemo() {
  const icons = useIcons();
  return (
    <div className="mx-auto w-full max-w-md">
      <Accordion type="single" defaultValue="open" className="w-full">
      <AccordionItem value="open">
        <AccordionTrigger leadingIcon={icons["circle-alert"]}>Open — answer in view</AccordionTrigger>
        <AccordionContent>The open item carries the semibold label and the tint.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="closed">
        <AccordionTrigger leadingIcon={icons.clock}>Closed — question only</AccordionTrigger>
        <AccordionContent>Height springs; content dissolves ahead of the clip edge.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="locked" disabled>
        <AccordionTrigger leadingIcon={icons.lock}>Disabled — period closed</AccordionTrigger>
        <AccordionContent>Not activatable.</AccordionContent>
      </AccordionItem>
      </Accordion>
    </div>
  );
}

export function AccordionSystemDemo() {
  return (
    <SystemTheme slug="op-ph">
      <div className="mx-auto w-80 max-w-full">
        <Accordion type="single" defaultValue="copy" className="w-full">
          <AccordionItem value="copy">
            <AccordionTrigger>Where is the signed copy?</AccordionTrigger>
            <AccordionContent>
              Each issuance keeps its type, number, signed date, issuing office and PDF together —
              summaries are labelled, nothing is invented.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="source">
            <AccordionTrigger>Who issued this?</AccordionTrigger>
            <AccordionContent>The issuing office travels with the document, one click from the tile.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </SystemTheme>
  );
}
