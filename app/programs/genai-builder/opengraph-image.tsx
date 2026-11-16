import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/seo/og-image";

export const alt = "GenAI & RAG Course in Pune – 3 Months";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({ title: "GenAI & RAG Course in Pune – 3 Months", eyebrow: "LearnSynaptic Programs" });
}
