import type { Metadata } from "next";
import { SITE_NAME, absoluteUrl } from "@/config/site";

interface PageMetadataInput {
  /**
   * The page's own title, WITHOUT the brand name — the root layout's title
   * template appends " | LearnSynaptic". Keep it ≤ 60 chars including that
   * suffix (i.e. ≤ 48 chars here) where practical.
   */
  title: string;
  description: string;
  /** Path beginning with "/" ("/" for the homepage). Drives canonical + og:url. */
  path: string;
  keywords?: string[];
  openGraphType?: "website" | "article";
  /** Override the og/twitter title (defaults to `${title} | LearnSynaptic`). */
  socialTitle?: string;
  /** Use `title` as-is, without the layout's " | LearnSynaptic" suffix (for titles that would exceed 60 chars). */
  absoluteTitle?: boolean;
  /**
   * Set false on routes that have their own opengraph-image file (programs,
   * blog posts) so that file is used; otherwise the site-wide default card is
   * attached explicitly, since a page's openGraph object replaces the parent's.
   */
  defaultImage?: boolean;
  /** Extra openGraph fields (e.g. publishedTime for articles). */
  openGraphExtra?: Record<string, unknown>;
}

/**
 * Builds the metadata every page needs in one consistent shape:
 * canonical, og:title/description/url/type, and twitter card. og:image
 * comes from the nearest `opengraph-image` file convention (see
 * app/opengraph-image.tsx for the site-wide default).
 *
 * Because a page's `openGraph` object replaces the parent's, og:url and
 * og:title must be set per page — that is what this helper guarantees.
 */
export function pageMetadata({
  title,
  description,
  path,
  keywords,
  openGraphType = "website",
  socialTitle,
  absoluteTitle = false,
  defaultImage = true,
  openGraphExtra,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const ogTitle = socialTitle ?? `${title} | ${SITE_NAME}`;
  const image = defaultImage
    ? [{ url: absoluteUrl("/opengraph-image"), width: 1200, height: 630, alt: "LearnSynaptic" }]
    : undefined;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: url },
    openGraph: {
      type: openGraphType,
      siteName: SITE_NAME,
      locale: "en_IN",
      title: ogTitle,
      description,
      url,
      ...(image ? { images: image } : {}),
      ...openGraphExtra,
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      ...(image ? { images: [image[0].url] } : {}),
    },
  };
}
