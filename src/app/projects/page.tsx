import { ProjectCard } from "@/components/project-card";
import { ProjectFilter } from "@/components/project-filter";
import { pageMetadata } from "@/lib/metadata";
import { CATEGORIES, getProjects } from "@/lib/projects";

export const metadata = pageMetadata(
  "Projects",
  "Engineering projects, work write-ups, machine learning and data analysis by Tim Chen.",
  "/projects/",
);

export default async function ProjectsPage() {
  const projects = await getProjects();
  const categories = CATEGORIES.filter((c) => projects.some((p) => p.category === c));
  // Cards render on the server; the filter only decides which ones show.
  const cards = Object.fromEntries(projects.map((p) => [p.slug, <ProjectCard key={p.slug} project={p} />]));

  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">Projects</h1>
      <p className="mt-4 max-w-xl leading-relaxed text-muted">
        Things I&apos;ve built at work and on my own, plus the statistics and machine learning
        projects from my time at the University of Toronto.
      </p>
      <div className="mt-10">
        <ProjectFilter categories={categories} projects={projects} cards={cards} />
      </div>
    </>
  );
}
