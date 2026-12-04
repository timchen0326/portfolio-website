"use client";

import { startTransition, useState } from "react";
import type { Category, ProjectMeta } from "@/lib/projects";

type Filter = Category | "All";

export function ProjectFilter({
  categories,
  projects,
  cards,
}: {
  categories: Category[];
  projects: ProjectMeta[];
  cards: Record<string, React.ReactNode>;
}) {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  const options: Filter[] = ["All", ...categories];

  return (
    <>
      <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
        {options.map((c) => {
          const count = c === "All" ? projects.length : projects.filter((p) => p.category === c).length;
          const active = filter === c;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() => startTransition(() => setFilter(c))}
              className={`rounded-full border px-3 py-1 text-sm transition-colors ${
                active
                  ? "border-fg bg-fg text-bg"
                  : "border-line text-muted hover:border-muted/60 hover:text-fg"
              }`}
            >
              {c} <span className="tabular-nums opacity-60">{count}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {visible.map((p) => (
          <div key={p.slug} className="flex [&>a]:flex-1">
            {cards[p.slug]}
          </div>
        ))}
      </div>
    </>
  );
}
