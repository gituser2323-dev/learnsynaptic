/**
 * Single source of truth for site-wide identity: the canonical origin,
 * brand/contact facts used in structured data, social profiles, and the
 * placement-rate claim. Import from here instead of repeating literals.
 */

/**
 * The canonical production origin. The site serves on the `www` host, so
 * every canonical, og:url, sitemap <loc>, robots Sitemap line and JSON-LD
 * URL derives from this. Override with NEXT_PUBLIC_SITE_URL (e.g. for
 * staging/preview deployments). Trailing slashes are stripped so
 * `${SITE_URL}${path}` is always well-formed.
 *
 * NEXT_PUBLIC_ (not server-only) since metadataBase and JSON-LD are
 * rendered into the HTML response, not a secret.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.learnsynaptic.com").replace(/\/+$/, "");

/** Absolute URL for a site path ("/faq" → "https://www.learnsynaptic.com/faq"). */
export function absoluteUrl(path = ""): string {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export const SITE_NAME = "LearnSynaptic";
export const SITE_LOGO_PATH = "/logo.png";
export const SITE_LOGO_URL = absoluteUrl(SITE_LOGO_PATH);
export const SITE_EMAIL = "hello@learnsynaptic.com";
// Same number the footer already publishes as a tel: link.
export const SITE_PHONE = "+919119421273";

export const SITE_ADDRESS = {
  streetAddress: "Kothrud",
  addressLocality: "Pune",
  addressRegion: "Maharashtra",
  addressCountry: "IN",
} as const;

export const SOCIAL_LINKS = [
  "https://linkedin.com/company/learnsynaptic",
  "https://instagram.com/learnsynaptic",
  "https://youtube.com/@learnsynaptic",
  "https://twitter.com/learnsynaptic",
] as const;

/** The site-wide placement claim. Every meta description, page and JSON-LD block reads this. */
// TODO(owner): confirm the final, verifiable placement percentage. The code
// previously said 85% (homepage/program meta), 90% (/placements, FAQ) and 75%
// (homepage stat cards). This is the single place to change it.
export const PLACEMENT_RATE_PERCENT = 85;
export const PLACEMENT_RATE = `${PLACEMENT_RATE_PERCENT}%`;
