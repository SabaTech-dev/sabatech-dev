/**
 * Serializes JSON-LD for embedding in a <script type="application/ld+json"> tag.
 * Escapes `<` as `\u003c` so a title containing `</script>` cannot break out of
 * the tag (security audit: JSON-LD injection).
 */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
