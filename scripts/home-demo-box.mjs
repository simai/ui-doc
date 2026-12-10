#!/usr/bin/env node
// The home page holds the place of its demonstration frame (owner C463, part 4).
//
// The home shows /demos/home/showcase/ in a frame that Docara draws from
// :::internal_preview. Docara already gives the frame its final size from the
// first frame of the page; what was missing is anything in that place while the
// frame's document is on its way: an empty white box. The block is Docara's
// markup, so the page's own part is added here, after the build, on the pages
// that hold such a frame (the home of every language):
//
//   - the block is marked data-home-demo;
//   - one small stylesheet in the head fills the block behind the frame with the
//     fill every Framework skeleton uses (--sf-surface-container, core's own
//     sf-placeholder-pulse) and takes the frame's opaque background away, so the
//     fill shows exactly while the frame has painted nothing.
//
// The demonstration sets data-home-demo="drawn" when its document has painted
// (examples/home/showcase/index.js), which ends the pulse behind it. No colour,
// size or radius of its own; no motion under prefers-reduced-motion; the same in
// the dark theme and right to left (the fill is inset on every side).
//
// Usage: node scripts/home-demo-box.mjs [build-dir] (default build_production)

import {existsSync, readdirSync, readFileSync, writeFileSync} from 'node:fs';
import {join, resolve, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const site = resolve(root, process.argv[2] ?? 'build_production');
// The opening tag of an internal preview block whose frame shows a home demonstration.
const BLOCK = /<div data-docara-block="internal-preview"(?![^>]*\bdata-home-demo\b)([^>]*)>(?=<iframe\b[^>]*\bsrc="[^"]*\/demos\/home\/)/gu;
const STYLE = '<style data-home-demo-box>'
  + '[data-home-demo]{position:relative}'
  + '.docara-example-preview[data-home-demo]>iframe{position:relative;background:none}'
  + '[data-home-demo]:not([data-home-demo="drawn"])::before{content:"";position:absolute;inset:0;background:var(--sf-surface-container);animation:sf-placeholder-pulse calc(var(--sf-duration-slow)*3) var(--sf-animation) infinite}'
  + '@media (prefers-reduced-motion:reduce){[data-home-demo]:not([data-home-demo="drawn"])::before{animation:none}}'
  + '</style>';

let files = 0;
let blocks = 0;
for (const entry of readdirSync(site, {withFileTypes: true})) {
  // The home of a language is <language>/index.html.
  const file = join(site, entry.name, 'index.html');
  if (!entry.isDirectory() || !existsSync(file)) continue;
  const html = readFileSync(file, 'utf8');
  if (!html.includes('data-docara-block="internal-preview"')) continue;
  let count = 0;
  let next = html.replace(BLOCK, (tag, rest) => { count++; return `<div data-docara-block="internal-preview" data-home-demo${rest}>`; });
  if (count === 0) continue;
  if (!next.includes('<style data-home-demo-box>')) {
    if (!next.includes('</head>')) throw new Error(`${file}: no </head> to put the home demonstration box style before`);
    next = next.replace('</head>', `${STYLE}</head>`);
  }
  writeFileSync(file, next);
  files++;
  blocks += count;
}
// The home of the source language always holds the demonstration: none found
// means Docara's markup of the block has changed, and the box would be empty again.
if (blocks === 0 && !readdirSync(site, {withFileTypes: true}).some((entry) => entry.isDirectory() && existsSync(join(site, entry.name, 'index.html')) && readFileSync(join(site, entry.name, 'index.html'), 'utf8').includes('data-home-demo-box'))) {
  console.error('home-demo-box: no home demonstration frame found; the markup of the internal preview block has changed');
  process.exit(1);
}
console.log(JSON.stringify({schema: 'ui-doc.home_demo_box.v1', site, files, blocks}, null, 2));
