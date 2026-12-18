import { test } from 'node:test';
import assert from 'node:assert/strict';

import { serializeJsonLd } from '../../src/lib/jsonld.ts';

test('json-ld serialization escapes < so </script> cannot break out', () => {
  const hostile = '</script><script>alert(1)</script>';
  const out = serializeJsonLd({ '@type': 'Blog', name: hostile }) as string;
  assert.ok(!out.includes('</script>'), `breakout survived: ${out}`);
  assert.ok(!/<script/i.test(out));
});

test('json-ld serialization output stays valid JSON with the original data', () => {
  const data = { '@type': 'Blog', name: 'a<b', url: 'https://www.sabatech.dev/blog' };
  const out = serializeJsonLd(data) as string;
  assert.equal((JSON.parse(out) as Record<string, string>).name, 'a<b');
});
