import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/seo/og-image";

export const alt = "Data Science & AI/ML Course in Pune – 5 Months";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({ title: "Data Science & AI/ML Course in Pune – 5 Months", eyebrow: "LearnSynaptic Programs" });
}
