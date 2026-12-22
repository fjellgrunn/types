import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const guard = fileURLToPath(new URL('./check-stable-release.mjs', import.meta.url));
const manifest = JSON.parse(readFileSync('package.json', 'utf8'));
const lock = JSON.parse(readFileSync('package-lock.json', 'utf8'));
const stable = '5.0.0';
const prod = 'node_modules/@fjell/example';

function check(mutate, message) {
  const pkg = { ...manifest, version: stable };
  const copy = structuredClone(lock);
  copy.version = copy.packages[''].version = stable;
  mutate(pkg, copy);
  const cwd = mkdtempSync(join(tmpdir(), 'types-stable-guard-'));
  try {
    writeFileSync(join(cwd, 'package.json'), JSON.stringify(pkg));
    writeFileSync(join(cwd, 'package-lock.json'), JSON.stringify(copy));
    const result = spawnSync(process.execPath, [guard], { cwd, encoding: 'utf8' });
    assert.ifError(result.error);
    if (message) {
      assert.equal(result.status, 1, result.stderr);
      assert.match(result.stderr, message);
    } else {
      assert.equal(result.status, 0, result.stderr);
      assert.match(result.stdout, /production lock verified/);
    }
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
}

function dependency(copy, change) {
  copy.packages[prod] = {
    version: stable,
    resolved: 'https://registry.npmjs.org/@fjell/example/-/example-5.0.0.tgz',
    integrity: `sha512-${Buffer.alloc(64).toString('base64')}`,
    ...change,
  };
}

test('accepts the stable Types lock', () => check(() => {}));
test('accepts a stable registry production resolution', () => check((_, copy) => dependency(copy)));
test('rejects a prerelease manifest', () => check((pkg) => { pkg.version += '-rc.0'; }, /stable manifest version/));
test('rejects a mismatched lock version', () => check((_, copy) => { copy.version += '-rc.0'; }, /top-level lock version/));
test('rejects a mismatched root lock version', () => check((_, copy) => { copy.packages[''].version += '-rc.0'; }, /root lock version/));
test('rejects an RC Fjell spec even when manifest and lock agree', () => check((pkg, copy) => {
  pkg.dependencies = copy.packages[''].dependencies = { '@fjell/example': '5.0.0-rc.0' };
}, /exact stable Fjell version/));
test('rejects a prerelease resolution', () => check((_, copy) => dependency(copy, { version: '5.0.0-rc.0' }), /resolve to a stable version/));
test('rejects a local production resolution', () => check((_, copy) => dependency(copy, { resolved: 'file:../example' }), /official registry/));
test('rejects an unpinned production resolution', () => check((_, copy) => dependency(copy, { integrity: '' }), /integrity pin/));
