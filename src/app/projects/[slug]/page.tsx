import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { withBase } from "@/lib/base-path";
import { pageMetadata } from "@/lib/metadata";
import { formatDate, getProject, getProjects } from "@/lib/projects";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return {};
  return pageMetadata(project.title, project.summary, `/projects/${slug}/`);
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  return (
    <article>
      <Link href="/projects/" className="text-sm text-muted transition-colors hover:text-fg">
        ← All projects
      </Link>

      <header className="mt-8 border-b border-line pb-8">
        <p className="text-sm text-muted">
          {project.category} · <time dateTime={project.date}>{formatDate(project.date)}</time>
        </p>
        <ViewTransition name={`project-title-${project.slug}`}>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-balance">{project.title}</h1>
        </ViewTransition>
        <p className="mt-4 leading-relaxed text-pretty text-muted">{project.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tags.map((t) => (
            <li key={t} className="rounded-full bg-subtle px-2 py-0.5 font-mono text-xs text-muted">
              {t}
            </li>
          ))}
        </ul>
        {project.links.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            {project.links.map((l) => (
              <a
                key={l.href}
                href={withBase(l.href)}
                className="rounded-full border border-line px-4 py-1.5 transition-colors hover:border-muted/60"
              >
                {l.label} ↗
              </a>
            ))}
          </div>
        )}
      </header>

      <div
        className="prose mt-10 max-w-none prose-headings:tracking-tight prose-h2:mt-12 prose-h2:text-xl prose-h3:text-base prose-img:my-6"
        dangerouslySetInnerHTML={{ __html: project.html }}
      />
    </article>
  );
}
