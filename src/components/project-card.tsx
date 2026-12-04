import Link from "next/link";
import { ViewTransition } from "react";
import { formatDate, type ProjectMeta } from "@/lib/projects";

export function ProjectCard({ project }: { project: ProjectMeta }) {
  // Keep the arrow on the same line as the title's last word.
  const words = project.title.split(" ");
  const last = words.pop();
  const head = words.length ? `${words.join(" ")} ` : "";
  return (
    <Link
      href={`/projects/${project.slug}/`}
      className="group reveal flex flex-col rounded-xl border border-line bg-card p-5 transition-[border-color,translate] duration-200 hover:-translate-y-0.5 hover:border-muted/50"
    >
      <div className="flex items-center justify-between text-xs text-muted">
        <span>{project.category}</span>
        <time dateTime={project.date}>{formatDate(project.date, "year")}</time>
      </div>
      <ViewTransition name={`project-title-${project.slug}`}>
        <h3 className="mt-3 font-medium tracking-tight">
          {head}
          <span className="whitespace-nowrap">
            {last}
            <span
              aria-hidden
              className="ml-1 inline-block text-muted transition-transform group-hover:translate-x-0.5"
            >
              →
            </span>
          </span>
        </h3>
      </ViewTransition>
      <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
        {project.tags.slice(0, 4).map((t) => (
          <li key={t} className="rounded-full bg-subtle px-2 py-0.5 font-mono text-[11px] text-muted">
            {t}
          </li>
        ))}
      </ul>
    </Link>
  );
}
