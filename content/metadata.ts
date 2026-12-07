import type { Metadata } from "next";
import { site } from "./site";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const pageTitle = path === "/" ? `${site.name} | ${site.tagline}` : title;

  return {
    title: pageTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: path === "/" ? pageTitle : `${title} | ${site.name}`,
      description,
      url: path,
      locale: "en_US",
      images: [{ url: "/images/social-card.jpg", width: 1200, height: 630, alt: "Remain. Fruit that remains." }],
    },
    twitter: { card: "summary_large_image" },
  };
}
