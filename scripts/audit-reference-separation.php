#!/usr/bin/env php
<?php

declare(strict_types=1);

$root = dirname(__DIR__);
$errors = [];
$check = static function (bool $condition, string $code, array $details = []) use (&$errors): void {
    if (! $condition) {
        $errors[] = ['code' => $code, ...$details];
    }
};

$header = json_decode((string) file_get_contents($root . '/content/ru/section.json'), true, 512, JSON_THROW_ON_ERROR)['header_navigation']['items'] ?? [];
$actualHeader = array_map(static fn (array $item): array => [$item['label'] ?? null, $item['href'] ?? null], $header);
$check($actualHeader === [
    ['Руководство', '/ru/guide/'],
    ['Утилиты', '/ru/utilities/'],
    ['Компоненты', '/ru/components/'],
    ['Смарт-компоненты', '/ru/smart/'],
    // The component sets: a catalogue built from the sets index and a
    // reference section per set (owner, 2026-11-26).
    ['Наборы', '/ru/sets/'],
    // Recipes assemble the reference parts into screens: a guide-side
    // section after the references, never a reference of its own.
    ['Рецепты', '/ru/recipes/'],
], 'header_is_not_guide_plus_references', ['actual' => $actualHeader]);

// content/ru/reference is on this list from 2026-10-09. It held 66 pages of
// values with no index, no entry in the header, 404 at its root and three
// inbound links in the whole site: a rule and its numbers in separate trees
// drift, and nobody sees the drift because nobody can reach the second tree.
// Values live under the rule they belong to now, inside the guide.
foreach (['content/ru/reference', 'content/ru/layout', 'content/ru/smart/introduction.md', 'content/ru/smart/connection.md', 'content/ru/smart/lifecycle.md', 'content/ru/smart/catalog.md', 'content/ru/smart/templates-and-assets.md', 'content/ru/smart/examples.md'] as $removedOwner) {
    $check(! file_exists($root . '/' . $removedOwner), 'theory_remains_in_reference_tree', ['path' => $removedOwner]);
}

$requiredGuideOwners = [
    'content/ru/guide/layouts/index.md',
    'content/ru/guide/size-and-type/directions.md',
    'content/ru/guide/components/form-fields.md',
    'content/ru/guide/components/examples-and-project.md',
    'content/ru/guide/smart-components/index.md',
    'content/ru/guide/smart-components/page.md',
    'content/ru/guide/smart-components/model.md',
    'content/ru/guide/smart-components/markup.md',
];
foreach ($requiredGuideOwners as $owner) {
    $check(is_file($root . '/' . $owner), 'guide_theory_owner_missing', ['path' => $owner]);
}

$catalogRules = [
    'content/ru/utilities/index.md' => ['/ru/guide/utilities/', '## Направление (LTR/RTL)'],
    'content/ru/components/index.md' => ['/ru/guide/components/examples-and-project/#как-работать-с-примерами', '## Как устроены примеры'],
    'content/ru/smart/index.md' => ['/ru/guide/smart-components/', '/ru/smart/introduction/'],
];
foreach ($catalogRules as $path => [$requiredLink, $forbiddenText]) {
    $contents = (string) file_get_contents($root . '/' . $path);
    $check(str_contains($contents, $requiredLink), 'catalog_missing_guide_link', ['path' => $path, 'link' => $requiredLink]);
    $check(! str_contains($contents, $forbiddenText), 'catalog_contains_moved_theory', ['path' => $path, 'text' => $forbiddenText]);
}

$staleLinks = [];
$iterator = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($root . '/content/ru'));
foreach ($iterator as $file) {
    if (! $file->isFile() || $file->getExtension() !== 'md') {
        continue;
    }
    $contents = (string) file_get_contents($file->getPathname());
    if (str_contains($contents, '/ru/layout/') || preg_match('#/ru/smart/(?:introduction|connection|lifecycle|catalog|templates-and-assets|examples)/#', $contents) === 1) {
        $staleLinks[] = str_replace($root . '/', '', $file->getPathname());
    }
    // A shell comment inside a code block is not a heading.
    preg_match_all('/^# (.+)$/m', preg_replace('/^```.*?^```/ms', '', $contents) ?? $contents, $headings);
    $check(count($headings[1]) === 1, 'page_must_have_one_h1', ['path' => str_replace($root . '/', '', $file->getPathname()), 'count' => count($headings[1])]);
}
$check($staleLinks === [], 'stale_canonical_links', ['files' => $staleLinks]);

$report = [
    'schema' => 'ui-doc.reference_separation_audit.v1',
    'status' => $errors === [] ? 'pass' : 'fail',
    'verified' => [
        'header_items' => count($actualHeader),
        'guide_theory_owners' => count($requiredGuideOwners),
        'catalog_roots' => count($catalogRules),
    ],
    'error_count' => count($errors),
    'errors' => $errors,
];
echo json_encode($report, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR) . "\n";
exit($errors === [] ? 0 : 1);
