import assert from 'node:assert/strict';
import { test } from 'node:test';
import { serializeJsonLd } from '../../src/lib/jsonld.ts';

test('serializeJsonLd escapes a closing script tag inside a title', () => {
	const hostile = 'Radar </script><script>alert(1)</script> test';
	const out = serializeJsonLd({ headline: hostile });
	assert.ok(!out.includes('</script'), 'must not contain a closing script tag');
	assert.ok(!out.includes('<'), 'must not contain a raw <');
	assert.equal(JSON.parse(out).headline, hostile, 'must round-trip the original text');
});

test('serializeJsonLd escapes line and paragraph separators', () => {
	const out = serializeJsonLd({ a: 'x\u2028y\u2029z' });
	assert.ok(!out.includes('\u2028') && !out.includes('\u2029'));
	assert.equal(JSON.parse(out).a, 'x\u2028y\u2029z');
});

test('serializeJsonLd serializes undefined as null', () => {
	assert.equal(serializeJsonLd(undefined), 'null');
});
