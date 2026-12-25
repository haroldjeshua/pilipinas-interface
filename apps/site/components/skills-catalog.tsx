"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { OFFICIAL_SKILLS, EXTERNAL_SKILLS, type SkillEntry } from "@/lib/skills";

const CATEGORIES = ["All", ...new Set(OFFICIAL_SKILLS.map((s) => s.category))] as const;

function matches(skill: SkillEntry, query: string, category: string) {
  const q = query.trim().toLowerCase();
  const inCategory = category === "All" || skill.category === category;
  if (!inCategory) return false;
  if (!q) return true;
  const hay = [skill.name, skill.description, skill.whenToUse, skill.category, ...skill.whatItDoes]
    .join(" ")
    .toLowerCase();
  return hay.includes(q);
}

export function SkillsCatalog() {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<string>("All");
  const results = OFFICIAL_SKILLS.filter((s) => matches(s, query, category));

  return (
    <div className="not-typeset mt-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <label className="flex w-full max-w-md flex-col gap-1.5">
          <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-neutral-500 dark:text-neutral-400">
            Search skills
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or purpose"
            className="h-10 w-full rounded-lg border border-neutral-200 bg-white px-3 text-[13px] text-neutral-900 outline-none placeholder:text-neutral-400 focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100"
          />
        </label>
        <p className="text-[12px] text-neutral-500 dark:text-neutral-400">
          {results.length} official skill{results.length === 1 ? "" : "s"}
        </p>
      </div>

      <div className="mt-3 flex flex-wrap gap-2" aria-label="Skill categories">
        {CATEGORIES.map((c) => {
          const active = c === category;
          return (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`rounded-full border px-3 py-1.5 text-[12px] font-medium transition-colors ${
                active
                  ? "border-neutral-900 bg-neutral-900 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900"
                  : "border-neutral-200 bg-transparent text-neutral-600 hover:bg-neutral-50 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>

      <div className="mt-5 grid gap-3">
        {results.map((skill) => (
          <article
            key={skill.slug}
            className="rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-neutral-500 dark:text-neutral-400">
                  {skill.category}
                </p>
                <h3 className="mt-1 text-[16px] font-semibold tracking-[-0.01em] text-neutral-950 dark:text-neutral-50">
                  {skill.name}
                </h3>
              </div>
              <Badge color="emerald" variant="dot">
                Official
              </Badge>
            </div>
            <p className="mt-3 text-[13px] leading-6 text-neutral-700 dark:text-neutral-300">
              {skill.description}
            </p>
            <dl className="mt-4 grid gap-3 text-[12px] leading-5 sm:grid-cols-2">
              <div>
                <dt className="font-medium text-neutral-900 dark:text-neutral-100">When to use</dt>
                <dd className="mt-1 text-neutral-600 dark:text-neutral-400">{skill.whenToUse}</dd>
              </div>
              <div>
                <dt className="font-medium text-neutral-900 dark:text-neutral-100">Depends on</dt>
                <dd className="mt-1 text-neutral-600 dark:text-neutral-400">{skill.dependsOn.join(", ")}</dd>
              </div>
            </dl>
            <div className="mt-3">
              <p className="text-[12px] font-medium text-neutral-900 dark:text-neutral-100">What it does</p>
              <ul className="mt-1 list-disc pl-5 text-[12px] leading-5 text-neutral-600 dark:text-neutral-400">
                {skill.whatItDoes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-neutral-200 pt-3 text-[12px] dark:border-neutral-800">
              {skill.sourceHref ? (
                <a
                  href={skill.sourceHref}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-neutral-900 underline decoration-neutral-300 underline-offset-4 dark:text-neutral-100 dark:decoration-neutral-700"
                >
                  Source: {skill.sourceLabel}
                </a>
              ) : (
                <span className="text-neutral-600 dark:text-neutral-400">Source: {skill.sourceLabel}</span>
              )}
              <span className="text-neutral-500 dark:text-neutral-400">{skill.installNote}</span>
            </div>
          </article>
        ))}
        {results.length === 0 && (
          <p className="rounded-2xl border border-dashed border-neutral-300 px-5 py-8 text-[13px] text-neutral-500 dark:border-neutral-700 dark:text-neutral-400">
            No official skills match this search.
          </p>
        )}
      </div>

      <div className="mt-10">
        <h2 className="text-[20px] font-semibold tracking-[-0.01em] text-neutral-950 dark:text-neutral-50">
          External / maintainer working skills
        </h2>
        <p className="mt-2 max-w-[720px] text-[13px] leading-6 text-neutral-600 dark:text-neutral-400">
          These resources are used by the maintainer or community and may be useful alongside Pilipinas
          Interface. They are not official Pilipinas Interface skills and are not owned, versioned, or
          distributed by this project.
        </p>
        <div className="mt-4 overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
          {EXTERNAL_SKILLS.map((skill, i) => (
            <div
              key={skill.name}
              className={`grid gap-1 px-4 py-3 sm:grid-cols-[180px_140px_1fr] sm:items-start sm:gap-4 ${
                i > 0 ? "border-t border-neutral-200 dark:border-neutral-800" : ""
              }`}
            >
              <p className="text-[13px] font-medium text-neutral-900 dark:text-neutral-100">
                {skill.href ? (
                  <a href={skill.href} target="_blank" rel="noreferrer" className="underline decoration-neutral-300 underline-offset-4 dark:decoration-neutral-700">
                    {skill.name}
                  </a>
                ) : (
                  skill.name
                )}
              </p>
              <p className="text-[12px] text-neutral-500 dark:text-neutral-400">{skill.category}</p>
              <p className="text-[12px] leading-5 text-neutral-600 dark:text-neutral-400">{skill.note}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[12px] leading-5 text-neutral-500 dark:text-neutral-400">
          Only skills with a public link have a public source recorded here. Others are local working
          resources with no official distribution claim.
        </p>
      </div>
    </div>
  );
}
