#!/usr/bin/env node
// The catalogue of component sets under /ru/sets/, built from the sets index.
//
// contracts/sets/index.json is the index as published (@simai-studio/sets),
// contracts/sets/passports.json what each set's newest release holds (both by
// scripts/sync-sets-index.mjs); config/sets-catalogue.json carries the Russian
// words. This script writes two generated sections:
//   - «## Каталог наборов» in content/ru/sets/index.md: one card per set;
//   - «## Выпуск набора» in content/ru/sets/<set>/index.md: the set's facts.
//
// --check regenerates and compares, and fails when
//   - the passports were not taken from this index (digest), or name another
//     release than the newest one the index lists;
//   - a set of the index has no card, no words or no section, or a card names
//     a set the index does not list;
//   - a page of a set section is not linked from the section's index.
//
// Usage: node scripts/build-sets-catalogue.mjs [--check]
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const check = process.argv.includes('--check');
const content = join(root, 'content/ru');
const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));

const indexBytes = readFileSync(join(root, 'contracts/sets/index.json'));
const index = JSON.parse(indexBytes.toString('utf8'));
const passports = readJson(join(root, 'contracts/sets/passports.json'));
const words = readJson(join(root, 'config/sets-catalogue.json'));

const problems = [];
const changed = [];

if (passports.index_sha256 !== createHash('sha256').update(indexBytes).digest('hex')) {
  problems.push('contracts/sets/passports.json was not taken from contracts/sets/index.json: run scripts/sync-sets-index.mjs');
}

const semver = (version) => version.split('.').map((part) => Number.parseInt(part, 10));
const newer = (a, b) => {
  const [x, y] = [semver(a), semver(b)];
  for (let i = 0; i < 3; i += 1) if (x[i] !== y[i]) return x[i] > y[i];
  return false;
};

const ids = index.sets.map((set) => set.id).sort();
for (const id of ids) {
  const rows = index.releases.filter((row) => row.set === id);
  const latest = rows.reduce((best, row) => (newer(row.version, best.version) ? row : best), rows[0]);
  if (!passports.sets[id]) problems.push(`${id}: no passport in contracts/sets/passports.json`);
  else if (passports.sets[id].release !== latest?.release) problems.push(`${id}: the passport is of ${passports.sets[id].release}, the index's newest is ${latest?.release}`);
  if (!words.sets[id]) problems.push(`${id}: no words in config/sets-catalogue.json`);
  else if (!existsSync(join(content, words.sets[id].section.replace(/^\/ru\//u, ''), 'index.md'))) problems.push(`${id}: no section page at ${words.sets[id].section}`);
}
for (const id of [...Object.keys(passports.sets), ...Object.keys(words.sets)]) {
  if (!ids.includes(id)) problems.push(`${id}: not a set of the index`);
}
if (problems.length) finish();

const code = (text) => `\`${text}\``;
const date = (iso) => iso.split('-').reverse().join('.');
const component = (row) => {
  const status = words.statuses[row.status] ?? row.status;
  return [code(row.element), row.version ?? '', status ? `(${status})` : ''].filter(Boolean).join(' ');
};
const site = (set) => set.docs.replace(/^https:\/\//u, '').replace(/\/$/u, '');
const facts = (set, passport, own) => {
  const lines = [
    `- Версия: **${passport.version}**, выпуск ${code(passport.release)} от ${date(passport.published_on)}, собран над SIMAI Framework ${code(passport.pair)} (ядро ${code(passport.core_runtime)})`,
    `- Компоненты: ${passport.components.map(component).join(', ')}`,
    `- Пакет npm: ${code(set.npm)}, на странице — ${code(`data-sf-sets="${set.id}"`)}`,
    `- Лицензия: ${words.licences[set.licence.class] ?? set.licence.spdx}`,
  ];
  if (passport.requires_sets.length) {
    lines.push(`- Нужен набор: ${passport.requires_sets.map((row) => `${code(row.id)} ${code(row.range)}`).join(', ')}`);
  }
  const links = [];
  if (!own) links.push(`[Раздел набора](${words.sets[set.id].section})`);
  if (words.sets[set.id].site_live) links.push(`[Сайт набора ${site(set)}](${set.docs})`);
  if (links.length) lines.push(`- ${links.join(' · ')}`);
  return lines;
};

// A generated section: from its heading to the next heading of its level or
// higher, the way scripts/build-smart-reference.mjs writes the guide's.
const writeSection = (relative, heading, body) => {
  const path = join(content, relative);
  const current = readFileSync(path, 'utf8');
  const begin = current.indexOf(`\n${heading}\n`);
  if (begin < 0) { problems.push(`${relative}: no "${heading}"`); return; }
  const level = heading.match(/^#+/u)[0].length;
  const after = begin + 1 + heading.length + 1;
  const rest = current.slice(after);
  const match = rest.match(new RegExp(`^#{1,${level}} `, 'mu'));
  const end = match ? after + match.index : current.length;
  const section = [heading, '', ...body].join('\n').replace(/\n+$/u, '');
  const expected = `${current.slice(0, begin + 1)}${section}\n${match ? `\n${current.slice(end)}` : ''}`;
  if (expected === current) return;
  changed.push(relative);
  if (!check) writeFileSync(path, expected);
};

const lead = `Каталог собран из каталога выпусков ${code('@simai-studio/sets')} и паспортов наборов и обновляется вместе с ними: у каждого набора — его самый новый выпуск.`;
const cards = [lead, ''];
for (const id of ids) {
  const set = index.sets.find((row) => row.id === id);
  const passport = passports.sets[id];
  cards.push(':::card', `### ${words.sets[id].name} — ${code(id)}`, '', words.sets[id].purpose, '', ...facts(set, passport, false), ':::', '');
  writeSection(`${words.sets[id].section.replace(/^\/ru\//u, '')}index.md`, '## Выпуск набора',
    [`Сведения собраны из каталога выпусков ${code('@simai-studio/sets')} и паспорта набора.`, '', ...facts(set, passport, true)]);
}
writeSection('sets/index.md', '## Каталог наборов', cards);

// The landing's cards must name every set of the index, and nothing else.
const landing = readFileSync(join(content, 'sets/index.md'), 'utf8');
const carded = [...landing.matchAll(/^### .+ — `([a-z0-9-]+)`$/gmu)].map(([, id]) => id).sort();
if (!check || changed.length === 0) {
  if (JSON.stringify(carded) !== JSON.stringify(ids)) problems.push(`the catalogue lists ${carded.join(', ')}; the index has ${ids.join(', ')}`);
}

// Every page of a set section is linked from the section's index.
for (const id of ids) {
  const dir = join(content, words.sets[id].section.replace(/^\/ru\//u, ''));
  const own = readFileSync(join(dir, 'index.md'), 'utf8');
  for (const file of readdirSync(dir)) {
    if (!file.endsWith('.md') || file === 'index.md') continue;
    const href = `${words.sets[id].section}${file.slice(0, -3)}/`;
    if (!own.includes(`](${href})`)) problems.push(`${words.sets[id].section}index.md does not link ${href}`);
  }
}

if (check && changed.length) problems.push(...changed.map((page) => `${page} is out of date: run scripts/build-sets-catalogue.mjs`));
finish();

function finish() {
  if (problems.length) {
    for (const problem of problems) process.stderr.write(`${problem}\n`);
    process.exit(1);
  }
  process.stdout.write(check
    ? `the sets catalogue lists every set of the index (${ids.length}: ${ids.join(', ')})\n`
    : `${changed.length} file(s) written; ${ids.length} sets\n`);
  process.exit(0);
}
