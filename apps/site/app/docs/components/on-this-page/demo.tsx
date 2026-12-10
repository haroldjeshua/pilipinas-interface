"use client";

import { OnThisPage } from "@/components/ui/on-this-page";

export function OnThisPageDemo() {
  return (
    <div data-toc-scope data-demo-toc className="not-typeset flex w-full max-w-xl gap-6">
      <div className="typeset min-w-0 flex-1">
        <h2>Requirements</h2>
        <p>Bring a valid ID and the reference number printed on your notice.</p>
        <h2>How to apply</h2>
        <p>Submit the form at the barangay hall and keep the acknowledgement slip.</p>
        <h2 data-toc-ignore>Example heading</h2>
        <p>This is an example heading, so the rail leaves it out.</p>
        <h3>Where to submit</h3>
        <p>Hand the form to the records officer during office hours.</p>
      </div>
      <aside className="hidden w-40 shrink-0 sm:block">
        <OnThisPage scope="[data-demo-toc]" />
      </aside>
    </div>
  );
}
