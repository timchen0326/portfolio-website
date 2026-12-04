// The site is served from https://timchen0326.github.io/portfolio-website/,
// so every URL needs this prefix. <Link> and the router add it automatically;
// plain <a>, <img>/<Image> src and Markdown links need withBase().
// If you ever move to a custom domain or a <user>.github.io repo, set this to "".
export const basePath = "/portfolio-website";

export function withBase(path: string) {
  return path.startsWith("/") && !path.startsWith("//") ? `${basePath}${path}` : path;
}
