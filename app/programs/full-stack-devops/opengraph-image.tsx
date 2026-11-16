import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/seo/og-image";

export const alt = "AI Full Stack + DevOps Course in Pune (6 Months)";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({ title: "AI Full Stack + DevOps Course in Pune (6 Months)", eyebrow: "LearnSynaptic Programs" });
}
