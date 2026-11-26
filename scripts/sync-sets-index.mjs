#!/usr/bin/env node
// Take the component sets index into the site: the catalogue under /ru/sets/
// is built from it (scripts/build-sets-catalogue.mjs).
//
// The index (@simai-studio/sets, ui-control control/sets/index.json) is the
// ledger of every released set version and the SIMAI Framework pair it runs
// over. It names each set and its releases, not what a set holds, so the
// components come from each set's passport (package/set.json) at the source
// revision of its newest release, read from git objects of the set
// repositories beside this project (../ui-<set>, or SIMAI_SET_REPO_<ID>).
//
// Writes, never by hand:
//   contracts/sets/index.json      the index, byte for byte;
//   contracts/sets/passports.json  per set: the newest release and its components.
//
// Usage: node scripts/sync-sets-index.mjs --index=/absolute/index.json [--repos=/absolute/parent]
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const option = (name) => process.argv.slice(2).find((arg) => arg.startsWith(`--${name}=`))?.slice(name.length + 3) ?? null;
const indexPath = option('index');
const repos = option('repos') ?? resolve(root, '..');
if (!indexPath || !existsSync(indexPath)) {
  console.error('Usage: node scripts/sync-sets-index.mjs --index=/absolute/index.json [--repos=/absolute/parent]');
  process.exit(2);
}

const bytes = readFileSync(indexPath);
const index = JSON.parse(bytes.toString('utf8'));
if (index.schema !== 'simai.framework.set-index' || index.schema_version !== 1) {
  console.error(`${indexPath}: not a simai.framework.set-index v1`);
  process.exit(2);
}

const semver = (version) => version.split('.').map((part) => Number.parseInt(part, 10));
const newer = (a, b) => {
  const [x, y] = [semver(a), semver(b)];
  for (let i = 0; i < 3; i += 1) if (x[i] !== y[i]) return x[i] > y[i];
  return false;
};
const show = (repo, revision, path) => execFileSync(
  'git', ['-C', repo, 'show', `${revision}:${path}`], { encoding: 'utf8', maxBuffer: 64 << 20, stdio: ['ignore', 'pipe', 'pipe'] },
);
const tryShow = (repo, revision, path) => {
  try { return show(repo, revision, path); } catch { return null; }
};

const sets = {};
for (const set of index.sets) {
  const rows = index.releases.filter((row) => row.set === set.id);
  if (rows.length === 0) {
    console.error(`${set.id}: no release in the index`);
    process.exit(1);
  }
  const latest = rows.reduce((best, row) => (newer(row.version, best.version) ? row : best));
  const repoName = set.repository.split('/')[1];
  const repo = process.env[`SIMAI_SET_REPO_${set.id.toUpperCase().replace(/-/gu, '_')}`] || join(repos, repoName);
  if (!existsSync(join(repo, '.git'))) {
    console.error(`${set.id}: no git checkout of ${set.repository} at ${repo}`);
    process.exit(2);
  }
  const passport = JSON.parse(show(repo, latest.source_revision, 'package/set.json'));
  if (passport.id !== set.id) {
    console.error(`${set.id}: the passport at ${latest.source_revision} names ${passport.id}`);
    process.exit(1);
  }
  const components = passport.components.map((component) => {
    const manifest = tryShow(repo, latest.source_revision, `package/src/smart/${component.folder}/smart.manifest.json`);
    const version = manifest ? JSON.parse(manifest).version ?? null : null;
    return { element: component.element, status: component.status, version };
  });
  sets[set.id] = {
    release: latest.release,
    version: latest.version,
    source_revision: latest.source_revision,
    pair: latest.framework.pair,
    core_runtime: latest.framework.core_runtime,
    requires_sets: latest.requires_sets,
    published_on: latest.published_on,
    components,
  };
}

const out = join(root, 'contracts/sets');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'index.json'), bytes);
const passports = {
  schema: 'ui-doc.sets-passports.v1',
  index_sha256: createHash('sha256').update(bytes).digest('hex'),
  sets,
};
writeFileSync(join(out, 'passports.json'), `${JSON.stringify(passports, null, 2)}\n`);
process.stdout.write(`${Object.keys(sets).length} sets, ${index.releases.length} releases: ${Object.entries(sets).map(([id, row]) => `${id} ${row.version}`).join(', ')}\n`);
