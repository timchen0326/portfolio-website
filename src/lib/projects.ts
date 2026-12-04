import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeShiki from "@shikijs/rehype";
import rehypeStringify from "rehype-stringify";
import { withBase } from "./base-path";

// Markdown uses root-relative paths like /files/x.pdf; add the site base path.
function prefixUrls(html: string) {
  return html.replace(/(src|href)="(\/(?!\/)[^"]*)"/g, (_, attr, url) => `${attr}="${withBase(url)}"`);
}

const CONTENT_DIR = path.join(process.cwd(), "content", "projects");

export const CATEGORIES = [
  "Engineering",
  "Work",
  "Machine learning",
  "Statistical modelling",
  "Data analysis",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type ProjectLink = { label: string; href: string };

export type ProjectMeta = {
  slug: string;
  title: string;
  summary: string;
  category: Category;
  date: string;
  tags: string[];
  featured: boolean;
  order: number;
  links: ProjectLink[];
};

export type Project = ProjectMeta & { html: string };

function toMeta(slug: string, data: Record<string, unknown>): ProjectMeta {
  const required = ["title", "summary", "category", "date"] as const;
  for (const key of required) {
    if (typeof data[key] !== "string") {
      throw new Error(`content/projects/${slug}.md is missing "${key}"`);
    }
  }
  if (!CATEGORIES.includes(data.category as Category)) {
    throw new Error(`content/projects/${slug}.md has unknown category "${data.category}"`);
  }
  return {
    slug,
    title: data.title as string,
    summary: data.summary as string,
    category: data.category as Category,
    date: data.date as string,
    tags: (data.tags as string[]) ?? [],
    featured: Boolean(data.featured),
    order: typeof data.order === "number" ? data.order : 999,
    links: (data.links as ProjectLink[]) ?? [],
  };
}

async function readFile(slug: string) {
  const raw = await fs.readFile(path.join(CONTENT_DIR, `${slug}.md`), "utf8");
  return matter(raw);
}

export async function getProjects(): Promise<ProjectMeta[]> {
  const files = await fs.readdir(CONTENT_DIR);
  const projects = await Promise.all(
    files
      .filter((f) => f.endsWith(".md"))
      .map(async (f) => {
        const slug = f.replace(/\.md$/, "");
        const { data } = await readFile(slug);
        return toMeta(slug, data);
      }),
  );
  return projects.sort((a, b) => a.order - b.order);
}

export async function getProject(slug: string): Promise<Project | null> {
  try {
    const { data, content } = await readFile(slug);
    const html = String(
      await unified()
        .use(remarkParse)
        .use(remarkGfm)
        .use(remarkRehype)
        .use(rehypeSlug)
        .use(rehypeShiki, {
          themes: { light: "github-light", dark: "github-dark" },
          defaultColor: false,
        })
        .use(rehypeStringify)
        .process(content),
    );
    return { ...toMeta(slug, data), html: prefixUrls(html) };
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw err;
  }
}

export function formatDate(iso: string, style: "year" | "month" = "month") {
  const d = new Date(`${iso}T00:00:00Z`);
  return d.toLocaleDateString("en-CA", {
    year: "numeric",
    ...(style === "month" ? { month: "short" } : {}),
    timeZone: "UTC",
  });
}
