import {existsSync, readFileSync, readdirSync} from 'node:fs';
import {join, relative} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const config = JSON.parse(readFileSync(join(root, 'docara.json'), 'utf8'));
const sourceLocale = config.translation_tracking.source_locale;
const sourceRoot = join(root, config.locales[sourceLocale].content_root);
const focusPage = 'guide/size-and-type/focus.md';

function cssFences(markdown, path) {
    const fences = [];
    let fence = null;
    for (const line of markdown.split('\n')) {
        const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/u.exec(line);
        if (!fence) {
            if (marker) {
                fence = {marker: marker[1], language: marker[2].trim(), lines: []};
            }
        } else if (marker && marker[1][0] === fence.marker[0]
            && marker[1].length >= fence.marker.length && !marker[2].trim()) {
            if (fence.language.toLowerCase() === 'css') fences.push(fence.lines.join('\n') + '\n');
            fence = null;
        } else {
            fence.lines.push(line);
        }
    }
    if (fence) throw new Error(`${path}: unclosed code fence`);
    return fences;
}

function cssWithoutComments(block) {
    return block.replace(/\/\*[\s\S]*?\*\//gu, '')
        .split('\n').map(line => line.trimEnd()).join('\n').trim();
}

let checked = 0;
const errors = [];
for (const file of readdirSync(sourceRoot, {recursive: true, withFileTypes: true})) {
    if (!file.isFile() || !file.name.endsWith('.md')) continue;
    const sourcePath = join(file.parentPath, file.name);
    const page = relative(sourceRoot, sourcePath);
    const source = cssFences(readFileSync(sourcePath, 'utf8'), sourcePath);
    for (const [locale, settings] of Object.entries(config.locales)) {
        if (locale === sourceLocale || !settings.content_root) continue;
        const path = join(root, settings.content_root, page);
        if (!existsSync(path)) continue;
        const markdown = readFileSync(path, 'utf8');
        if (/--[ \t]+sf-/u.test(markdown)) errors.push(`${locale}/${page}: space in a Framework CSS custom property`);
        const actual = cssFences(markdown, path);
        if (actual.length !== source.length) {
            errors.push(`${locale}/${page}: expected ${source.length} CSS fences, found ${actual.length}`);
            continue;
        }
        for (const [index, original] of source.entries()) {
            // The Korean font guide demonstrates the locale-specific default.
            const expected = locale === 'ko' && page === 'guide/size-and-type/default-text.md'
                ? original.replaceAll('"Golos Text"', '"Noto Sans KR"') : original;
            const comparable = page === focusPage ? text => text : cssWithoutComments;
            if (comparable(actual[index]) !== comparable(expected)) {
                errors.push(`${locale}/${page}: CSS fence ${index + 1} differs from the source`);
            }
            checked++;
        }
    }
}

if (errors.length) {
    console.error(errors.join('\n'));
    process.exitCode = 1;
} else {
    console.log(`localized code: ${checked} CSS fences match the source rules`);
}
