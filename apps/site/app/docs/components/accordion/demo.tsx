"use client";

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export function AccordionDemo() {
  return (
    <Accordion type="single" collapsible defaultValue="q1">
      <AccordionItem value="q1">
        <AccordionTrigger>When is my barangay on the caravan?</AccordionTrigger>
        <AccordionContent>
          Schedules are posted at your barangay hall and on the barangay Facebook page; most
          provinces finish the round in two weekends.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="q2">
        <AccordionTrigger>Ano ang daladala ko?</AccordionTrigger>
        <AccordionContent>
          Anumang government-issued ID — UMID, PhilHealth, driver&apos;s license, or passport — at
          isang kopya ng project brief.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="q3">
        <AccordionTrigger>Where do I get the form set?</AccordionTrigger>
        <AccordionContent>
          From the barangay Secretary, or print the PDFs linked on this site under Services.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
