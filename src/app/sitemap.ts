import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/projects";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  return [
    { url: `${site.url}/` },
    { url: `${site.url}/projects/` },
    { url: `${site.url}/about/` },
    ...projects.map((p) => ({ url: `${site.url}/projects/${p.slug}/`, lastModified: p.date })),
  ];
}
