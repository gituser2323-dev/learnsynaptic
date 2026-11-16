#!/usr/bin/env node
/**
 * Validates the JSON-LD on every public page of a running site.
 *   npm run build && npm start &      # then:
 *   node scripts/seo/validate-jsonld.mjs [baseUrl]    (default http://localhost:3000)
 *
 * Checks: valid JSON, @context, every URL on the canonical www host (SITE_URL
 * is read from the site's own sitemap), required fields per type, FAQPage
 * matches the questions rendered on /faq, breadcrumbs are sequential.
 * Exits non-zero on any failure.
 */
const base = (process.argv[2] || "http://localhost:3000").replace(/\/+$/, "");
const failures = [];
let checked = 0;
const fail = (page, msg) => failures.push(`${page}: ${msg}`);

const get = async (path) => (await fetch(base + path)).text();

function blocks(html) {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
}

function urlsIn(node, out = []) {
  if (Array.isArray(node)) node.forEach((n) => urlsIn(n, out));
  else if (node && typeof node === "object") {
    for (const [k, v] of Object.entries(node)) {
      if (["url", "logo", "image", "item", "@id", "sameAs"].includes(k)) [].concat(v).forEach((x) => typeof x === "string" && x.startsWith("http") && out.push([k, x]));
      urlsIn(v, out);
    }
  } else return out;
  return out;
}

const types = (n) => [].concat(n["@type"] ?? []);

function validate(page, node, siteUrl, ctx) {
  const t = types(node);
  if (!node["@context"]) fail(page, `${t} missing @context`);
  for (const [k, u] of urlsIn(node)) {
    if (k === "sameAs") continue;
    if (!u.startsWith(siteUrl)) fail(page, `${t} ${k} not on ${siteUrl}: ${u}`);
  }
  const need = (obj, fields, label) => fields.forEach((f) => { if (obj?.[f] === undefined || obj[f] === "" ) fail(page, `${label} missing ${f}`); });

  if (t.includes("EducationalOrganization")) {
    need(node, ["name", "url", "logo", "description", "email", "address", "sameAs"], "Organization");
    if (!t.includes("LocalBusiness")) fail(page, "Organization should also be LocalBusiness");
    if ([].concat(node.sameAs ?? []).some((s) => s.replace(/\/$/, "") === siteUrl)) fail(page, "sameAs points at the site itself");
    if ([].concat(node.sameAs ?? []).length < 4) fail(page, "sameAs should list 4 social profiles");
    need(node.address, ["addressLocality", "addressRegion", "addressCountry"], "Organization.address");
  }
  if (t.includes("WebSite")) need(node, ["url", "name"], "WebSite");
  if (t.includes("Course")) {
    need(node, ["name", "description", "provider", "hasCourseInstance"], "Course");
    need(node.hasCourseInstance, ["courseMode", "courseWorkload", "location"], "Course.hasCourseInstance");
    if (!/^P(\d+[MW])$/.test(node.hasCourseInstance?.courseWorkload ?? "")) fail(page, "Course duration is not ISO 8601 (P6M/P8W)");
    need(node.provider, ["@id"], "Course.provider");
  }
  if (t.includes("BlogPosting")) {
    need(node, ["headline", "datePublished", "dateModified", "author", "image", "mainEntityOfPage", "publisher"], "BlogPosting");
    if (node.author?.["@type"] !== "Person" || !node.author?.url) fail(page, "BlogPosting.author must be a Person with url");
    if (new Date(node.dateModified) < new Date(node.datePublished)) fail(page, "dateModified is before datePublished");
  }
  if (t.includes("BreadcrumbList")) {
    const items = node.itemListElement ?? [];
    if (!items.length) fail(page, "BreadcrumbList is empty");
    items.forEach((it, i) => { if (it.position !== i + 1) fail(page, "breadcrumb positions not sequential"); need(it, ["name", "item"], "ListItem"); });
  }
  if (t.includes("FAQPage")) {
    const qs = node.mainEntity ?? [];
    if (!qs.length) fail(page, "FAQPage has no questions");
    qs.forEach((q) => need({ ...q, a: q.acceptedAnswer?.text }, ["name", "a"], "Question"));
    if (ctx.renderedFaqCount !== undefined && ctx.renderedFaqCount !== qs.length) fail(page, `FAQPage has ${qs.length} questions but the page renders ${ctx.renderedFaqCount}`);
  }
}

const sitemap = await get("/sitemap.xml");
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const siteUrl = new URL(locs[0]).origin;
const pages = locs.map((l) => new URL(l).pathname);
const required = { "/": ["EducationalOrganization", "WebSite"], "/faq": ["FAQPage", "BreadcrumbList"] };
for (const p of pages) {
  if (p.startsWith("/programs/")) required[p] = ["Course", "BreadcrumbList"];
  if (p.startsWith("/blog/")) required[p] = ["BlogPosting", "BreadcrumbList"];
}

for (const page of pages) {
  const html = await get(page);
  const parsed = [];
  for (const raw of blocks(html)) {
    try { const j = JSON.parse(raw); parsed.push(...(Array.isArray(j) ? j : [j])); } catch { fail(page, "invalid JSON in a JSON-LD block"); }
  }
  const ctx = {};
  if (page === "/faq") ctx.renderedFaqCount = [...html.matchAll(/<button[^>]*\btext-left\b[^>]*aria-expanded="/g)].length;
  parsed.forEach((n) => validate(page, n, siteUrl, ctx));
  const present = parsed.flatMap(types);
  (required[page] ?? []).forEach((t) => { if (!present.includes(t)) fail(page, `missing ${t} JSON-LD`); });
  checked++;
}

console.log(`Checked ${checked} pages on ${base} (canonical ${siteUrl}).`);
if (failures.length) { console.error(`\n${failures.length} problem(s):\n- ` + failures.join("\n- ")); process.exit(1); }
console.log("JSON-LD OK");
