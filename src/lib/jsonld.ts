// Serializes a value for embedding inside <script type="application/ld+json">.
// "<" is escaped so that a title containing "</script>" cannot close the element
// and inject markup; JSON.parse reads \u003c back as "<".
export function serializeJsonLd(value: unknown): string {
	return JSON.stringify(value ?? null)
		.replace(/</g, '\\u003c')
		.replace(/\u2028/g, '\\u2028')
		.replace(/\u2029/g, '\\u2029');
}
