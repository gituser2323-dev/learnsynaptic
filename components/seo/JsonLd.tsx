/**
 * Renders one or more schema.org JSON-LD objects as a script tag.
 * Server-safe (no hooks). `<` is escaped so a string containing
 * "</script>" can never break out of the tag.
 */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
