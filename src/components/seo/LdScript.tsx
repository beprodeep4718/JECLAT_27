/** A schema.org block for search engines */
export function LdScript({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // escape "<" so nothing in the data can close the script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
