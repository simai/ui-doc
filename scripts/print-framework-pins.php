#!/usr/bin/env php
<?php

declare(strict_types=1);

/**
 * Print the Framework pins of scripts/materialize-framework-runtime.php as
 * NAME=value lines, one per pin, for `>> "$GITHUB_ENV"`. CI reads the
 * revisions from the one place a repin writes them and never repeats them.
 *
 *   php scripts/print-framework-pins.php
 *
 * Exits 1 when a pin cannot be read, so a reshaped pin file fails CI loudly
 * instead of cloning the wrong revision.
 */

$text = file_get_contents(__DIR__ . '/materialize-framework-runtime.php');
if (! is_string($text)) {
    fwrite(STDERR, "pin file unreadable\n");
    exit(1);
}

$pins = [];
foreach (['UI_METADATA_REVISION', 'UI_RUNTIME_REVISION', 'SOURCE_REVISION', 'BUILDER_REVISION'] as $name) {
    if (preg_match("/^const {$name} = '([0-9a-f]{40})';$/m", $text, $match) !== 1) {
        fwrite(STDERR, "pin unreadable: {$name}\n");
        exit(1);
    }
    $pins[$name] = $match[1];
}

// The component sets the site serves, in the order PACKAGES declares them.
// Each prints <NAME>_REPOSITORY, _REVISION, _PATH, _ARCHIVE_SHA256, _BUILDER,
// _VERSION, _NPM (the npm package that carries the release output),
// _RECEIPT_SHA256, _FRAMEWORK_RELEASE and _FRAMEWORK_SOURCE (the pair the
// release was built for) and _CHECKOUT (view -> VIEW_*), and PACKAGE_NAMES lists the
// names. CI takes each set's output from npm and checks its receipt digest.
$package = "/'(?<name>[a-z0-9-]+)' => \\[\\s*'repository' => '(?<repository>[A-Za-z0-9._-]+\\/[A-Za-z0-9._-]+)',"
    . "\\s*'revision' => '(?<revision>[0-9a-f]{40})',\\s*'path' => '(?<path>[A-Za-z0-9._\\/-]+)',"
    . "\\s*'archive_sha256' => '(?<archive>[0-9a-f]{64})',\\s*'builder' => '(?<builder>[0-9a-f]{40})',"
    . "\\s*'version' => '(?<version>\\d+\\.\\d+\\.\\d+)',\\s*'receipt_sha256' => '(?<receipt>[0-9a-f]{64})',"
    . "\\s*'framework_release' => '(?<release>ui-[0-9a-f]{12})',\\s*'framework_source' => '(?<source>[0-9a-f]{40})',\\s*\\]/";
$declared = preg_match_all("/^    '[a-z0-9-]+' => \\[\\s*'repository' =>/m", $text);
if (preg_match_all($package, $text, $matches, PREG_SET_ORDER) < 1 || count($matches) !== $declared) {
    fwrite(STDERR, "pin unreadable: PACKAGES must declare each set in the pinned form\n");
    exit(1);
}
if (preg_match("/^const TOOLS_BUILDER_REVISION = '([0-9a-f]{40})';$/m", $text, $tools) !== 1) {
    fwrite(STDERR, "pin unreadable: TOOLS_BUILDER_REVISION\n");
    exit(1);
}
$pins['TOOLS_BUILDER_REVISION'] = $tools[1];
$names = [];
foreach ($matches as $match) {
    $prefix = strtoupper(str_replace('-', '_', $match['name']));
    if (in_array($match['name'], $names, true)) {
        fwrite(STDERR, "pin unreadable: package {$match['name']} is declared twice\n");
        exit(1);
    }
    $names[] = $match['name'];
    $pins[$prefix . '_REPOSITORY'] = $match['repository'];
    $pins[$prefix . '_REVISION'] = $match['revision'];
    $pins[$prefix . '_PATH'] = $match['path'];
    $pins[$prefix . '_ARCHIVE_SHA256'] = $match['archive'];
    $pins[$prefix . '_BUILDER'] = $match['builder'];
    $pins[$prefix . '_VERSION'] = $match['version'];
    $pins[$prefix . '_NPM'] = '@simai-studio/' . $match['name'];
    $pins[$prefix . '_RECEIPT_SHA256'] = $match['receipt'];
    $pins[$prefix . '_FRAMEWORK_RELEASE'] = $match['release'];
    $pins[$prefix . '_FRAMEWORK_SOURCE'] = $match['source'];
    // The folder beside this checkout the repository's name gives
    // (simai/ui-view -> ui-view), where a local checkout of the source sits.
    $pins[$prefix . '_CHECKOUT'] = explode('/', $match['repository'])[1];
}
$pins['PACKAGE_NAMES'] = implode(' ', $names);

foreach ($pins as $name => $value) {
    echo $name, '=', $value, "\n";
}
