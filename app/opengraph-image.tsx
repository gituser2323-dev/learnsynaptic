import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/seo/og-image";

// Site-wide default social card (used by every page without its own).
export const alt = "LearnSynaptic — AI, Full Stack & Data Science Courses in Pune";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({ title: "AI, Full Stack & Data Science Courses in Pune" });
}
