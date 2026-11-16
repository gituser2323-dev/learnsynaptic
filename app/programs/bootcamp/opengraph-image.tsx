import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/seo/og-image";

export const alt = "AI Bootcamp for Beginners – 8 Weeks";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({ title: "AI Bootcamp for Beginners – 8 Weeks", eyebrow: "LearnSynaptic Programs" });
}
