// Renders a schema.org JSON-LD block. Server component — the structured data
// lands in the raw HTML, which is what search engines and AI crawlers read.
export default function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
