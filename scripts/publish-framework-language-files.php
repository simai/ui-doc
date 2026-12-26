#!/usr/bin/env php
<?php
declare(strict_types=1);
require_once __DIR__ . '/framework-language-file.php';

// Publish the pinned language packs and their family JSON files. Components
// ship English labels in their bundles. Docara plans whole language files on
// supported pages; this transform fills gaps, including regional language tags.
// The shell forwards the page's Framework scripts into sandboxed examples.

chdir(dirname(__DIR__));
$root = getcwd();
// Docara runs page transforms with the build folder as the last argument.
$build = rtrim($argv[1] ?? ($root . '/build_production'), '/');
$lock = json_decode((string) file_get_contents($root . '/simai-framework.lock.json'), true, 512, JSON_THROW_ON_ERROR);
$commit = (string) ($lock['runtime']['ui']['commit'] ?? '');
if (preg_match('/^[0-9a-f]{40}$/D', $commit) !== 1) {
    fwrite(STDERR, "LANGUAGE_FILES_COMMIT_MISSING\n");
    exit(2);
}
$target = $build . '/_docara/vendor/simai-framework/runtime/' . $commit . '/distr/core/lang';
if (!is_dir(dirname($target))) {
    fwrite(STDERR, "LANGUAGE_FILES_RUNTIME_FOLDER_MISSING " . dirname($target) . "\n");
    exit(2);
}

$frameworkRoot = getenv('DOCARA_SIMAI_UI_ROOT') ?: getenv('SIMAI_UI_ROOT') ?: '';
$files = [];
if ($frameworkRoot !== '') {
    $source = rtrim($frameworkRoot, '/') . '/distr/core/lang';
    if (!is_file($source . '/index.json')) {
        fwrite(STDERR, "LANGUAGE_FILES_SOURCE_MISSING $source\n");
        exit(2);
    }
    $iterator = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($source, FilesystemIterator::SKIP_DOTS));
    foreach ($iterator as $file) {
        if ($file->isFile()) {
            $files[substr($file->getPathname(), strlen($source) + 1)] = (string) file_get_contents($file->getPathname());
        }
    }
} else {
    // As audit-docara-recipe-primary.php: the pinned runtime commit read from ../ui.
    $repository = dirname($root) . '/ui';
    $list = shell_exec('git -C ' . escapeshellarg($repository) . ' ls-tree -r --name-only ' . escapeshellarg($commit) . ' distr/core/lang 2>/dev/null');
    foreach (array_filter(explode("\n", (string) $list)) as $path) {
        $bytes = shell_exec('git -C ' . escapeshellarg($repository) . ' show ' . escapeshellarg($commit . ':' . $path) . ' 2>/dev/null');
        if (is_string($bytes)) {
            $files[substr($path, strlen('distr/core/lang/'))] = $bytes;
        }
    }
    if (!isset($files['index.json'])) {
        fwrite(STDERR, "LANGUAGE_FILES_SOURCE_MISSING $repository@$commit\n");
        exit(2);
    }
}

ksort($files, SORT_STRING);
$written = 0;
foreach ($files as $relative => $bytes) {
    // Only what a browser asks for; precompressed twins are the server's business.
    if (str_ends_with($relative, '.gz')) {
        continue;
    }
    $path = $target . '/' . $relative;
    if (!is_dir(dirname($path))) {
        mkdir(dirname($path), 0775, true);
    }
    file_put_contents($path, $bytes);
    $written++;
}
// A page declares its language (C282: lang="ru"); its language file goes in
// front of the first Framework script, as the Framework asks ("Include it
// before core.js"). A classic script, unlike the parts core fetches, also
// loads inside Docara's sandboxed example frames (origin "null"): the shell
// hands every script[data-docara-framework-asset][src] of the page to its
// frames in page order, so the frames read the words from the same file.
//
// Up to Docara 3.25 the Framework scripts are deferred; since 3.26 they stand
// without `defer` in the template that runs after the first paint. The
// language script takes the form of the script it goes in front of.
$pages = 0;
$html = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($build, FilesystemIterator::SKIP_DOTS));
$paths = [];
foreach ($html as $file) {
    if ($file->isFile() && str_ends_with($file->getFilename(), '.html')) {
        $paths[] = $file->getPathname();
    }
}
sort($paths, SORT_STRING);
$index = json_decode($files['index.json'], true, 512, JSON_THROW_ON_ERROR);
foreach ($paths as $path) {
    $document = (string) file_get_contents($path);
    if (preg_match('~<html\b[^>]*\blang="([a-z]{2,3}(?:-[a-z0-9]{1,8})*)"~i', $document, $language) !== 1 || $language[1] === 'en') {
        continue;
    }
    $languageFile = ui_doc_framework_language_file($language[1], $index);
    if ($languageFile === null || !isset($files[$languageFile])) {
        continue;
    }
    $code = basename($languageFile, '.js');
    // Recent Docara releases also plan this asset. Match its source, since
    // the engine uses language.js and the site transform uses language.<code>.
    $planned = '~<script\b(?=[^>]*\bdata-docara-framework-asset="[^"]*")'
        . '[^>]*\bsrc="[^"]*/runtime/' . $commit . '/distr/core/lang/'
        . preg_quote($languageFile, '~') . '(?:\?[^"]*)?"~';
    if (preg_match($planned, $document) === 1) {
        continue;
    }
    $pattern = '~<script( defer)? src="([^"]*/runtime/' . $commit . '/distr/)[^"?]*(\?sf_v=[^"]*)?" data-docara-framework-asset="[^"]*"></script>~';
    if (preg_match($pattern, $document, $first, PREG_OFFSET_CAPTURE) !== 1) {
        continue;
    }
    $tag = '<script' . $first[1][0] . ' src="' . $first[2][0] . 'core/lang/' . $code . '.js' . ($first[3][0] ?? '') . '" data-docara-framework-asset="simai.framework.language.' . $code . '"></script>';
    $document = substr($document, 0, $first[0][1]) . $tag . substr($document, $first[0][1]);
    file_put_contents($path, $document);
    $pages++;
}

echo json_encode(['schema' => 'ui-doc.framework_language_files.v1', 'commit' => $commit, 'files' => $written, 'pages' => $pages], JSON_UNESCAPED_SLASHES) . "\n";
