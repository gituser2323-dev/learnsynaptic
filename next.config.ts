import type { NextConfig } from "next";

/**
 * RC-1 stabilization — this app previously shipped zero security response
 * headers. This CSP is intentionally not the strictest possible policy:
 * GA4 and Meta Pixel (components/analytics/AnalyticsScripts.tsx) are
 * bootstrapped via inline <Script> blocks with embedded JS, not
 * external-src-only tags, so script-src needs 'unsafe-inline' unless a
 * nonce is threaded through middleware.ts into every page render — a
 * real, larger change this stabilization pass isn't risking without the
 * ability to live-verify every page afterward. Every other directive is
 * scoped to the actual domains this app talks to (verified by grepping
 * every external URL referenced in the codebase), not left wide open.
 */
// React's development build uses eval() to reconstruct call stacks, so `next dev` needs 'unsafe-eval'.
// Production never evals, so the allowance is added in development only.
const DEV_SCRIPT_EVAL = process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : "";

const CSP_DIRECTIVES = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${DEV_SCRIPT_EVAL} https://www.googletagmanager.com https://connect.facebook.net`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://www.google-analytics.com https://www.googletagmanager.com https://www.facebook.com",
  "font-src 'self' data:",
  "connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://www.googletagmanager.com https://graph.facebook.com https://api.emailjs.com",
  // Contact page embeds Google Maps (app/contact/page.tsx) via maps.google.com
  // and www.google.com embed URLs — allow only those origins, not a wildcard.
  "frame-src 'self' https://maps.google.com https://www.google.com",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

/**
 * RC-8 — the Scalar API reference UI (app/api/docs/reference/route.ts)
 * renders its client-side app from a script tag, not an inline bundle,
 * so it needs one additional trusted script origin beyond the base
 * CSP above. Deliberately scoped to ONLY that one route (via this
 * config's own per-`source` header matching, see `headers()` below) —
 * the base CSP every other route gets is untouched. Pinned to the
 * exact @scalar/api-reference version installed in package.json
 * (never an unversioned/"latest" CDN URL) so this route can't silently
 * start executing a different vendor's JS after a future jsdelivr
 * update outside this repo's own dependency-review process. The
 * route itself is `requiredRole: "admin"`-gated (see its own doc
 * comment) — this CSP relaxation alone does not make the page public.
 */
const API_DOCS_CSP_DIRECTIVES = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net",
  "style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net",
  "img-src 'self' data: https:",
  "font-src 'self' data: https://cdn.jsdelivr.net",
  "connect-src 'self'",
  "frame-src 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

/**
 * RC-2 Enterprise Security Hardening — every one of these APIs was
 * grepped for a real caller across app/ and components/ first
 * (`navigator.clipboard`/`requestFullscreen`/`autoplay`/etc.).
 * `clipboard-write` is the Security Settings "copy recovery codes"
 * button (app/admin/(dashboard)/settings/security/page.tsx). `autoplay`
 * is the muted homepage hero video. Both are limited to `self`.
 * Every other directive here
 * denies a capability this app genuinely never uses, closing off real
 * attack surface (a compromised third-party script — GA4/Meta Pixel's
 * own tags are the only ones this app loads at all — gains nothing
 * from these APIs even if it tried) rather than leaving the browser
 * default (usually far more permissive) in place by omission.
 */
const PERMISSIONS_POLICY = [
  "camera=()",
  "microphone=()",
  "geolocation=()",
  "clipboard-write=(self)",
  "payment=()",
  "usb=()",
  "bluetooth=()",
  "midi=()",
  "magnetometer=()",
  "gyroscope=()",
  "accelerometer=()",
  "autoplay=(self)",
  "encrypted-media=()",
  "fullscreen=(self)",
  "picture-in-picture=()",
  "screen-wake-lock=()",
  "sync-xhr=()",
  "interest-cohort=()",
].join(", ");

const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CSP_DIRECTIVES },
  // HTTPS-only in production — harmless in local dev (HTTP requests
  // simply ignore it; the browser only enforces HSTS over HTTPS).
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Redundant with frame-ancestors above for modern browsers, kept for
  // the older browsers that only understand this header.
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: PERMISSIONS_POLICY },
  // RC-2 — isolates this app's own top-level window from a cross-
  // origin popup's own `window.opener` access (the standard "tabnabbing"
  // mitigation), WITHOUT breaking the one real cross-origin popup flow
  // this app has: WhatsApp Embedded Signup's Facebook Login popup
  // (Module 8.5, WhatsAppEmbeddedSignupPanel) — `same-origin` (the
  // stricter variant) blocks that popup's own postMessage-based
  // handshake back to the opener; `same-origin-allow-popups` keeps it
  // working while still isolating from cross-origin popups this app
  // itself didn't open.
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
  // Blocks legacy Flash/Acrobat cross-domain policy file lookups — no
  // functional cost (this app serves neither), real defense-in-depth
  // against an old, still-occasionally-abused vector.
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
  // Minor privacy/metadata hardening — stops the browser from
  // speculatively resolving DNS for every link on a page ahead of a
  // click, a small but real cross-site tracking signal reduction.
  { key: "X-DNS-Prefetch-Control", value: "off" },
];

const nextConfig: NextConfig = {
  // Performance audit (Module 10).
  images: {
    // AVIF first (typically smaller than WebP for the same quality),
    // WebP as the fallback for browsers that support it but not AVIF —
    // next/image negotiates via the request's Accept header. Every
    // *photo* in this app goes through this pipeline (verified: every
    // raw <img> found in a fresh V1 audit — a broken avatar row and two
    // unoptimized video-poster attributes — was converted to <Image>).
    // One deliberate exception remains: HeroSection.tsx's tech-logo
    // marquee uses raw <img> for small (~2-5KB) repeated SVG icons,
    // where next/image's resize/format pipeline has nothing to optimize
    // and would add loader overhead to an infinitely-scrolling list for
    // no benefit.
    formats: ["image/avif", "image/webp"],
  },
  // Removes the `X-Powered-By: Next.js` response header — a few bytes
  // off every response, and one less thing advertising the exact stack.
  poweredByHeader: false,
  async redirects() {
    return [
      {
        // One canonical host: apex → www (permanent / 308). Matches only the
        // literal apex host, so staging/preview hosts are never redirected.
        // Also set this in the Vercel domain settings (see final checklist);
        // this rule is the in-repo safety net.
        source: "/:path*",
        has: [{ type: "host", value: "learnsynaptic.com" }],
        destination: "https://www.learnsynaptic.com/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        // Static assets under /public (logos, gallery photos, SVGs) —
        // unlike /_next/static (Next's own fingerprinted build output,
        // already cached immutably for a year by the framework itself),
        // these are served under their literal filename with no content
        // hash, so an "immutable, 1 year" cache would risk serving stale
        // bytes after a real content update. A day is long enough to
        // meaningfully cut repeat-visit requests without that risk.
        source: "/:path*.:ext(png|jpg|jpeg|webp|avif|svg|gif|ico)",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      {
        // Every route, including API routes — the admin dashboard and
        // JSON APIs deserve the same framing/sniffing protection as the
        // marketing pages.
        source: "/:path*",
        headers: SECURITY_HEADERS,
      },
      {
        // Listed AFTER the blanket rule above so its Content-Security-Policy
        // value wins for this one path (Next.js applies matching header
        // sets in array order; a later entry's value for the same header
        // key overrides an earlier one for the same request) — every
        // other header from SECURITY_HEADERS (HSTS, X-Frame-Options,
        // Permissions-Policy, etc.) still applies here too since only
        // the CSP key is redeclared. See API_DOCS_CSP_DIRECTIVES's own
        // doc comment for why this route alone needs a relaxed script-src.
        source: "/api/docs/:path*",
        headers: [{ key: "Content-Security-Policy", value: API_DOCS_CSP_DIRECTIVES }],
      },
    ];
  },
};

export default nextConfig;
