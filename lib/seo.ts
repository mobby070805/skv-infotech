import type { Metadata } from "next";
import { company } from "./site";

const ogImage = { url: "/og-image.jpg", width: 1200, height: 630, alt: "Bright home office with a laptop and monitor on a desk" };

/** Page metadata with the shared social-sharing image and site name (Next replaces, not merges, openGraph). */
export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: company.name,
      locale: "en_IN",
      title,
      description,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage.url] },
  };
}
