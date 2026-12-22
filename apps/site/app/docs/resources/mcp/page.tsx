import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { DocsArticle } from "@/components/docs-article";

export const metadata: Metadata = { title: "MCP" };

export default function McpPage() {
  return (
    <DocsArticle
      kicker="Resources"
      title="MCP"
      lede="A first-party MCP server for Pilipinas Interface."
    >
      <div className="not-typeset my-8">
        <EmptyState
          variant="illustration"
          size="card"
          title="Coming soon"
          description="Still being figured out. There is no MCP server today, and nothing here promises one. Do not plan around it."
          action={
            <Button size="compact" variant="tertiary" asChild>
              <Link href="/docs/resources/skills">Use the skill instead</Link>
            </Button>
          }
        />
      </div>
      <p>
        The standing decision holds: agents learn the system from structured context, and the
        system does not grow a server to hold their hand.
      </p>
    </DocsArticle>
  );
}
