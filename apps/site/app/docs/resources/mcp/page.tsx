import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { DocsArticle } from "@/components/docs-article";

export const metadata: Metadata = { title: "MCP" };

export default function McpPage() {
  return (
    <DocsArticle
      kicker="Resources"
      title="MCP"
      lede="An MCP server for Pilipinas Interface is a product decision, not an infrastructure task. This page records where that decision stands."
    >
      <p>
        <Badge color="amber" variant="dot">
          Under evaluation
        </Badge>
      </p>
      <p>
        There is no first-party MCP server today, and nothing in the roadmap promises one. The
        ui-sdk assessment concluded the same: a runtime bridge is experimental and WebMCP-based,
        so adopting it is a separate product decision, not a wiring job. Do not plan around a
        Pilipinas Interface MCP server.
      </p>

      <h2>What exists instead</h2>
      <ul>
        <li>
          <strong>The skill.</strong> <code>SKILL.md</code> in the repository root already gives
          builder agents the install pattern, the item map and the fixed rules. See{" "}
          <a href="/docs/resources/skills">Skills</a>.
        </li>
        <li>
          <strong>Copyable agent context on every component page.</strong> The right rail copies
          install instructions and a component brief composed from the same catalog data the
          docs render.
        </li>
        <li>
          <strong>The registry contract.</strong> Smoke-installed on every release, so anything
          an agent is told to install is proven to install.
        </li>
      </ul>

      <h2>What would change this</h2>
      <p>
        A first-party server only makes sense if it can do work the skill and the registry
        cannot: query live inventory, validate a composed tree against the customization
        boundaries, or scaffold a System from its profile. Until a concrete need like that
        passes the same admission rule as a component, MCP stays a research question. The
        standing decision is behavioral reference over runtime dependency: agents learn the
        system, and the system does not grow a server to hold their hand.
      </p>
    </DocsArticle>
  );
}
