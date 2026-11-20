import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { BannerDemo } from "./demo";

export const metadata: Metadata = {
  title: "Banner",
};

export default function BannerPage() {
  return (
    <DocsArticle
      kicker="Components"
      title="Banner"
      lede="Citizen-facing advisories: release schedules, payment deadlines, maintenance windows. Dismissing collapses the height so content below slides up; it is never a dead overlay."
    >
      <div className="not-typeset my-5">
        <BannerDemo />
      </div>

      <h2>Install</h2>
      <div className="not-typeset my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/banner" />
      </div>

      <h2>Composition</h2>
      <p>
        <code>BannerTitle</code> carries the one-line headline, <code>BannerDescription</code> the
        detail, and <code>BannerActions</code> holds up to two <code>BannerAction</code> buttons.
        One primary action at most.
      </p>

      <h2>Props</h2>
      <ul>
        <li><code>status="default" | "info" | "success" | "warning" | "error"</code>.</li>
        <li><code>contrast="low" | "high"</code>; low is a neutral fill with a colored icon, high is a status wash. Use high only when the notice is the point of the page.</li>
        <li><code>variant="inline" | "fixed"</code>; in page flow, or full-bleed above the scroll container.</li>
        <li><code>dismissible</code>, <code>open</code>, <code>onDismiss</code>, <code>dismissLabel</code>; dismissal collapses the banner instead of unmounting it abruptly.</li>
        <li><code>icon</code>; override the status glyph from the icon slot map.</li>
        <li><code>size="default" | "compact"</code>; <code>motion</code>; overrides the enter and dismiss timing.</li>
      </ul>

      <h2>Use and avoid</h2>
      <ul>
        <li>Use for time-bound information that affects everyone on the page.</li>
        <li>Avoid for form validation; put errors in <code>FieldError</code> beside the control.</li>
        <li>Avoid stacking more than one banner; merge advisories into a single notice.</li>
      </ul>

      <h2>Related</h2>
      <p>
        Status colors map to <a href="/docs/foundations/colors">Colors</a>. Urgency semantics belong to the
        optional PH-GOV expression, described in <a href="/docs/foundations/expressions">Expressions</a>.
      </p>
    </DocsArticle>
  );
}
