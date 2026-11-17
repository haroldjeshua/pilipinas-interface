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
      lede="Citizen-facing advisories: release schedules, payment deadlines, maintenance windows. Collapses on dismiss so content below slides up — never a dead overlay that eats the fold."
    >
      <div className="not-prose my-5">
        <BannerDemo />
      </div>

      <h2>Install</h2>
      <div className="not-prose my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/banner" />
      </div>

      <h2>Props</h2>
      <ul>
        <li><code>status</code> — <code>{"\"default\" | \"info\" | \"success\" | \"warning\" | \"error\""}</code>.</li>
        <li><code>contrast</code> — <code>low</code> (neutral fill, colored icon) or <code>high</code> (light wash of the status color). High contrast only when a banner is the point, not the garnish — research 02 calibrated outdoor readability for Philippine contexts.</li>
        <li><code>variant</code> — <code>inline</code> in page flow, or <code>fixed</code> full-bleed above the scroll container.</li>
        <li><code>dismissible</code>, <code>open</code>, <code>onDismiss</code> — dismissal collapses the banner height; it never unmounts abruptly.</li>
      </ul>

      <h2>Why this is here</h2>
      <p>
        Public-service sites push advisory text at the top of every page: releases, deadlines,
        advisory lapses, rain-check class suspensions. Editors reach for a hand-built colored div
        every time. Banner gives that notice the one consistent, accessible body the site
        already knows — status semantics, dismiss behavior, collapse animation, one place to
        improve contrast and wording later.
      </p>
    </DocsArticle>
  );
}
