import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('../../scripts/blog/validate-post.mjs', import.meta.url));

const valid = `---
title: "Prueba de validacion"
description: "Descripcion de prueba lo bastante larga."
pubDate: "2026-12-18"
---

Parrafo de entrada que presenta la historia del dia.

## Tema — Titular de la historia

Contexto breve de la historia con un [enlace de fuente](https://example.com/a).

> **Por qué importa:** una consecuencia practica para el lector.
`;

function withFiles(fn: (dir: string, a: string, b: string) => void) {
	const dir = mkdtempSync(join(tmpdir(), 'validator-cli-'));
	try {
		const a = join(dir, 'a.md');
		const b = join(dir, 'b.md');
		writeFileSync(a, valid);
		fn(dir, a, b);
	} finally {
		rmSync(dir, { recursive: true, force: true });
	}
}

test('CLI validates every file it is given, not only the first one', (t) => {
	withFiles((_dir, a, b) => {
		writeFileSync(b, valid.replace('Contexto breve', 'Notas internas de jokerserver: Contexto breve'));
		const r = spawnSync(process.execPath, [script, '--archive', a, b], { encoding: 'utf8' });
		assert.equal(r.status, 1, 'must fail when any file fails');
		assert.match(r.stdout, /b\.md:\d+: \[[a-z-]+\]/, 'must report the errors of the second file');
		assert.match(r.stdout, /2 artículos, 1 con errores/);
	});
});

test('CLI exits 0 and summarises when every file passes', (t) => {
	withFiles((_dir, a, b) => {
		writeFileSync(b, valid);
		const out = execFileSync(process.execPath, [script, '--archive', a, b], { encoding: 'utf8' });
		assert.match(out, /2 artículos, 0 con errores/);
		assert.doesNotMatch(out, /FALLO/);
	});
});
