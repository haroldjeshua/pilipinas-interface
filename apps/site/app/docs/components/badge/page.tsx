import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Badge",
};

export default function BadgePage() {
  return (
    <DocsArticle
      kicker="Components"
      title="Badge"
      lede="State you scan before you read: status of an application, a subscription flag, a notice. Shrinks to its box and trims its label with an ellipsis."
    >
      <div className="not-prose my-5 flex flex-wrap items-center gap-2">
        <Badge color="amber">For review</Badge>
        <Badge color="emerald">Published</Badge>
        <Badge color="blue">Budget approved</Badge>
        <Badge color="red" variant="dot">Delinquent</Badge>
        <Badge color="accent" variant="dot">Tracking</Badge>
        <Badge color="gray" variant="ghost">Archived</Badge>
      </div>

      <h2>Install</h2>
      <div className="not-prose my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/badge" />
      </div>

      <h2>Props</h2>
      <ul>
        <li><code>color</code> — one of <code>amber red orange yellow emerald lime teal cyan blue indigo violet purple fuchsia pink rose accent gray</code>.</li>
        <li><code>variant</code> — <code>solid</code> fill, <code>dot</code> outlined with a leading dot, <code>ghost</code> text only.</li>
        <li><code>size</code> — <code>default</code> (24px) or <code>compact</code> (20px).</li>
      </ul>

      <h2>Why this is here</h2>
      <p>
        Philippine public-service tracking — permit applications, barangay clearances, scholarship
        pipelines — reads the page twice: first to see where each request stands, then to read
        the detail. The dot variant is the workhorse for status columns in tables; carry it into
        your own status enum, do not hard-code label copy here.
      </p>
    </DocsArticle>
  );
}
