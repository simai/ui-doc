#!/usr/bin/env php
<?php
declare(strict_types=1);
require_once __DIR__ . '/site-base.php';
$root = dirname(__DIR__);
$siteBase = ui_doc_site_base($root);
$build = $root . '/build_production';
$check = in_array('--check', $argv, true);
$lockBytes = file_get_contents($root . '/simai-framework.lock.json');
$lock = json_decode($lockBytes, true, 512, JSON_THROW_ON_ERROR);
$version = $lock['runtime']['pair_id'] ?? throw new RuntimeException('Missing Framework pair');
$items = []; $expected = [];
$write = static function (string $relative, string $bytes) use ($build, $check, &$expected): void {
    $expected[] = $relative;
    $file = $build . '/' . $relative;
    if ($check) {
        if (!is_file($file) || file_get_contents($file) !== $bytes) throw new RuntimeException('AI export drift: ' . $relative);
    } else {
        if (!is_dir(dirname($file))) mkdir(dirname($file), 0775, true);
        file_put_contents($file, $bytes);
    }
};
$json = static fn (array $value): string => json_encode($value, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT | JSON_THROW_ON_ERROR) . "\n";
$manifest = static fn (array $records, string $revision, string $language): array => [
    'format' => 'ai-first', 'formatVersion' => '1.0', 'document' => 'manifest', 'revision' => $revision,
    'resource' => ['id' => 'urn:simai:framework:documentation', 'name' => 'SIMAI Framework documentation', 'description' => $records[0]['description'] ?? 'Version-bound documentation and executable example sources.', 'language' => $language, 'scope' => './', 'publisher' => ['name' => 'Rim Zabarov']],
    'items' => $records,
];
$config = json_decode(file_get_contents($root . '/docara.json'), true, flags: JSON_THROW_ON_ERROR);
$locales = array_filter($config['locales'], 'is_array');
$localeSuffixes = array_map(static fn (string $tag): string => preg_quote($tag, '~'), array_keys($locales));
$suffixPattern = '~\.(' . implode('|', $localeSuffixes) . ')(?=\.[^./]+$)~D';
$exampleFiles = static function (string $directory, string $locale) use ($suffixPattern): array {
    $selected = [];
    foreach (new RecursiveIteratorIterator(new RecursiveDirectoryIterator($directory, FilesystemIterator::SKIP_DOTS)) as $entry) {
        if (!$entry->isFile() || !in_array($entry->getExtension(), ['html', 'js', 'css', 'json'], true)) continue;
        $path = $entry->getPathname();
        if (preg_match($suffixPattern, $path, $match)) {
            if ($match[1] === $locale) $selected[preg_replace($suffixPattern, '', $path)] = $path;
        } else {
            $selected[$path] ??= $path;
        }
    }
    ksort($selected, SORT_STRING);
    return array_values($selected);
};
$files = [];
foreach ($locales as $locale => $settings) {
    $contentRoot = $root . '/' . trim($settings['content_root'], '/');
    $prefix = trim($settings['public_prefix'], '/');
    foreach (new RecursiveIteratorIterator(new RecursiveDirectoryIterator($contentRoot, FilesystemIterator::SKIP_DOTS)) as $entry) {
        if (!$entry->isFile() || $entry->getExtension() !== 'md') continue;
        $file = $entry->getPathname();
        $slug = substr($file, strlen($contentRoot) + 1, -3);
        $slug = preg_replace('#(^|/)index$#', '', $slug);
        $route = trim($prefix . '/' . $slug, '/');
        $files[$file] = [$locale, $route === '' ? '' : $route . '/'];
    }
}
ksort($files, SORT_STRING);
foreach ($files as $file => [$locale, $route]) {
    if (!is_file($build . '/' . $route . 'index.html')) continue;
    $text = file_get_contents($file);
    if (preg_match('/^(?:draft:\s*true|status:\s*["\x27]?draft)/mi', $text)) continue;
    $metaFile = substr($file, 0, -3) . '.page.json';
    $meta = is_file($metaFile) ? json_decode(file_get_contents($metaFile), true, 512, JSON_THROW_ON_ERROR) : [];
    if (($meta['draft'] ?? false) || ($meta['status'] ?? '') === 'draft') continue;
    preg_match('/^#\s+(.+)$/m', $text, $title);
    $body = preg_replace('/^---\R.*?\R---\R/s', '', $text);
    $body = preg_replace_callback('/^:::example\s+\{[^}]*\bid="([a-zA-Z0-9\/_-]+)"[^}]*}\s*\R.*?^:::\s*$/ms', static function (array $match) use ($root, $locale, $exampleFiles): string {
        $dir = $root . '/examples/' . $match[1];
        $paths = $exampleFiles($dir, $locale);
        $out = '';
        foreach ($paths as $path) {
            $out .= "\n`examples/" . $match[1] . '/' . substr($path, strlen($dir) + 1) . "`\n\n````" . pathinfo($path, PATHINFO_EXTENSION) . "\n" . file_get_contents($path) . "\n````\n";
        }
        return $out;
    }, $body);
    $body = preg_replace_callback('/^:::code\s+\{[^}]*src="([^"\n]+)"[^}]*}\s*\R^:::\s*$/m', static function (array $match) use ($root, $file, $locale, $exampleFiles): string {
        $path = realpath(dirname($file) . '/' . $match[1]);
        if ($path === false || !str_starts_with($path, $root . '/examples/')) throw new RuntimeException('Unsafe example source');
        $sources = [$path];
        if (in_array(basename($path), ['index.js', 'index.' . $locale . '.js'], true) && is_dir(dirname($path) . '/assets')) {
            $sources = array_merge($sources, $exampleFiles(dirname($path) . '/assets', $locale));
        }
        sort($sources, SORT_STRING); $result = "";
        foreach ($sources as $path) $result .= "\n`" . substr($path, strlen($root) + 1) . "`\n\n````" . pathinfo($path, PATHINFO_EXTENSION) . "\n" . file_get_contents($path) . "\n````\n";
        return $result;
    }, $body);
    $bytes = '<!-- Canonical page: ' . $siteBase . $route . '; Framework lock SHA-256: ' . hash('sha256', $lockBytes) . " -->\n" . trim($body) . "\n";
    $hash = hash('sha256', $bytes);
    $write($route . 'ai.md', $bytes);
    $item = ['id' => 'urn:simai:docs:' . str_replace('/', ':', trim($route, '/')), 'kind' => 'knowledge', 'title' => $title[1] ?? $route, 'description' => $meta['description'] ?? $title[1] ?? $route, 'language' => $locale, 'revision' => $hash, 'status' => 'published', 'source' => './' . $route . 'ai.md', 'htmlPage' => $siteBase . $route, 'appliesTo' => ['product' => 'urn:simai:framework', 'versions' => [(string)$version]], 'representations' => [['href' => './' . $route . 'ai.md', 'mediaType' => 'text/markdown', 'sha256' => $hash, 'role' => 'full']]];
    $items[] = $item;
    $local = $item; $local['source'] = './ai.md'; $local['representations'][0]['href'] = './ai.md';
    $write($route . 'ai.json', $json($manifest([$local], $hash, $locale)));
}
if (count($items) < 100) throw new RuntimeException('AI export requires a complete documentation build');
$specRoot = $root . '/contracts/composition-recipe-v1';
$specLock = json_decode((string) file_get_contents($specRoot . '/contract.lock.json'), true, 512, JSON_THROW_ON_ERROR);
if (($specLock['version'] ?? null) !== '1.1.0') throw new RuntimeException('Unexpected Recipe specification edition');
$normative = $specLock['normativeFiles'] ?? throw new RuntimeException('Recipe normative file map is missing');
ksort($normative, SORT_STRING);
if ('sha256:' . hash('sha256', json_encode($normative, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR)) !== $specLock['contractDigest']) {
    throw new RuntimeException('Recipe specification digest mismatch');
}
$specBase = 'ai/standards/composition-recipe/1.1.0/';
foreach ([...array_keys($normative), 'contract.lock.json', 'fixtures/header-switch.json'] as $relative) {
    if (!preg_match('#^[a-zA-Z0-9._/-]+$#', $relative) || str_contains($relative, '..')) throw new RuntimeException('Unsafe Recipe specification path');
    $bytes = (string) file_get_contents($specRoot . '/' . $relative);
    $hash = hash('sha256', $bytes);
    if (isset($normative[$relative]) && 'sha256:' . $hash !== $normative[$relative]) throw new RuntimeException('Recipe source copy drift: ' . $relative);
    if ($relative === 'fixtures/header-switch.json' && $bytes !== (string) file_get_contents($root . '/assets/examples/composition/header-switch.json')) {
        throw new RuntimeException('Recipe checked example drift');
    }
    $public = $specBase . $relative;
    $write($public, $bytes);
    $id = $relative === 'README.md' ? 'urn:simai:framework:composition-recipe:specification' :
        'urn:simai:framework:composition-recipe:' . str_replace(['/', '.'], ':', strtolower($relative));
    $title = $relative === 'README.md' ? 'Composition Recipe: полная спецификация' : 'Composition Recipe: ' . $relative;
    $items[] = [
        'id' => $id, 'kind' => 'knowledge', 'title' => $title,
        'description' => $relative === 'fixtures/header-switch.json' ?
            'Проверенный пример двух вариантов шапки и ожидаемых результатов Recipe.' :
            'Проверенный файл нормативного комплекта Composition Recipe 1.1.0.',
        'language' => 'ru', 'revision' => $hash, 'status' => 'published',
        'source' => './' . $public,
        'appliesTo' => ['product' => 'urn:simai:framework', 'versions' => [(string) $version]],
        'representations' => [['href' => './' . $public, 'mediaType' => str_ends_with($relative, '.md') ? 'text/markdown' : 'application/json', 'sha256' => $hash, 'role' => 'full']],
        'x-simai-contractDigest' => $specLock['contractDigest'],
        'x-simai-sourceRevision' => 'eb5b215c332c65644529a5c12631ec57c0f30df1',
    ];
}
// Framework standards: the envelope of every published standard, plus the
// contract bytes the envelopes pin, under one AI path per identity and version.
$standardsRoot = $root . '/contracts/standards';
$standards = [];
foreach (glob($standardsRoot . '/*', GLOB_ONLYDIR) as $identityDirectory) {
    foreach (glob($identityDirectory . '/*/standard.json') as $file) {
        $standard = json_decode((string) file_get_contents($file), true, 512, JSON_THROW_ON_ERROR);
        $identity = $standard['id'] ?? throw new RuntimeException('Standard without an identity: ' . $file);
        $edition = $standard['version'] ?? throw new RuntimeException('Standard without a version: ' . $file);
        if ($identity !== basename($identityDirectory) || $edition !== basename(dirname($file))) {
            throw new RuntimeException('Standard does not live at its identity: ' . $file);
        }
        $standards[$identity . '/' . $edition] = [$file, $standard, 'standard.json', $standard['title'] ?? $identity, 'Конверт стандарта ' . $identity . ' ' . $edition . ' в формате standard-contract 1.0.'];
    }
}
$standards['standard-contract/1.0.0'] = [$standardsRoot . '/standard-contract-1.0.schema.json', null, 'standard.schema.json', 'Standard Contract 1.0.0', 'Схема конверта Standard Contract 1.0, закреплённая копия из ai-first.'];
// The manifest schema names its own edition (x-simai-version); the copy is
// synced from the pinned source by scripts/sync-framework-standards.mjs.
$manifestSchemaVersion = json_decode((string) file_get_contents($standardsRoot . '/smart-component-manifest.v2.schema.json'), true, 512, JSON_THROW_ON_ERROR)['x-simai-version'] ?? throw new RuntimeException('Manifest schema without x-simai-version');
$standards['smart-component-manifest/' . $manifestSchemaVersion] = [$standardsRoot . '/smart-component-manifest.v2.schema.json', null, 'manifest.schema.json', 'Манифест смарт-компонента ' . $manifestSchemaVersion, 'Схема манифеста смарт-компонента, версия 2.'];
$standards['composite-host-port-schema/1.0.0'] = [$standardsRoot . '/composite-host-port.v1.schema.json', null, 'port.schema.json', 'Схема порта хоста 1.0.0', 'Форма объявления порта: возможности, данные, намерения с ответами, слои настроек и набор проверок.'];
// The fragment descriptor schema names its own edition (x-simai-version).
$fragmentSchemaVersion = json_decode((string) file_get_contents($standardsRoot . '/interface-fragment.v1.schema.json'), true, 512, JSON_THROW_ON_ERROR)['x-simai-version'] ?? throw new RuntimeException('Fragment descriptor schema without x-simai-version');
$standards['interface-fragment-schema/' . $fragmentSchemaVersion] = [$standardsRoot . '/interface-fragment.v1.schema.json', null, 'descriptor.schema.json', 'Схема описания фрагмента ' . $fragmentSchemaVersion, 'Форма описания фрагмента интерфейса: элемент, области, порт, выходы и входы с типами значений, операция доступа, ключи адреса и бюджет.'];
$effectSchemaVersion = json_decode((string) file_get_contents($standardsRoot . '/effect.v1.schema.json'), true, 512, JSON_THROW_ON_ERROR)['x-simai-version'] ?? throw new RuntimeException('Effect manifest schema without x-simai-version');
$standards['effect-schema/' . $effectSchemaVersion] = [$standardsRoot . '/effect.v1.schema.json', null, 'effect.schema.json', 'Схема манифеста эффекта ' . $effectSchemaVersion, 'Форма effect.json фонового эффекта: имя, версия, подпись, модуль, стили, превью, поверхности, типизированные настройки и потребности.'];
ksort($standards, SORT_STRING);
foreach ($standards as $key => [$file, $standard, $name, $title, $description]) {
    $bytes = (string) file_get_contents($file);
    $hash = hash('sha256', $bytes);
    $public = 'ai/standards/' . $key . '/' . $name;
    $write($public, $bytes);
    $items[] = [
        'id' => 'urn:simai:framework:standard:' . str_replace(['/', '.'], [':', '-'], $key),
        'kind' => 'knowledge', 'title' => $title, 'description' => $description,
        'language' => 'ru', 'revision' => $hash, 'status' => 'published',
        'source' => './' . $public,
        // The standards are described together on one page of the guide.
        'htmlPage' => $siteBase . 'ru/guide/standards/map/',
        'appliesTo' => ['product' => 'urn:simai:framework', 'versions' => [(string) $version]],
        'representations' => [['href' => './' . $public, 'mediaType' => 'application/json', 'sha256' => $hash, 'role' => 'full']],
    ];
}
// Declared host ports and the conformance kits a host passes before claiming
// one. Published whole, so a host on any transport can fetch and run them.
$portsRoot = $root . '/contracts/ports';
foreach (glob($portsRoot . '/*/*/port.json') as $file) {
    $port = json_decode((string) file_get_contents($file), true, 512, JSON_THROW_ON_ERROR);
    $identity = $port['port'] ?? throw new RuntimeException('Port without an identity: ' . $file);
    $edition = $port['version'] ?? throw new RuntimeException('Port without a version: ' . $file);
    if ($identity !== basename(dirname(dirname($file))) || $edition !== basename(dirname($file))) {
        throw new RuntimeException('Port does not live at its identity: ' . $file);
    }
    $base = 'ai/ports/' . $identity . '/' . $edition . '/';
    $bytes = (string) file_get_contents($file);
    $hash = hash('sha256', $bytes);
    $write($base . 'port.json', $bytes);
    foreach (glob(dirname($file) . '/' . $port['conformance']['kit'] . '/{,*/}*.{json,md}', GLOB_BRACE) as $kitFile) {
        $relative = substr($kitFile, strlen(dirname($file)) + 1);
        $write($base . $relative, (string) file_get_contents($kitFile));
    }
    $items[] = [
        'id' => 'urn:simai:framework:port:' . str_replace(['/', '.'], [':', '-'], $identity . '/' . $edition),
        'kind' => 'knowledge', 'title' => $port['summary'] ?? $identity, 'description' => 'Порт ' . $identity . ' ' . $edition . ' и набор проверок из ' . $port['conformance']['cases'] . ' случаев.',
        'language' => 'ru', 'revision' => $hash, 'status' => 'published',
        'source' => './' . $base . 'port.json',
        'htmlPage' => $siteBase . 'ru/guide/standards/map/#порт-хоста-simai-composite-host-port',
        'appliesTo' => ['product' => 'urn:simai:framework', 'versions' => [(string) $version]],
        'representations' => [['href' => './' . $base . 'port.json', 'mediaType' => 'application/json', 'sha256' => $hash, 'role' => 'full']],
    ];
}
$write('ai/framework-lock.json', $lockBytes);
$main = $manifest([], hash('sha256', $json($items)), $config['default_locale']);
unset($main['items']); $main['catalogs'] = [];
foreach (array_chunk($items, 100) as $index => $chunk) {
    foreach ($chunk as &$item) {
        $item['source'] = '../../' . substr($item['source'], 2);
        $item['representations'][0]['href'] = '../../' . substr($item['representations'][0]['href'], 2);
    }
    unset($item);
    $name = 'ai/catalogs/' . sprintf('%02d', $index + 1) . '.json';
    $catalog = ['format' => 'ai-first', 'formatVersion' => '1.0', 'document' => 'catalog', 'revision' => $main['revision'], 'resourceId' => 'urn:simai:framework:documentation', 'items' => $chunk];
    $bytes = $json($catalog); $write($name, $bytes);
    $main['catalogs'][] = ['href' => './' . $name, 'description' => 'Documentation pages ' . ($index * 100 + 1) . '–' . ($index * 100 + count($chunk)), 'sha256' => hash('sha256', $bytes)];
}
$main['frameworkLock'] = ['href' => './ai/framework-lock.json', 'sha256' => hash('sha256', $lockBytes)];
// How a page connects the release this documentation describes: the npm
// package and version the guide's CDN snippets use (the pins in
// scripts/materialize-framework-runtime.php, the version checked against the
// release commit by scripts/sync-framework-documentation-versions.php).
$pins = (string) file_get_contents($root . '/scripts/materialize-framework-runtime.php');
preg_match("/const NPM_PACKAGE = '(@simai-studio\/ui)';/", $pins, $npmPackage) === 1 || throw new RuntimeException('NPM_PACKAGE pin unreadable');
preg_match("/const NPM_VERSION = '(5\.\d{8}\.\d{1,4})';/", $pins, $npmVersion) === 1 || throw new RuntimeException('NPM_VERSION pin unreadable');
preg_match("/const UI_RUNTIME_REVISION = '([0-9a-f]{40})';/", $pins, $runtimeCommit) === 1 || throw new RuntimeException('UI_RUNTIME_REVISION pin unreadable');
$npmBase = 'https://cdn.jsdelivr.net/npm/' . $npmPackage[1] . '@' . $npmVersion[1] . '/distr/';
$main['x-simai-delivery'] = [
    'release' => (string) $version,
    'commit' => $runtimeCommit[1],
    'npm' => ['package' => $npmPackage[1], 'version' => $npmVersion[1]],
    'cdn' => [
        'stylesheet' => $npmBase . 'core/css/core.css',
        'sfPath' => $npmBase,
        'script' => $npmBase . 'core/js/core.js',
        'unpkg' => 'https://unpkg.com/' . $npmPackage[1] . '@' . $npmVersion[1] . '/distr/',
    ],
    'snippet' => '<link rel="stylesheet" href="' . $npmBase . 'core/css/core.css">' . "\n"
        . "<script>window.sfPath = '" . $npmBase . "';</script>\n"
        . '<script src="' . $npmBase . 'core/js/core.js"></script>',
    'selfHosting' => 'distr/ of https://github.com/simai/ui at ' . $runtimeCommit[1],
    'htmlPage' => $siteBase . 'ru/guide/connection/delivery/',
];
$write('ai.json', $json($main));
echo $json(['status'=>'pass', 'mode'=>$check?'check':'export', 'formatVersion'=>'1.0', 'knowledgeItems'=>count($items), 'files'=>count($expected)]);
