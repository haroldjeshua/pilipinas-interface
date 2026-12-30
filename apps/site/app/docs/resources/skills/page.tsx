import type { Metadata } from "next";
import Link from "next/link";
import { DocsArticle } from "@/components/docs-article";
import { SkillsCatalog } from "@/components/skills-catalog";

export const metadata: Metadata = { title: "Skills" };

export default function SkillsPage() {
  return (
    <DocsArticle
      kicker="Resources"
      title="Skills"
      lede="Skills are reusable, task-oriented instructions that help an AI builder agent work consistently with Pilipinas Interface. They bridge the gap between having a design system and knowing how to apply it during real implementation."
    >
      <p>
        A skill is not a substitute for documentation, tokens, components, or project instructions.
        It packages a repeatable workflow: when to activate, what context to load, how to decide, and
        how to verify the result.
      </p>
      <p>
        Pilipinas Interface keeps human-readable docs complete on their own. Skills add an
        agent-friendly layer on top so developers do not need to repeat the same system context in
        every prompt.
      </p>

      <h2 id="official-skills">Official skills</h2>
      <p>
        Official skills are authored, documented, and maintained as part of Pilipinas Interface.
        The collection below is driven by actual skill files in the repository.
      </p>
      <SkillsCatalog />

      <h2 id="how-to-use">How to use skills</h2>
      <ol>
        <li>
          <strong>Read the skill.</strong> Start with{" "}
          <a href="https://github.com/haroldjeshua/pilipinas-interface/blob/main/SKILLS.md" rel="noreferrer" target="_blank">
            SKILLS.md
          </a>{" "}
          to see what is available and when to load it.
        </li>
        <li>
          <strong>Copy or install the skill file.</strong> Official skills are plain{" "}
          <code>SKILL.md</code> files in the repo. Copy the ones you need into the skill location
          your agent tool reads.
        </li>
        <li>
          <strong>Add project instructions.</strong> Use the{" "}
          <a href="https://github.com/haroldjeshua/pilipinas-interface/tree/main/templates/agent-project" rel="noreferrer" target="_blank">
            agent project template
          </a>{" "}
          to define project-specific rules alongside Pilipinas Interface.
        </li>
        <li>
          <strong>Load before work.</strong> Tell your agent to read <code>AGENTS.md</code>,{" "}
          <code>DESIGN.md</code>, and the relevant skill before implementing or reviewing UI. Do
          not assume a skill name alone activates it.
        </li>
        <li>
          <strong>Verify.</strong> After implementation, run the project&apos;s typecheck/build/tests
          and review the UI against the design-review checklist.
        </li>
      </ol>

      <h2 id="project-adoption">Adopt in a project</h2>
      <p>
        For a new or existing project, the minimal setup is:
      </p>
      <ul>
        <li>
          Install Pilipinas Interface components through the{" "}
          <Link href="/docs/registry">registry</Link>.
        </li>
        <li>
          Add <code>AGENTS.md</code>, <code>DESIGN.md</code>, and <code>SKILLS.md</code> from the
          template.
        </li>
        <li>
          Keep Pilipinas Interface rules shared and project identity/rules local.
        </li>
        <li>
          Load the Integration skill for implementation and the Design Review skill before sign-off.
        </li>
      </ul>
      <p>
        This is a file-based adoption path. No marketplace, automated installer, or MCP distribution
        is claimed by this page.
      </p>

      <h2 id="related-resources">Related resources</h2>
      <ul>
        <li>
          <a href="/design.md">/design.md</a> — public, raw design-system context (served from the canonical <code>DESIGN.md</code>).
        </li>
        <li>
          <a href="/skills.md">/skills.md</a> — public, raw skills manifest (served from the canonical <code>SKILLS.md</code>).
        </li>
        <li>
          <Link href="/docs/registry">Registry</Link> — the source of truth for installable items.
        </li>
        <li>
          <Link href="/docs/foundations/installation">Installation</Link> — set up a project with
          Pilipinas Interface.
        </li>
        <li>
          <Link href="/docs">Foundations</Link> — tokens, accessibility, motion, and system rules.
        </li>
        <li>
          <Link href="/docs/components">Components</Link> — documented registry components.
        </li>
        <li>
          <Link href="/patterns">Patterns</Link> — researched Philippine-context compositions.
        </li>
        <li>
          <a href="https://github.com/haroldjeshua/pilipinas-interface/blob/main/DESIGN.md" rel="noreferrer" target="_blank">
            DESIGN.md
          </a>{" "}
          — design authority for agents.
        </li>
        <li>
          <a href="https://github.com/haroldjeshua/pilipinas-interface/blob/main/AGENTS.md" rel="noreferrer" target="_blank">
            AGENTS.md
          </a>{" "}
          — project operating instructions for this repository.
        </li>
      </ul>
    </DocsArticle>
  );
}
