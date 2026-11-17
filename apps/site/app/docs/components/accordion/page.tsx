import type { Metadata } from "next";
import { DocsArticle } from "@/components/docs-article";
import { InstallCommand } from "@/components/copy-button";
import { AccordionDemo } from "./demo";

export const metadata: Metadata = {
  title: "Accordion",
};

export default function AccordionPage() {
  return (
    <DocsArticle
      kicker="Components"
      title="Accordion"
      lede="Progressive disclosure for questions, steps and policy text. FAQ-grade for public-service pages: spring-animated chevron, animated height, fluid hover in grouped mode."
    >
      <div className="not-prose my-5">
        <AccordionDemo />
      </div>

      <h2>Install</h2>
      <div className="not-prose my-4">
        <InstallCommand command="npx shadcn@latest add @pilipinas/accordion" />
      </div>

      <h2>Props</h2>
      <ul>
        <li><code>type=&quot;single&quot; | &quot;multiple&quot;</code> — one open item, or many.</li>
        <li><code>collapsible</code> — with <code>type=&quot;single&quot;</code>, the open item can be closed.</li>
        <li><code>defaultValue</code> — the open item at mount.</li>
        <li><code>highlight=&quot;item&quot; | &quot;group&quot;</code> — whether the whole item or only the chevron column lights on hover.</li>
      </ul>

      <h2>Why this is here</h2>
      <p>
        Barangay and municipal service sites drown in FAQ text — every one of them is an
        accordion you did not need to build, ship, and maintain. Citizen-facing services in
        the Philippines commonly bundle requirements, schedules and grievance steps into a
        single scrolling page; accordion keeps it scannable without a second visit.
      </p>
    </DocsArticle>
  );
}
