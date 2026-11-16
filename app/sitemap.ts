import type { MetadataRoute } from "next";
import { blogPostModifiedDate, blogPosts } from "@/lib/blog-posts";
import { SITE_URL } from "@/config/site";

/**
 * SEO (Module 10 performance audit) — no sitemap existed anywhere in
 * this codebase before this. Next.js's file convention: this default
 * export is served at /sitemap.xml automatically, no route handler
 * needed. Static routes are hand-listed (this site's page count is
 * small and stable enough that enumerating them is more honest than a
 * filesystem-scanning generator would be — e.g. it can't accidentally
 * include a future non-page file); blog posts are generated from the
 * same lib/blog-posts.ts data app/blog/[slug]/page.tsx's
 * generateStaticParams() already uses, so a new post appears in both
 * automatically.
 */

type ChangeFrequency = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

// lastModified is the date each page's content/metadata last materially
// changed. Update the date here when you edit a page.
// Intentionally NOT listed: /bootcamp, /ai-bootcamp, /ai-generalist,
// /ai-mastermind (campaign landing pages, not part of the site navigation)
// and /register (application form, noindex).
const SEO_UPDATE = "2026-11-16";
const STATIC_ROUTES: { path: string; changeFrequency: ChangeFrequency; priority: number; lastModified: string }[] = [
  { path: "", changeFrequency: "weekly", priority: 1, lastModified: SEO_UPDATE },
  { path: "/about", changeFrequency: "monthly", priority: 0.6, lastModified: SEO_UPDATE },
  { path: "/programs", changeFrequency: "monthly", priority: 0.8, lastModified: SEO_UPDATE },
  { path: "/programs/bootcamp", changeFrequency: "monthly", priority: 0.8, lastModified: SEO_UPDATE },
  { path: "/programs/data-science", changeFrequency: "monthly", priority: 0.8, lastModified: SEO_UPDATE },
  { path: "/programs/full-stack-devops", changeFrequency: "monthly", priority: 0.8, lastModified: SEO_UPDATE },
  { path: "/programs/genai-builder", changeFrequency: "monthly", priority: 0.8, lastModified: SEO_UPDATE },
  { path: "/pricing", changeFrequency: "monthly", priority: 0.7, lastModified: SEO_UPDATE },
  { path: "/placements", changeFrequency: "monthly", priority: 0.6, lastModified: SEO_UPDATE },
  { path: "/testimonials", changeFrequency: "monthly", priority: 0.5, lastModified: SEO_UPDATE },
  { path: "/faq", changeFrequency: "monthly", priority: 0.5, lastModified: SEO_UPDATE },
  { path: "/contact", changeFrequency: "yearly", priority: 0.4, lastModified: SEO_UPDATE },
  { path: "/internship", changeFrequency: "monthly", priority: 0.6, lastModified: "2026-10-01" },
  { path: "/blog", changeFrequency: "weekly", priority: 0.7, lastModified: SEO_UPDATE },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: new Date(route.lastModified),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const blogEntries: MetadataRoute.Sitemap = blogPosts.map((post) => {
    const parsed = blogPostModifiedDate(post);
    return {
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: parsed,
      changeFrequency: "monthly",
      priority: 0.6,
    };
  });

  return [...staticEntries, ...blogEntries];
}
