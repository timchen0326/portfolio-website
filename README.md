# Tim Chen — portfolio

Source for [timchen0326.github.io/portfolio-website](https://timchen0326.github.io/portfolio-website/). Built with Next.js (App Router, static export) and Tailwind CSS v4, deployed to GitHub Pages by GitHub Actions.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000/portfolio-website
npm run build   # static site in out/
npm run lint
```

## Add or edit a project

Each project is one Markdown file in `content/projects/`. The file name becomes the URL (`/projects/<file-name>/`).

```markdown
---
title: "Project name"
category: "Engineering"   # Engineering | Work | Machine learning | Statistical modelling | Data analysis
date: "2026-11-30"
summary: "One or two sentences shown on cards and at the top of the page."
tags: ["TypeScript", "Cloudflare Workers"]
featured: true            # show on the home page (first four by order)
order: 1                  # lower comes first
links: [{"label": "Code", "href": "https://github.com/..."}]
---

## Write-up in Markdown

Tables, code blocks with syntax highlighting and images (from `public/`) all work.
```

The build fails with a clear message if a required field is missing or the category is unknown.

## Where things live

| Path | What |
|---|---|
| `src/app/` | Routes: home, `/projects`, `/projects/[slug]`, `/about` |
| `src/components/` | Header, theme toggle, project card and filter |
| `src/lib/site.ts` | Name, links, experience, skills and coursework |
| `src/lib/projects.ts` | Reads and renders the Markdown content |
| `public/` | Photo, resume, report PDFs, figures |

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which lints, builds and publishes `out/` to GitHub Pages. Pull requests get the same lint and build as a check.

One-time setup: in the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.

The site lives under the `/portfolio-website` subpath, set in `src/lib/base-path.ts`. `<Link>` adds it automatically; plain `<a>` tags and image `src` values go through `withBase()`, and root-relative links in Markdown are prefixed at build time. If you move to a custom domain, set `basePath` to `""`.

## Stack

- Next.js 16 with `output: "export"`: every page is pre-rendered HTML
- React 19 `<ViewTransition>` for page-to-page title morphs
- Tailwind CSS v4 with CSS-first `@theme` tokens and `@tailwindcss/typography`
- Shiki for syntax highlighting at build time, in light and dark themes
- CSS scroll-driven reveal animations, respecting reduced motion
- Self-hosted Geist fonts via the `geist` package
