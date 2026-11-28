#!/usr/bin/env node
// The registry export the docs home hero draws as a galaxy (ui-effects
// `registry-graph`, owner decisions C373-C377): data/registry-graph.json in the
// `simai.registry-graph` version 1 format.
//
// Sources, all of the pinned pair, so the stars follow the repin and no count
// is written by hand (C376, D19):
//   - the pair's dependency graph, contracts/releases/<pair>.graph.json
//     (simai.framework.dependency-graph), read as a git object of the ui
//     repository at the metadata revision simai-framework.lock.json names
//     (runtime.framework_registry.source.commit, the bind commit that wrote it);
//     its nodes are the parts, its relations the links;
//   - contracts/generated/framework-contract-registry.json, the same pair's
//     registry: every utility family is a part even where the graph has no
//     passport for it (the graph lists utilities with a passport only);
//   - the site's own page index, content/<lang>/**.md: a part's `docs` is the
//     path of its page without the language, `langs` the languages that have
//     that page (Russian first, the fallback). Smart pages are found as
//     scripts/build-smart-reference.mjs finds them (config/smart-reference.json);
//     utility pages through scripts/utility-documentation-map.json; components
//     by name, else on their Smart twin's page; the core parts by config/registry-graph.json. A part without a
//     page is a star without a link.
//
// A Smart part is named by its tag, a core part by its graph id (tokens.space,
// never a utility's name), the others by their folder. A utility family the
// map calls non-visual (it publishes no classes) is left out.
//
// A link is [user, used]: the part `user` uses the part `used`, one per pair
// whatever the relation kinds (config `link_kinds`). The core family has no
// links: the effect puts it in the bulge as used by every part.
//
// The ui repository is found beside this project (../ui) or named with
// SIMAI_UI_REPO or DOCARA_SIMAI_UI_ROOT (absolute path to a git checkout).
//
// --check regenerates and fails when data/registry-graph.json differs, when a
// page named in config does not exist, when the graph holds a node type the
// config neither maps nor skips, or when the graph or the registry is of
// another pair than the lock.
//
// Usage: node scripts/build-registry-graph.mjs [--check]
import {execFileSync} from 'node:child_process';
import {existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync} from 'node:fs';
import {dirname, join, relative, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const check = process.argv.includes('--check');
const output = join(root, 'data/registry-graph.json');
const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));
const FAMILIES = ['core', 'utility', 'component', 'smart'];

const problems = [];
const fail = () => {
  for (const problem of problems) console.error(`registry-graph: ${problem}`);
  process.exit(1);
};

// ---- the pair ---------------------------------------------------------------

const lock = readJson(join(root, 'simai-framework.lock.json')).runtime;
const pair = lock.pair_id;
const metadata = lock.framework_registry?.source?.commit;
if (!/^ui-[0-9a-f]{12}$/u.test(pair ?? '') || !/^[0-9a-f]{40}$/u.test(metadata ?? '')) {
  problems.push('simai-framework.lock.json names no pair or no metadata revision');
  fail();
}
const uiRepo = process.env.SIMAI_UI_REPO || process.env.DOCARA_SIMAI_UI_ROOT || resolve(root, '..', 'ui');
const graphPath = `contracts/releases/${pair}.graph.json`;
let graphBytes;
try {
  graphBytes = execFileSync('git', ['-C', uiRepo, 'show', `${metadata}:${graphPath}`], {maxBuffer: 64 << 20});
} catch {
  problems.push(`cannot read ${metadata.slice(0, 12)}:${graphPath} in ${uiRepo} (set SIMAI_UI_REPO to a ui checkout holding the metadata revision)`);
  fail();
}
const graph = JSON.parse(graphBytes.toString('utf8'));
if (graph.schema !== 'simai.framework.dependency-graph' || graph.schema_version !== 1) problems.push(`${graphPath}: not simai.framework.dependency-graph version 1`);
if (graph.release !== pair) problems.push(`${graphPath}: the graph is of ${graph.release}, the lock pins ${pair}`);
const registry = readJson(join(root, 'contracts/generated/framework-contract-registry.json'));
if (registry.compatibility?.id !== pair) problems.push(`contracts/generated/framework-contract-registry.json is of ${registry.compatibility?.id}, the lock pins ${pair}`);
const config = readJson(join(root, 'config/registry-graph.json'));
for (const type of new Set(graph.nodes.map((node) => node.type))) {
  if (!config.families[type] && !config.skip_types[type]) problems.push(`graph node type «${type}» is neither mapped (families) nor skipped (skip_types) in config/registry-graph.json`);
}
for (const family of Object.values(config.families)) {
  if (!FAMILIES.includes(family)) problems.push(`config/registry-graph.json: «${family}» is not a family of the format`);
}
if (problems.length) fail();

// ---- the page index ---------------------------------------------------------

const isDraft = (file) => /^(?:draft:\s*true|status:\s*["']?draft)/miu.test(readFileSync(file, 'utf8'));
const pagesOf = (lang) => {
  const base = join(root, 'content', lang);
  const pages = new Map();
  const walk = (dir) => {
    for (const entry of readdirSync(dir, {withFileTypes: true}).sort((a, b) => a.name.localeCompare(b.name))) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (entry.name.endsWith('.md') && !isDraft(path)) {
        const rel = relative(base, path).split('\\').join('/');
        pages.set(rel.replace(/(?:^|\/)index\.md$/u, '').replace(/\.md$/u, '').replace(/([^/])$/u, '$1/'), rel);
      }
    }
  };
  if (existsSync(base)) walk(base);
  return pages;
};
const langs = Object.keys(readJson(join(root, 'docara.json')).locales).filter((key) => key !== 'missing_page_policy');
const sourceLang = 'ru';
const index = new Map(langs.map((lang) => [lang, pagesOf(lang)]));
const ru = index.get(sourceLang);
const docsPath = (file) => relative(join(root, 'content', sourceLang), file).split('\\').join('/')
  .replace(/(?:^|\/)index\.md$/u, '').replace(/\.md$/u, '').replace(/([^/])$/u, '$1/');

// Pages by file name inside a catalogue (content/ru/<catalogue>/<group>/<name>.md),
// and a group's own page (<catalogue>/<name>/index.md) as a last resort.
const byName = (catalogues) => {
  const names = new Map();
  for (const catalogue of catalogues) {
    const dir = join(root, 'content', sourceLang, catalogue);
    if (!existsSync(dir)) continue;
    for (const group of readdirSync(dir, {withFileTypes: true}).filter((entry) => entry.isDirectory()).sort((a, b) => a.name.localeCompare(b.name))) {
      for (const file of readdirSync(join(dir, group.name)).sort()) {
        if (file.endsWith('.md') && file !== 'index.md' && !names.has(file.slice(0, -3))) names.set(file.slice(0, -3), join(dir, group.name, file));
      }
    }
  }
  return names;
};
const groupPage = (catalogue, name) => {
  const file = join(root, 'content', sourceLang, catalogue, name, 'index.md');
  return existsSync(file) ? file : null;
};
const variants = (names, name) => names.get(name) ?? names.get(name.replace(/s$/u, '')) ?? names.get(`${name}s`) ?? null;

const smartSettings = readJson(join(root, 'config/smart-reference.json'));
const smartNames = byName(['smart', 'sets', 'pro']);
const componentNames = byName(['components']);
const utilityNames = byName(['utilities']);
const utilityMap = readJson(join(root, 'scripts/utility-documentation-map.json'));
const utilityAliases = utilityMap.page_aliases ?? {};

const pageOf = (id, family, name) => {
  if (Object.hasOwn(config.pages, id)) {
    const path = config.pages[id];
    if (!ru.has(path)) problems.push(`config/registry-graph.json: ${id} names ${path}, which is no page of content/${sourceLang}`);
    return ru.has(path) ? path : null;
  }
  let file = null;
  if (family === 'smart') {
    if (Object.hasOwn(smartSettings.skip ?? {}, name)) return null;
    const named = smartSettings.pages?.[name];
    file = named ? join(root, 'content', sourceLang, named) : variants(smartNames, name);
  } else if (family === 'component') {
    file = variants(componentNames, name) ?? groupPage('components', name);
  } else if (family === 'utility') {
    file = utilityNames.get(name) ?? (utilityAliases[name] && utilityNames.get(utilityAliases[name])) ?? groupPage('utilities', name);
  }
  if (!file || !existsSync(file)) return null;
  const path = docsPath(file);
  return ru.has(path) ? path : null;
};

// ---- parts and links --------------------------------------------------------

const parts = new Map();
const suffix = (id) => id.slice(id.indexOf('.') + 1);
for (const node of graph.nodes) {
  const family = config.families[node.type];
  if (!family) continue;
  parts.set(node.id, {id: node.id, family, twin: node.twin ?? null, name: family === 'smart' ? node.tag ?? `sf-${suffix(node.id)}` : family === 'core' ? node.id : suffix(node.id), folder: suffix(node.id)});
}
for (const entry of registry.entries) {
  // A family that publishes no classes (non_visual_families) is no part a page uses.
  if (Object.hasOwn(utilityMap.non_visual_families ?? {}, entry.name)) continue;
  if (entry.kind === 'utility' && !parts.has(entry.id)) parts.set(entry.id, {id: entry.id, family: 'utility', name: entry.name, folder: entry.name});
}
const ordered = [...parts.values()].sort((a, b) => FAMILIES.indexOf(a.family) - FAMILIES.indexOf(b.family) || a.id.localeCompare(b.id));
const position = new Map(ordered.map((part, i) => [part.id, i]));

const nodes = ordered.map((part) => {
  // A component without a page of its own is described on its Smart twin's.
  const twin = part.twin && parts.get(part.twin);
  const docs = pageOf(part.id, part.family, part.folder) ?? (twin ? pageOf(twin.id, twin.family, twin.folder) : null);
  const node = {name: part.name, family: part.family};
  if (docs) Object.assign(node, {docs, langs: langs.filter((lang) => index.get(lang).has(docs))});
  return node;
});
if (problems.length) fail();

const kinds = new Set(config.link_kinds);
const links = new Set();
for (const edge of graph.edges) {
  if (!kinds.has(edge.kind)) continue;
  const user = parts.get(edge.from);
  const used = parts.get(edge.to);
  if (!user || !used || user === used || user.family === 'core' || used.family === 'core') continue;
  links.add(`${position.get(user.id)},${position.get(used.id)}`);
}
const edges = [...links].map((pairText) => pairText.split(',').map(Number)).sort((a, b) => a[0] - b[0] || a[1] - b[1]);

const exportData = {
  schema: 'simai.registry-graph',
  version: 1,
  pair,
  source: {
    graph: `simai/ui@${metadata}:${graphPath}`,
    graph_sha256: createHash('sha256').update(graphBytes).digest('hex'),
  },
  families: FAMILIES,
  nodes,
  edges,
};
const bytes = `${JSON.stringify(exportData)}\n`;
if (bytes.includes('<')) {
  problems.push('the export holds «<»: it is written into a script element as it is');
  fail();
}

const linked = nodes.filter((node) => node.docs).length;
const summary = `${pair}: ${nodes.length} parts (${FAMILIES.map((family) => `${family} ${nodes.filter((node) => node.family === family).length}`).join(', ')}), ${edges.length} links, ${linked} with a page, ${Buffer.byteLength(bytes)} B`;
if (check) {
  const current = existsSync(output) ? readFileSync(output, 'utf8') : null;
  if (current !== bytes) {
    problems.push('data/registry-graph.json is not what the pinned pair and the pages give: run node scripts/build-registry-graph.mjs');
    fail();
  }
  console.log(`registry-graph: ok, ${summary}`);
} else {
  mkdirSync(dirname(output), {recursive: true});
  writeFileSync(output, bytes);
  console.log(`registry-graph: wrote data/registry-graph.json, ${summary}`);
}
