import {
  SITE_ADDRESS,
  SITE_EMAIL,
  SITE_LOGO_URL,
  SITE_NAME,
  SITE_PHONE,
  SITE_URL,
  SOCIAL_LINKS,
  absoluteUrl,
} from "@/config/site";

type Json = Record<string, unknown>;

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Reference to the organization node, for `provider` / `publisher` fields. */
export const organizationRef = { "@id": ORGANIZATION_ID };

export function organizationSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: SITE_LOGO_URL,
    image: SITE_LOGO_URL,
    description:
      "LearnSynaptic is a Pune-based training academy for AI, GenAI, Full Stack, DevOps and Data Science, with live project-based programs for students and professionals across India.",
    email: SITE_EMAIL,
    ...(SITE_PHONE ? { telephone: SITE_PHONE } : {}),
    address: { "@type": "PostalAddress", ...SITE_ADDRESS },
    areaServed: "IN",
    sameAs: [...SOCIAL_LINKS],
  };
}

export function websiteSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: "en-IN",
    publisher: organizationRef,
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function courseSchema(course: {
  name: string;
  description: string;
  path: string;
  /** ISO 8601 duration, e.g. "P6M", "P8W". */
  duration: string;
}): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.name,
    description: course.description,
    url: absoluteUrl(course.path),
    provider: { "@type": "EducationalOrganization", "@id": ORGANIZATION_ID, name: SITE_NAME, url: SITE_URL },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: ["onsite", "online"],
      courseWorkload: course.duration,
      location: {
        "@type": "Place",
        name: `${SITE_NAME}, Pune`,
        address: { "@type": "PostalAddress", ...SITE_ADDRESS },
      },
    },
  };
}

export function faqSchema(items: { q: string; a: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function blogPostingSchema(post: {
  title: string;
  description: string;
  slug: string;
  datePublished: string;
  dateModified: string;
  keywords?: string[];
}): Json {
  const url = absoluteUrl(`/blog/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    image: [`${url}/opengraph-image`],
    author: { "@type": "Person", name: "Pratik Sabale", url: absoluteUrl("/about") },
    publisher: { "@type": "Organization", "@id": ORGANIZATION_ID, name: SITE_NAME, logo: { "@type": "ImageObject", url: SITE_LOGO_URL } },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    ...(post.keywords?.length ? { keywords: post.keywords.join(", ") } : {}),
  };
}
