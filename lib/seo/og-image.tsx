import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = "image/png";

/**
 * 1200×630 social card rendered from a title. Brand-only styling (blue
 * gradient, wordmark text) so no external font/image fetch is needed at
 * build time. Used by every opengraph-image.tsx in the app.
 */
export function renderOgImage({ title, eyebrow = "LearnSynaptic" }: { title: string; eyebrow?: string }) {
  const fontSize = title.length > 70 ? 54 : title.length > 45 ? 64 : 76;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #165DFC 0%, #0E46D5 100%)",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 34, fontWeight: 700, letterSpacing: -0.5 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 14,
              background: "#7dd3fc",
              marginRight: 14,
            }}
          />
          {eyebrow}
        </div>
        <div style={{ display: "flex", fontSize, fontWeight: 800, lineHeight: 1.12, letterSpacing: -1.5 }}>{title}</div>
        <div style={{ display: "flex", fontSize: 28, opacity: 0.9 }}>learnsynaptic.com · AI &amp; Tech Training, Pune</div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
