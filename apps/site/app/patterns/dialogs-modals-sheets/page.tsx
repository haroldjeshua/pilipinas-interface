import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUTurnLeft } from "@keyline-icons/react";
import { DocsArticle } from "@/components/docs-article";
import { ComponentSpecimen } from "@/components/component-article";
import {
  AlertDialogExample,
  BottomSheetExample,
  DialogExample,
  FullscreenDialogExample,
  InsetSheetExample,
  SideSheetExample,
} from "./demo";

export const metadata: Metadata = {
  title: "Dialogs, Modals & Sheets",
};

export default function DialogsModalsSheetsPatternPage() {
  return (
    <DocsArticle
      kicker={
        <Link
          href="/patterns"
          className="group inline-flex items-center gap-2 text-[13px] text-neutral-500 outline-none transition-colors hover:text-neutral-900 focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:text-neutral-400 dark:hover:text-neutral-100"
        >
          <ArrowUTurnLeft className="size-3.5" aria-hidden />
          <span>Back to patterns</span>
        </Link>
      }
      title="Dialogs, Modals & Sheets"
      lede="A shared vocabulary for overlay surfaces. The goal is to pick the right surface, not to add more components."
    >
      <p>
        These surfaces interrupt or extend the current page. Use them when the person needs to
        decide, edit, inspect, or complete a focused task without losing context. If the work
        needs its own URL, long navigation, or several stages, use a full page.
      </p>

      <h2 id="dimensions">Four dimensions</h2>
      <ul>
        <li><strong>Behavior:</strong> modal or non-modal.</li>
        <li><strong>Component type:</strong> Dialog, Alert Dialog, or Sheet.</li>
        <li><strong>Presentation:</strong> centered, top, bottom, side, inset, or full screen.</li>
        <li><strong>Composition/navigation:</strong> single surface, rare concentric composition, or full page.</li>
      </ul>
      <p>
        Keep these separate. A bottom sheet is a Sheet presentation, not a different primitive.
        A modal is behavior, not a component name.
      </p>

      <h2 id="choose">Choose the right surface</h2>
      <div className="not-prose my-4 overflow-x-auto">
        <table className="w-full text-left text-[13px]">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th className="py-2 pr-4 font-medium">Need</th>
              <th className="py-2 pr-4 font-medium">Use</th>
              <th className="py-2 font-medium">Why</th>
            </tr>
          </thead>
          <tbody className="align-top">
            <tr className="border-b border-border/60"><td className="py-2 pr-4 text-foreground">Focused task or decision</td><td className="py-2 pr-4"><Link href="/docs/components/dialog" className="underline underline-offset-4">Dialog</Link></td><td className="py-2 text-muted-foreground">Keeps the page visible but paused.</td></tr>
            <tr className="border-b border-border/60"><td className="py-2 pr-4 text-foreground">Destructive or irreversible action</td><td className="py-2 pr-4"><Link href="/docs/components/alert-dialog" className="underline underline-offset-4">Alert Dialog</Link></td><td className="py-2 text-muted-foreground">Requires an explicit response.</td></tr>
            <tr className="border-b border-border/60"><td className="py-2 pr-4 text-foreground">Contextual details or secondary workflow</td><td className="py-2 pr-4"><Link href="/docs/components/sheet" className="underline underline-offset-4">Side Sheet</Link></td><td className="py-2 text-muted-foreground">Keeps the main page in view.</td></tr>
            <tr className="border-b border-border/60"><td className="py-2 pr-4 text-foreground">Mobile-oriented actions or short selections</td><td className="py-2 pr-4"><Link href="/docs/components/sheet" className="underline underline-offset-4">Bottom Sheet</Link></td><td className="py-2 text-muted-foreground">Close to touch reach and current context.</td></tr>
            <tr className="border-b border-border/60"><td className="py-2 pr-4 text-foreground">Large contained workflow</td><td className="py-2 pr-4">Full-screen Dialog</td><td className="py-2 text-muted-foreground">More room, still an overlay flow.</td></tr>
            <tr><td className="py-2 pr-4 text-foreground">Complex, multi-step, or revisit-able work</td><td className="py-2 pr-4">Full Page</td><td className="py-2 text-muted-foreground">Needs space, navigation, and a URL.</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="dialog">Dialog</h2>
      <ComponentSpecimen code={`<Dialog>\n  <DialogTrigger render={<Button>Open dialog</Button>} />\n  <DialogContent>...</DialogContent>\n</Dialog>`}>
        <DialogExample />
      </ComponentSpecimen>
      <p>
        Use Dialog for a focused task: confirm, edit a small field, review compact details.
        It is modal by default. Give it a title, and a description when the purpose needs a sentence.
      </p>

      <h2 id="alert-dialog">Alert Dialog</h2>
      <ComponentSpecimen code={`<AlertDialog>\n  <AlertDialogTrigger render={<Button variant="destructive">Delete record</Button>} />\n  <AlertDialogContent>...</AlertDialogContent>\n</AlertDialog>`}>
        <AlertDialogExample />
      </ComponentSpecimen>
      <p>
        Use Alert Dialog only for consequential actions. The title names the action. The description
        names the consequence. The cancel action is the safe exit. The confirm action label is specific.
      </p>

      <h2 id="bottom-sheet">Bottom Sheet</h2>
      <ComponentSpecimen code={`<Sheet side="bottom">\n  <SheetTrigger ... />\n  <SheetContent size="md">...</SheetContent>\n</Sheet>`}>
        <BottomSheetExample />
      </ComponentSpecimen>
      <p>
        Use a bottom sheet for compact actions, filters, or selections, especially on mobile.
        Keep it short. If the content becomes a long form, use a full-screen dialog or a full page.
      </p>

      <h2 id="side-sheet">Side Sheet</h2>
      <ComponentSpecimen code={`<Sheet side="right">\n  <SheetTrigger ... />\n  <SheetContent size="lg">...</SheetContent>\n</Sheet>`}>
        <SideSheetExample />
      </ComponentSpecimen>
      <p>
        Use a side sheet when the person needs to inspect or edit context while keeping the page
        visible. On narrow screens, prefer a bottom sheet or a larger presentation when the task
        needs it.
      </p>

      <h2 id="inset-sheet">Inset Sheet</h2>
      <ComponentSpecimen code={`<Sheet side="right">\n  <SheetContent size="md" presentation="inset">...</SheetContent>\n</Sheet>`}>
        <InsetSheetExample />
      </ComponentSpecimen>
      <p>
        Use an inset sheet when a floating panel fits the layout and the surrounding context should
        remain visible. It uses margin from the viewport edges and rounded corners. It is a
        presentation style, not a separate component.
      </p>

      <h2 id="fullscreen">Full-screen Dialog</h2>
      <ComponentSpecimen code={`<Dialog>\n  <DialogContent presentation="fullscreen">...</DialogContent>\n</Dialog>`}>
        <FullscreenDialogExample />
      </ComponentSpecimen>
      <p>
        Use a full-screen dialog for a contained workflow that needs room but should remain an
        overlay. It keeps dialog semantics and dismissal behavior. It is not a page route.
      </p>

      <h2 id="concentric">Concentric composition</h2>
      <p>
        Concentric surfaces are nested or progressively inset surfaces. Use them sparingly, only
        when a second surface is directly related to the first and the hierarchy stays clear.
        Avoid stacking multiple modal surfaces. If the second task is independent, close the first
        or move to a full page.
      </p>

      <h2 id="full-page">Full page vs overlay</h2>
      <p>
        Choose a full page when the task is complex, has multiple steps, needs a persistent URL,
        or should be revisited later. Choose an overlay when the task is brief and the person
        benefits from keeping the current page in view.
      </p>

      <h2 id="accessibility">Accessibility</h2>
      <ul>
        <li>Every Dialog/Alert Dialog/Sheet needs a title. Add a description when the purpose needs a sentence.</li>
        <li>Modal surfaces trap focus and restore it to the trigger on close.</li>
        <li>Escape closes dismissible surfaces. Do not rely on outside press for destructive confirmations.</li>
        <li>Do not move focus because an overlay opened except into the overlay itself.</li>
        <li>Use <code>aria-busy</code> or loading states inside the surface when content is loading; do not trap the user in a blank overlay.</li>
      </ul>

      <h2 id="related">Related</h2>
      <ul>
        <li><Link href="/docs/components/dialog">Dialog</Link></li>
        <li><Link href="/docs/components/alert-dialog">Alert Dialog</Link></li>
        <li><Link href="/docs/components/sheet">Sheet</Link></li>
        <li><Link href="/docs/components/button">Button</Link></li>
        <li><Link href="/docs/foundations/states">States &amp; Feedback</Link></li>
        <li><Link href="/docs/foundations/motion">Motion &amp; Transitions</Link></li>
      </ul>
    </DocsArticle>
  );
}
