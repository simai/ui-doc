#!/usr/bin/env php
<?php
declare(strict_types=1);

chdir(dirname(__DIR__));

$buildMemory = getenv('UI_DOC_BUILD_MEMORY_LIMIT');
if ($buildMemory === false || $buildMemory === '') {
    $buildMemory = '36G';
}
if (!preg_match('/\A[1-9][0-9]*[KMG]?\z/iD', $buildMemory)) {
    fwrite(STDERR, "UI_DOC_BUILD_MEMORY_LIMIT must be a positive PHP memory limit, such as 36G.\n");
    exit(2);
}

$steps = [
    [$buildMemory, 'vendor/bin/docara', 'build', 'production'],
    ['8G', 'scripts/audit-docara-recipe-primary.php'],
    ['8G', 'scripts/audit-example-viewer.php'],
    ['8G', 'scripts/export-live-demonstrations.php'],
    ['8G', 'scripts/export-ai-documentation.php'],
    ['8G', 'scripts/export-ai-documentation.php', '--check'],
];
foreach ($steps as $args) {
    $memory = array_shift($args);
    $process = proc_open([PHP_BINARY, '-d', "memory_limit=$memory", ...$args], [STDIN, STDOUT, STDERR], $pipes);
    if (!is_resource($process)) {
        exit(2);
    }
    $status = proc_close($process);
    if ($status !== 0) {
        exit($status);
    }
}
