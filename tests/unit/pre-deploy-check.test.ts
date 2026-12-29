import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { rmSync, writeFileSync, mkdtempSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const gate = fileURLToPath(new URL('../../scripts/ci/node-version-gate.sh', import.meta.url));

const SHIM = `#!/usr/bin/env bash
VERSION='%VERSION%'
if [ "$1" = "--version" ]; then
  printf '%s\\n' "$VERSION"
  exit 0
fi
if [ "$1" = "-e" ]; then
  if [ "$(printf '%s\\n22.12.0\\n' "\${VERSION#v}" | sort -V | head -n1)" = "22.12.0" ]; then
    exit 0
  fi
  exit 1
fi
exit 0
`;

function runGate(version: string): { status: number | null; output: string } {
	const dir = mkdtempSync(join(tmpdir(), 'gate-')); // OS temp dir: /tmp/opencode only exists on the dev server
	try {
		writeFileSync(join(dir, 'node'), SHIM.replace('%VERSION%', version), { mode: 0o755 });
		const r = spawnSync('bash', [gate], {
			encoding: 'utf8',
			env: { ...process.env, PATH: `${dir}:${process.env.PATH}` },
		});
		return { status: r.status, output: `${r.stdout}${r.stderr}` };
	} finally {
		rmSync(dir, { recursive: true, force: true });
	}
}

test('node version gate rejects v22.11.9', () => {
	const r = runGate('v22.11.9');
	assert.notEqual(r.status, 0, r.output);
	assert.match(r.output, /Node version incompatible \(required: >= 22\.12\.0\)/);
});

test('node version gate accepts v22.12.0 and v24.0.0', () => {
	for (const version of ['v22.12.0', 'v24.0.0']) {
		const r = runGate(version);
		assert.equal(r.status, 0, `${version}: ${r.output}`);
		assert.match(r.output, /Node version compatible \(>= 22\.12\.0\)/);
	}
});
