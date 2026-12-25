import type { Metadata } from "next";
import { site } from "./site";

const image = {
  url: `${site.url}/images/og.png`,
  width: 1200,
  height: 630,
  alt: `${site.name}, ${site.role.toLowerCase()}`,
};

// Next.js replaces the whole openGraph object when a page sets its own, so every
// page builds its full set of link-preview tags here. `path` needs both slashes.
export function pageMetadata(title: string, description: string, path: string): Metadata {
  const shareTitle = title === site.name ? title : `${title} — ${site.name}`;
  return {
    title,
    description,
    openGraph: {
      title: shareTitle,
      description,
      url: `${site.url}${path}`,
      siteName: site.name,
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: [image] },
  };
}
