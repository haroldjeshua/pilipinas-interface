import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";

export const metadata: Metadata = {
  title: "Resources",
};

export default function ResourcesPage() {
  return (
    <DocsArticle
      kicker="Resources"
      title="Resources"
      lede="Everything outside the components and patterns catalog: installs, agent context, and where the project is going."
    >
      <h2 id="installs">For installs</h2>
      <ul>
        <li>
          <Link href="/docs/foundations/installation">Installation</Link>: three starting points,
          from an existing project to a manual copy, ending in a verified build.
        </li>
        <li>
          <Link href="/docs/registry">Registry</Link>: the install contract. Every item, grouped
          from the generated index, plus what an install writes into your project.
        </li>
      </ul>

      <h2 id="agents">For agents</h2>
      <ul>
        <li>
          <Link href="/docs/resources/skills">Skills</Link>: official task skills for integration,
          design review, and documentation authoring, plus clear separation from external working
          skills. File-based and copyable today; no marketplace distribution is claimed.
        </li>
        <li>
          <a href="https://github.com/haroldjeshua/pilipinas-interface/blob/main/DESIGN.md" rel="noreferrer" target="_blank">
            DESIGN.md
          </a>
          : design authority for agents, grounded in existing foundations and component contracts.
        </li>
        <li>
          <a href="https://github.com/haroldjeshua/pilipinas-interface/blob/main/SKILLS.md" rel="noreferrer" target="_blank">
            SKILLS.md
          </a>
          : skill manifest and activation map.
        </li>
        <li>
          <a href="https://github.com/haroldjeshua/pilipinas-interface/tree/main/templates/agent-project" rel="noreferrer" target="_blank">
            Agent project template
          </a>
          : reusable <code>AGENTS.md</code>, <code>DESIGN.md</code>, and <code>SKILLS.md</code> for
          consumer projects.
        </li>
        <li>
          <Link href="/docs/resources/mcp">MCP</Link>: coming soon. No first-party server exists,
          and the standing decision is behavioral reference over runtime dependency.
        </li>
        <li>
          <Link href="/docs/resources/cli">CLI Tooling</Link>: planned and under research. Installs
          run through the shadcn CLI today.
        </li>
      </ul>

      <h2 id="project">Project</h2>
      <ul>
        <li>
          <Link href="/docs/changelog">Changelog</Link>: what changed in the registry and the docs,
          newest first, major updates only.
        </li>
        <li>
          <a href="https://github.com/haroldjeshua/pilipinas-interface" rel="noreferrer" target="_blank">
            github.com/haroldjeshua/pilipinas-interface
          </a>
          : source, issues, and the installation smoke-test harness.
        </li>
        <li>
          Direction and decisions are recorded in the repository (<code>docs/</code>). Roadmap
          items and open questions live on{" "}
          <a href="https://github.com/haroldjeshua/pilipinas-interface/issues" rel="noreferrer" target="_blank">
            the issue tracker
          </a>
          .
        </li>
        <li>
          Contributions are governed by the admission rule in <code>CONTRIBUTING.md</code>: one
          sentence on why a Filipino builder&rsquo;s product needs the change, or evidence of a gap.
        </li>
      </ul>

      <h2 id="foundations">Foundations</h2>
      <p>
        The token and type decisions behind every component live in{" "}
        <Link href="/docs/foundations/colors">Colors</Link>,{" "}
        <Link href="/docs/foundations/typography">Typography</Link> and{" "}
        <Link href="/docs/foundations/icons">Icons</Link>. The shared runtime those pages describe is
        installed by the <code>@pilipinas/core</code> item; see the{" "}
        <Link href="/docs/registry">Registry</Link> for the full install contract.
      </p>
    </DocsArticle>
  );
}
