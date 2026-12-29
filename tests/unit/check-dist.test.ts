import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

import {
  countElement,
  createStaticServer,
  extractJsonLd,
  internalLinksFromHtml,
  resolveDistPath,
  robotsSitemapUrl,
  runChecks,
  xmlLocs,
} from '../../scripts/ci/check-dist.mjs';

describe('internalLinksFromHtml', () => {
  it('returns an empty array when the HTML has no links', () => {
    assert.deepEqual(internalLinksFromHtml('<p>no links here</p>'), []);
  });

  it('extracts unique root-relative links in document order', () => {
    const html = `
      <nav><a href="/">Home</a><a href="/security">Security</a></nav>
      <footer><a href="/security">Security again</a><a href="/blog">Blog</a></footer>
    `;
    assert.deepEqual(internalLinksFromHtml(html), ['/', '/security', '/blog']);
  });

  it('ignores external, protocol-relative, mailto and anchor-only links', () => {
    const html = `
      <a href="https://example.com">external</a>
      <a href="//cdn.example.com/a.css">protocol relative</a>
      <a href="mailto:hi@example.com">mail</a>
      <a href="#section">anchor</a>
      <a href="/only-internal">internal</a>
    `;
    assert.deepEqual(internalLinksFromHtml(html), ['/only-internal']);
  });

  it('strips query strings and fragments from internal links', () => {
    const html = '<a href="/blog?utm=x#top">post</a>';
    assert.deepEqual(internalLinksFromHtml(html), ['/blog']);
  });
});

describe('resolveDistPath', () => {
  const root = '/tmp/dist-root';

  it('maps the root route to dist/index.html', () => {
    assert.equal(resolveDistPath(root, '/'), path.join(root, 'index.html'));
  });

  it('maps an extension-less route to its directory index with or without trailing slash', () => {
    assert.equal(resolveDistPath(root, '/security'), path.join(root, 'security', 'index.html'));
    assert.equal(resolveDistPath(root, '/security/'), path.join(root, 'security', 'index.html'));
  });

  it('keeps file routes with an extension as-is', () => {
    assert.equal(resolveDistPath(root, '/blog/rss.xml'), path.join(root, 'blog', 'rss.xml'));
  });

  it('returns null for traversal attempts outside the dist root', () => {
    assert.equal(resolveDistPath(root, '/../../etc/passwd'), null);
  });
});

describe('extractJsonLd', () => {
  it('parses a single JSON-LD block', () => {
    const html = '<html><head><script type="application/ld+json">{"@type":"Organization","name":"SabaTech"}</script></head></html>';
    assert.deepEqual(extractJsonLd(html), [{ '@type': 'Organization', name: 'SabaTech' }]);
  });

  it('parses multiple blocks and array payloads', () => {
    const html = [
      '<script type="application/ld+json">[{"@type":"A"},{"@type":"B"}]</script>',
      '<script type="application/ld+json">{"@type":"C"}</script>',
    ].join('');
    assert.deepEqual(extractJsonLd(html), [[{ '@type': 'A' }, { '@type': 'B' }], { '@type': 'C' }]);
  });

  it('throws a SyntaxError on malformed JSON-LD', () => {
    const html = '<script type="application/ld+json">{not json}</script>';
    assert.throws(() => extractJsonLd(html), SyntaxError);
  });
});

describe('countElement', () => {
  it('counts exactly one h1', () => {
    const html = '<h1>Title</h1><p>text</p><h2>Sub</h2>';
    assert.equal(countElement(html, 'h1'), 1);
  });

  it('counts multiple h1 elements', () => {
    const html = '<h1>One</h1><h1 class="x">Two</h1>';
    assert.equal(countElement(html, 'h1'), 2);
  });

  it('does not count partial matches like h10 or header', () => {
    const html = '<h10>not an h1</h10><header>page header</header>';
    assert.equal(countElement(html, 'h1'), 0);
  });
});

describe('xmlLocs', () => {
  it('extracts every <loc> entry from a sitemap document', () => {
    const xml = `
      <urlset>
        <url><loc>https://sabatech.dev/</loc></url>
        <url><loc>https://sabatech.dev/security</loc></url>
      </urlset>
    `;
    assert.deepEqual(xmlLocs(xml), ['https://sabatech.dev/', 'https://sabatech.dev/security']);
  });

  it('returns an empty array when there are no <loc> entries', () => {
    assert.deepEqual(xmlLocs('<empty/>'), []);
  });
});

describe('robotsSitemapUrl', () => {
  it('returns the declared Sitemap URL', () => {
    const robots = 'User-agent: *\nAllow: /\n\nSitemap: https://sabatech.dev/sitemap-index.xml\n';
    assert.equal(robotsSitemapUrl(robots), 'https://sabatech.dev/sitemap-index.xml');
  });

  it('returns null when no Sitemap is declared', () => {
    assert.equal(robotsSitemapUrl('User-agent: *\nAllow: /\n'), null);
  });
});

describe('createStaticServer', () => {
  let fixtureRoot: string;
  let server: ReturnType<typeof createStaticServer>;
  let baseUrl: string;

  before(async () => {
    fixtureRoot = await mkdtemp(path.join(tmpdir(), 'check-dist-server-'));
    await mkdir(path.join(fixtureRoot, 'security'), { recursive: true });
    await writeFile(path.join(fixtureRoot, 'index.html'), '<h1>home</h1>');
    await writeFile(path.join(fixtureRoot, 'security', 'index.html'), '<h1>security</h1>');

    server = createStaticServer(fixtureRoot);
    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
    const address = server.address();
    assert.ok(address && typeof address === 'object');
    baseUrl = `http://127.0.0.1:${address.port}`;
  });

  after(async () => {
    await new Promise<void>((resolve, reject) => server.close((err) => (err ? reject(err) : resolve())));
    await rm(fixtureRoot, { recursive: true, force: true });
  });

  it('serves index.html for the root route as text/html', async () => {
    const res = await fetch(`${baseUrl}/`);
    assert.equal(res.status, 200);
    assert.ok((res.headers.get('content-type') ?? '').startsWith('text/html'));
    assert.match(await res.text(), /<h1>home<\/h1>/);
  });

  it('serves a nested directory index with and without trailing slash', async () => {
    for (const route of ['/security', '/security/']) {
      const res = await fetch(`${baseUrl}${route}`);
      assert.equal(res.status, 200);
      assert.match(await res.text(), /<h1>security<\/h1>/);
    }
  });

  it('returns 404 for missing files', async () => {
    const res = await fetch(`${baseUrl}/nope.html`);
    assert.equal(res.status, 404);
  });

  it('blocks path traversal outside the fixture root', async () => {
    const res = await fetch(`${baseUrl}/..%2F..%2Fetc%2Fpasswd`);
    assert.ok(res.status === 404 || res.status === 400);
  });

  it('serves dist/404.html with status 404 for an unknown route', async () => {
    const with404 = await mkdtemp(path.join(tmpdir(), 'check-dist-404-'));
    try {
      await writeFile(path.join(with404, '404.html'), '<h1>Page not found</h1><a href="/">Home</a>');
      const server404 = createStaticServer(with404);
      await new Promise<void>((resolve) => server404.listen(0, '127.0.0.1', resolve));
      const address = server404.address();
      assert.ok(address && typeof address === 'object');
      try {
        const res = await fetch(`http://127.0.0.1:${address.port}/does-not-exist`);
        assert.equal(res.status, 404);
        assert.match(await res.text(), /<h1>Page not found<\/h1>/);
      } finally {
        await new Promise<void>((resolve) => server404.close(() => resolve()));
      }
    } finally {
      await rm(with404, { recursive: true, force: true });
    }
  });
});

describe('runChecks 404 gate', () => {
  it('requires 404.html in dist', async () => {
    const fixture = await mkdtemp(path.join(tmpdir(), 'check-dist-gate-'));
    try {
      await writeFile(path.join(fixture, 'index.html'), '<h1>home</h1>');
      await writeFile(path.join(fixture, 'sitemap-index.xml'), '<sitemapindex></sitemapindex>');
      await writeFile(path.join(fixture, 'robots.txt'), 'User-agent: *\nSitemap: https://www.sabatech.dev/sitemap-index.xml\n');
      await writeFile(path.join(fixture, '_headers'), '');
      const failures = await runChecks(fixture);
      assert.ok(
        failures.some((f) => f.includes('404.html')),
        `expected a 404.html gate failure, got: ${failures.join('; ')}`,
      );
    } finally {
      await rm(fixture, { recursive: true, force: true });
    }
  });
});
