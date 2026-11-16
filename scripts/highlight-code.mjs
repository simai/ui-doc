#!/usr/bin/env node
// Colour the code blocks of a built site with Shiki, in the Framework's
// highlight palette.
//
// The Framework's Highlight component colours code in the browser with
// highlight.js, whose grammars mark fewer things than VS Code's (no function
// calls, properties or parameters in JavaScript; coarser HTML). Shiki reads
// the TextMate grammars VS Code uses, so the site splits its code into tokens
// at build time. The colours are not Shiki's: code takes the Framework's
// highlight palette (owner decision C186), so every token is written as a
// class naming its role, and one small sheet points each class at the role's
// variable. Light and dark come from the Framework's variables; a block holds
// no colour of its own. A block coloured here carries `data-highlighted`,
// which the Highlight component skips.
//
// Token scopes → Framework roles (the roles highlight.js classes take in the
// Framework's Highlight theme, so a block reads the same either way). The
// most specific scope wins, as in a VS Code theme:
//
//   class        role (--sf-highlight-*)  scopes
//   hl-k         keyword                  keyword, storage, keyword.control, variable.language
//                                         (this, super), word operators (new, typeof, in, of),
//                                         entity.name.type / support.type (TS types, as hljs type),
//                                         keyword.other.important (!important), at-rules
//   hl-s         string                   string, string.regexp, punctuation.definition.string,
//                                         HTML/CSS attribute values in quotes
//   hl-c         comment                  comment, punctuation.definition.comment,
//                                         markup.inline.raw (Markdown code, as hljs code)
//   hl-t         title                    entity.name.function, support.function (calls and
//                                         definitions), entity.name.class / type.class,
//                                         entity.other.inherited-class
//   hl-g         tag                      entity.name.tag (HTML, CSS type selectors),
//                                         pseudo-classes and pseudo-elements, markup.quote
//   hl-a         attribute                entity.other.attribute-name (HTML attributes, CSS
//                                         .class and #id selectors), support.type.property-name
//                                         (CSS properties, JSON keys), meta.object-literal.key and
//                                         object labels,
//                                         variable.other.property (a.b), constant.numeric and
//                                         CSS units, constant.language (true, null), constants,
//                                         CSS custom properties (--name), PHP/shell variables,
//                                         YAML keys
//   hl-b         built-in                 support.class, support.variable (document, console),
//                                         support.constant (CSS keyword values, colour names),
//                                         CSS functions (var(), calc()), shell commands,
//                                         escapes and HTML entities
//   hl-p         punctuation              punctuation (brackets, separators, tag angles),
//                                         symbolic operators (= + => && :)
//   hl-h         section (bold)           markup.heading, entity.name.section
//   hl-l         bullet                   markup.list bullets
//   hl-i / hl-d  addition / deletion      markup.inserted / markup.deleted (with their plates)
//   hl-em        text, italic             markup.italic
//   hl-strong    text, bold               markup.bold
//   (none)       text                     everything else: plain names, variables, text
//
// The palette has no role of its own for numbers or properties; they take
// attribute, as highlight.js numbers and attributes do in the Framework.
//
// Usage: node scripts/highlight-code.mjs [build-dir] (default build_production)

import {existsSync, readdirSync, readFileSync, writeFileSync} from 'node:fs';
import {join, resolve, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHighlighter} from 'shiki';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const site = resolve(root, process.argv[2] ?? 'build_production');

// Docara's language names → Shiki's; a language not here stays plain.
const LANGUAGES = {
  html: 'html', xhtml: 'html', css: 'css', scss: 'scss', js: 'javascript', javascript: 'javascript',
  mjs: 'javascript', ts: 'typescript', typescript: 'typescript', json: 'json', php: 'php',
  markdown: 'markdown', md: 'markdown', shell: 'shellscript', bash: 'shellscript', sh: 'shellscript',
  yaml: 'yaml', yml: 'yaml', xml: 'xml', sql: 'sql',
};

// Role → [class, Framework variable, extra declarations]. The variable is read
// through the code surface's place hook (--sf-highlight--<role>), which the
// Framework sets on `.sf-code-surface` so code on a fill or a strong colour
// takes that place's ink; elsewhere the role itself.
const ROLES = {
  keyword: ['hl-k', 'keyword'],
  string: ['hl-s', 'string'],
  comment: ['hl-c', 'comment'],
  title: ['hl-t', 'title'],
  tag: ['hl-g', 'tag'],
  attribute: ['hl-a', 'attribute'],
  builtIn: ['hl-b', 'built-in'],
  punctuation: ['hl-p', 'punctuation'],
  section: ['hl-h', 'section', 'font-weight:var(--sf-font-weight-bold)'],
  bullet: ['hl-l', 'bullet'],
  addition: ['hl-i', 'addition', 'background-color:var(--sf-highlight-addition-background)'],
  deletion: ['hl-d', 'deletion', 'background-color:var(--sf-highlight-deletion-background)'],
  emphasis: ['hl-em', 'text', 'font-style:italic'],
  strong: ['hl-strong', 'text', 'font-weight:var(--sf-font-weight-bold)'],
};
const SCOPES = {
  comment: ['comment', 'punctuation.definition.comment', 'string.comment', 'markup.inline.raw'],
  keyword: [
    'keyword', 'storage', 'storage.type', 'storage.modifier', 'variable.language',
    'keyword.operator.new', 'keyword.operator.expression', 'keyword.operator.word',
    'keyword.operator.logical.python', 'entity.name.type', 'support.type', 'keyword.other.important',
    'keyword.control.at-rule', 'punctuation.definition.keyword', 'storage.type.function.arrow',
  ],
  string: [
    'string', 'string.regexp', 'punctuation.definition.string', 'string.quoted', 'string.template',
    'string.unquoted.plain.out.yaml', 'meta.attribute-selector.css string',
  ],
  title: [
    'entity.name.function', 'support.function', 'meta.function-call entity.name.function',
    'entity.name.class', 'entity.name.type.class', 'entity.other.inherited-class',
  ],
  tag: [
    'entity.name.tag', 'entity.other.attribute-name.pseudo-class', 'entity.other.attribute-name.pseudo-element',
    'markup.quote',
  ],
  attribute: [
    'entity.other.attribute-name', 'support.type.property-name', 'meta.object-literal.key',
    'variable.other.property', 'variable.other.object.property', 'support.variable.property',
    'entity.name.label', 'constant.numeric', 'keyword.other.unit', 'constant.language', 'constant.other',
    'constant.other.color', 'variable.css', 'variable.argument.css', 'variable.scss', 'variable.other.php',
    'punctuation.definition.variable', 'variable.other.normal.shell', 'variable.other.positional.shell',
    'variable.other.special.shell', 'entity.name.tag.yaml', 'meta.tag.metadata.doctype entity.name.tag',
  ],
  builtIn: [
    'support.class', 'support.variable', 'support.constant', 'support.function.misc.css',
    'support.function.transform.css', 'support.function.gradient.css', 'support.function.url.css',
    'entity.name.command', 'support.function.builtin.shell', 'constant.character', 'constant.character.escape',
    'constant.character.entity',
  ],
  punctuation: [
    'punctuation', 'meta.brace', 'keyword.operator', 'punctuation.definition.tag',
    'punctuation.separator', 'punctuation.terminator', 'punctuation.section', 'punctuation.accessor',
  ],
  section: ['markup.heading', 'entity.name.section', 'markup.heading punctuation.definition.heading'],
  bullet: ['markup.list punctuation.definition.list.begin', 'punctuation.definition.list.begin'],
  addition: ['markup.inserted'],
  deletion: ['markup.deleted'],
  emphasis: ['markup.italic'],
  strong: ['markup.bold'],
};
// The theme Shiki resolves scopes with: each role gets a stand-in colour that
// is never written to a page, only read back as the role.
const PLAIN = '#000000';
const marker = (index) => `#0000${(index + 1).toString(16).padStart(2, '0')}`;
const roleNames = Object.keys(ROLES);
const roleOf = new Map(roleNames.map((name, index) => [marker(index).toUpperCase(), name]));
const THEME = {
  name: 'sf-highlight-roles',
  type: 'light',
  fg: PLAIN,
  bg: '#ffffff',
  settings: [
    {settings: {foreground: PLAIN, background: '#ffffff'}},
    ...roleNames.map((name, index) => ({scope: SCOPES[name], settings: {foreground: marker(index)}})),
  ],
};
const variable = (role) => `var(--sf-highlight--${role},var(--sf-highlight-${role}))`;
const STYLE = '<style data-docara-shiki>'
  + `.source code[data-docara-shiki]{color:var(--sf-highlight--text,var(--sf-highlight-text,var(--sf-on-surface)))}`
  + Object.values(ROLES)
    .map(([name, role, extra]) => `[data-docara-shiki] .${name}{color:${variable(role)}${extra ? `;${extra}` : ''}}`)
    .join('')
  + '</style>';
const BLOCK = /(<pre class="docara-code-scroll[^"]*"><code)([^>]*)>([\s\S]*?)(<\/code><\/pre>)/gu;

const highlighter = await createHighlighter({themes: [THEME], langs: [...new Set(Object.values(LANGUAGES))]});

const decode = (text) => text
  .replace(/&lt;/gu, '<').replace(/&gt;/gu, '>').replace(/&quot;/gu, '"').replace(/&#0?39;|&apos;/gu, "'")
  .replace(/&#x([0-9a-f]+);/giu, (_, hex) => String.fromCodePoint(Number.parseInt(hex, 16)))
  .replace(/&#([0-9]+);/gu, (_, dec) => String.fromCodePoint(Number(dec)))
  .replace(/&amp;/gu, '&');
const escape = (text) => text.replace(/&/gu, '&amp;').replace(/</gu, '&lt;').replace(/>/gu, '&gt;');

// A token in no role is plain text: it is written bare and keeps the block's
// colour. Whitespace joins its neighbour; neighbours of one role merge.
const classOf = (token) => ROLES[roleOf.get(String(token.color ?? PLAIN).toUpperCase())]?.[0] ?? '';
const colour = (code, lang) => highlighter
  .codeToTokens(code, {lang, theme: THEME.name})
  .tokens.map((line) => {
    const runs = [];
    for (const token of line) {
      const name = /^\s+$/u.test(token.content) && runs.length ? runs.at(-1).name : classOf(token);
      if (runs.length && runs.at(-1).name === name) runs.at(-1).text += token.content;
      else runs.push({name, text: token.content});
    }
    return runs.map(({name, text}) => (name ? `<span class="${name}">${escape(text)}</span>` : escape(text))).join('');
  })
  .join('\n');

// The palette lives in the Highlight component's sheet, which the Framework
// loads only when its script runs, a second after the page shows. Without it
// the code would first paint in one colour (C252: the first paint is the
// final one), so the page links that sheet from the pair it already runs,
// next to the core sheet. A page without the core sheet, or a pair without
// the Highlight sheet, keeps the block's text colour until the script comes.
const CORE = /<link rel="stylesheet" href="(\/[^"?]*\/distr\/)core\/css\/core\.min\.css(\?[^"]*)?"/u;
const palette = (html) => {
  const [, distr, query = ''] = html.match(CORE) ?? [];
  const sheet = distr && `${distr}component/highlight/css/highlight.min.css`;
  if (!sheet || !existsSync(join(site, sheet))) return '';
  return `<link rel="stylesheet" href="${sheet}${query}" data-docara-shiki>`;
};

const pages = (dir, out = []) => {
  for (const entry of readdirSync(dir, {withFileTypes: true})) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) pages(full, out);
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
};

let files = 0;
let blocks = 0;
for (const file of pages(site)) {
  const html = readFileSync(file, 'utf8');
  if (!html.includes('docara-code-scroll')) continue;
  let changed = 0;
  const next = html.replace(BLOCK, (whole, open, attributes, content, close) => {
    if (/\bdata-highlighted\b/u.test(attributes)) return whole;
    const name = attributes.match(/\b(?:language|lang)-([a-z0-9_+-]+)/iu)?.[1]?.toLowerCase();
    const lang = LANGUAGES[name];
    if (!lang) return whole;
    const source = decode(content);
    const trailing = source.match(/\n*$/u)[0];
    changed++;
    return `${open}${attributes} data-highlighted="yes" data-docara-shiki>${colour(source.slice(0, source.length - trailing.length), lang)}${trailing}${close}`;
  });
  if (changed === 0) continue;
  writeFileSync(file, next.includes('data-docara-shiki>') && !next.includes('<style data-docara-shiki>')
    ? next.replace('</head>', `${palette(next)}${STYLE}</head>`)
    : next);
  files++;
  blocks += changed;
}
console.log(JSON.stringify({schema: 'ui-doc.code_highlight.v2', engine: 'shiki', palette: 'sf-highlight', site, files, blocks}, null, 2));
