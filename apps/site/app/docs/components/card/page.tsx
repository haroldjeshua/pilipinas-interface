import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { CardDemo } from "./demo";

export const metadata: Metadata = {
  title: "Card",
};

export default function CardPage() {
  return (
    <DocsArticle
      kicker="Components"
      title="Card"
      lede="A surface, not a frame: header/title/description, optional media and actions, fluid slot separation. Tiles for dashboards, applicant summaries and records."
    >
      <div className="not-typeset my-5">
        <CardDemo />
      </div>

      <h2>Install</h2>
      <div className="not-typeset my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/card" />
      </div>

      <h2>Why this is here</h2>
      <p>
        Barangay management surfaces show the same three things everywhere: who, how far along,
        and what&apos;s next. Card exists because every municipal admin panel rebuilds the same
        tile. It composes with <code>@pilipinas/badge</code> for status and <code>@pilipinas/table</code>
        {" "}for dense lists; it carries no state of its own.
      </p>
    </DocsArticle>
  );
}
