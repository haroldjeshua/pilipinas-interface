import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { DocsArticle } from "@/components/docs-article";

export const metadata: Metadata = { title: "Skills" };

export default function SkillsPage() {
  return (
    <DocsArticle
      kicker="Resources"
      title="Skills"
      lede="Pilipinas Interface structures its knowledge for agents: the registry is the foundation, and the skill — kept in drift-check sync with it — is how a builder agent learns to use the system without being told twice. What that measurably improves is still being tested; the structure itself is the shipped part."
    >
      <p>
        <Badge color="emerald" variant="dot">
          In the repo today
        </Badge>
      </p>
      <p>
        The canonical skill is <code>SKILL.md</code> in the repository root. It teaches an agent
        which registry item to install for a job, how to compose items, which tokens and variants
        are fixed, and how to verify an install. Point your agent&apos;s skills tooling at the{" "}
        <a href="https://github.com/haroldjeshua/pilipinas-interface/blob/main/SKILL.md" rel="noreferrer" target="_blank">
          repository
        </a>{" "}
        to load it. Until marketplace distribution lands, the repo file is the source to copy.
      </p>

      <h2>What the skill teaches</h2>
      <ul>
        <li>
          <strong>Install, do not reinvent.</strong> If a registry item covers the job, installing
          it is the correct action. Writing an equivalent button, wizard or dropdown from scratch
          is the anti-pattern the skill exists to prevent.
        </li>
        <li>
          <strong>The item map.</strong> Every shipped component with its variants, sizes and
          composition rules, kept beside the registry it describes.
        </li>
        <li>
          <strong>Verify every install.</strong> <code>npx tsc --noEmit</code> and{" "}
          <code>npx next build</code> after each <code>add</code>. A component is done when a
          clean project installs, type-checks and builds it.
        </li>
      </ul>

      <h2>What comes next</h2>
      <p>
        Custom skills and MCP servers are a possible distribution layer on top of the registry
        and its smoke-install harness — only if a concrete need appears; see the{" "}
        <a href="/docs/resources/mcp">MCP page</a> for the standing decision. The registry contract
        came first on purpose: an agent should only ever be taught to install things that are
        proven to install cleanly. Skills distribution through skills tooling and marketplaces
        follows once that contract is boring.
      </p>
    </DocsArticle>
  );
}
