#!/usr/bin/env php
<?php

declare(strict_types=1);

/**
 * Materialize the exact SIMAI Framework release accepted for this site, and
 * the product component packages served beside it.
 *
 * A Framework release is one `ui` commit (release lock v2, `ui-<12>`): Core in
 * `distr/`, Smart in `distr/smart/`, the same revision. A product component
 * package lives in its product's own UI repository and is built by ui-builder
 * over a pinned ui-source revision (`sf-build package`); the build writes a
 * package receipt (`simai.framework.product-package-receipt` version 1) that
 * names the free release the package must be served beside. The site serves
 * the component sets (admin, view, chat, editor, mail), each a package with its
 * passport set.json beside smart/; the earlier pro bundle is not served.
 *
 * Docara keeps its Framework projection inside the Composer package. This
 * project command replaces only that ignored installed projection from
 * immutable Git objects, then copies the resulting wrapper lock to ui-doc.
 * Package bytes land only in that ignored installed copy and in the built
 * site; this repository records the receipt's identity and the files' hashes,
 * never the files.
 *
 *   php scripts/materialize-framework-runtime.php /absolute/ui \
 *       --receipt=/absolute/view/package-receipt.json ... [--package=/absolute/docara-package]
 *   php scripts/materialize-framework-runtime.php /absolute/ui --without-packages [--package=...]
 *
 * A receipt is written by `sf-build package --out <dir>` beside the package
 * output and its archive; it must name a package declared in PACKAGES below,
 * at the pinned source revision and with the pinned archive and receipt
 * digests: the receipt the release published (npm dist/package-receipt.json).
 * `--without-packages` materializes the free release alone (the package pages
 * then cannot load their components); it exists for bundling the free release
 * into a Docara checkout, which never carries package bytes.
 */

const UI_METADATA_REVISION = 'cd0a3bce4da73a3abcaa319add5a94bb8c5c3e11';
const UI_RUNTIME_REVISION = 'da57c86bfa12fe4449c50b5a412028220d5beb3b';
const SOURCE_REVISION = 'a3c7589a8d328ec67a2e7293aa83067c07e32c4a';
const BUILDER_REVISION = '58fc73027f3b40a9f6fcc82f67e89542e4f1fb05';
const RELEASE_LOCK = 'contracts/releases/ui-da57c86bfa12.lock.json';
// The ui-builder CI checks out for the documentation's tools (reconcile of
// the usage record); the packages are not rebuilt in CI, each set's receipt
// names the builder that built it.
const TOOLS_BUILDER_REVISION = '58fc73027f3b40a9f6fcc82f67e89542e4f1fb05';
// The release on npm, the form the guide's CDN snippets use
// (https://cdn.jsdelivr.net/npm/<package>@<version>/distr/...). The version is
// derived from the release commit, never chosen: 5.<yyyymmdd>.<hhmm> of its
// UTC commit time, the last part without leading zeros. The release id stays
// the commit. scripts/sync-framework-documentation-versions.php checks the
// version against UI_RUNTIME_REVISION and moves the snippets with it.
const NPM_PACKAGE = '@simai-studio/ui';
const NPM_VERSION = '5.20261128.1600';
// Product component packages, each taken by its package receipt. Since
// 2026-11-27 (owner decision) the site serves the component sets, each at the
// release the compatibility index @simai-studio/sets names, and no longer the
// pro bundle: pro copied the View, Chat and Mail components, and a page
// declares pro or the sets it bundles, never both. A set's identity is its
// release: the source revision, the archive digest, the ui-builder commit its
// receipt names, the npm version that carries the release output
// (@simai-studio/<name>@<version>, dist/ = the output and its receipt) and the
// receipt's own digest (the index's receipt_sha256), and the pair the release
// was built for (`framework_release`, `framework_source`: the receipt's
// framework.release and framework.source.revision). CI takes the output from
// npm (two of the sets live in private repositories) and checks the receipt
// digest; a local build from the pinned sources gives the same archive (see
// the repin evidence). The revision is the set's source revision (the package
// receipt's package_source.revision).
//
// A set release names the one pair it was built over (its own
// package/framework.lock.json), and the sets index says which Framework it
// runs over: `framework.core_runtime`, the range the SIMAI Framework Loader
// resolves data-sf-sets by. A set built for an earlier pair is served beside
// the pinned pair when its index row admits the pinned pair's core.runtime
// (read from the pair's unit inventory) and every set it requires is served
// in a version its range admits; the pair release's own port gate checks the
// same consumers. The receipt is not rewritten: the lock's projection keeps the
// receipt's framework source, and its `requires` names the pair the site
// serves it beside, the pair Docara lays it with.
const SETS_INDEX = 'contracts/sets/index.json';
const PACKAGES = [
    // SIMAI Admin 1.2.3, release admin-dfdf718c8ae4: sf-admin-menu,
    // sf-admin-shell, sf-admin-notifications, sf-admin-activity.
    'admin' => [
        'repository' => 'simai/ui-admin',
        'revision' => 'dfdf718c8ae48bb95fbfb9483422225d7bedd0b1',
        'path' => 'package',
        'archive_sha256' => 'f9da7f0fd02b5c4c9c0993ad402182fc06ec0b4e19982552bc4dce1e57853aac',
        'builder' => '58fc73027f3b40a9f6fcc82f67e89542e4f1fb05',
        'version' => '1.2.3',
        'receipt_sha256' => '0a7f8ff1e144dc755ac20dfb171e3085c679c1f45edf537166d3a5b164640255',
        'framework_release' => 'ui-4f5678e8c0ed',
        'framework_source' => '1b1b9ea7561030d59727d588da0990e5f5fb51e3',
    ],
    // SIMAI View 1.20.1, release view-576ff3348e33: sf-view, sf-view-table,
    // sf-view-properties, sf-view-flow, sf-view-board, sf-view-cards,
    // sf-view-calendar.
    'view' => [
        'repository' => 'simai/ui-view',
        'revision' => '576ff3348e33e51861daa7d073d9f3bc42d10f19',
        'path' => 'package',
        'archive_sha256' => '42e6813d62c8cc2158b435f775b6ee074adced9b8a4b0a544e5ff8c9a0921228',
        'builder' => '58fc73027f3b40a9f6fcc82f67e89542e4f1fb05',
        'version' => '1.20.1',
        'receipt_sha256' => 'b444614b1c213775046c225547c41872bcf9cf04e3dd10e98a3817b4f1417656',
        'framework_release' => 'ui-4f5678e8c0ed',
        'framework_source' => '1b1b9ea7561030d59727d588da0990e5f5fb51e3',
    ],
    // SIMAI Chat 1.1.2, release chat-781e310b0302 (requires view): sf-chat-*.
    'chat' => [
        'repository' => 'simai/ui-chat',
        'revision' => '781e310b0302b8ed7d459b5afc17e95be9c29276',
        'path' => 'package',
        'archive_sha256' => '87d874dc976e6d16e104c4af9c3cce586439d36300be1d5c0050f66d75e6a6d1',
        'builder' => '58fc73027f3b40a9f6fcc82f67e89542e4f1fb05',
        'version' => '1.1.2',
        'receipt_sha256' => '7472ab5d64bfef52d6204efd5f0044ff5c882b6f557708c5c452ac778778b19d',
        'framework_release' => 'ui-4f5678e8c0ed',
        'framework_source' => '1b1b9ea7561030d59727d588da0990e5f5fb51e3',
    ],
    // SIMAI Editor 1.6.3, release editor-bf638d73f3ea: sf-editor.
    'editor' => [
        'repository' => 'simai/ui-editor',
        'revision' => 'bf638d73f3ea21e8d3977c8b48e93547bfd282b9',
        'path' => 'package',
        'archive_sha256' => 'c5ff122de6436afdf4dd9afd9fcc496be25370db86d318f828926bd6dc91e3c6',
        'builder' => '58fc73027f3b40a9f6fcc82f67e89542e4f1fb05',
        'version' => '1.6.3',
        'receipt_sha256' => 'd4f8534ea74822a0b1ac266f3e083b48d18bae9f48c7a9f82ffa161b5ffc7544',
        'framework_release' => 'ui-4f5678e8c0ed',
        'framework_source' => '1b1b9ea7561030d59727d588da0990e5f5fb51e3',
    ],
    // SIMAI Mail 1.0.2, release mail-2cc3c5454ba2 (never 1.0.0, whose receipt
    // names a local path): sf-mail-*.
    'mail' => [
        'repository' => 'simai/ui-mail',
        'revision' => '2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec',
        'path' => 'package',
        'archive_sha256' => 'd5bc3d49cb0dfb4aac301d5be42ad7cd70f2d816ff73906ef39abebed01297dd',
        'builder' => '58fc73027f3b40a9f6fcc82f67e89542e4f1fb05',
        'version' => '1.0.2',
        'receipt_sha256' => '4fd4e6e2db7248ffad8ed5ba522d5abeb48e884e56a67753065658e2bb5938a8',
        'framework_release' => 'ui-4f5678e8c0ed',
        'framework_source' => '1b1b9ea7561030d59727d588da0990e5f5fb51e3',
    ],
];

$projectRoot = dirname(__DIR__);
$uiRoot = null;
$receiptPaths = [];
$withoutPackages = false;
$packageRoot = $projectRoot . '/vendor/simai/docara';
foreach (array_slice($argv, 1) as $argument) {
    if (str_starts_with($argument, '--receipt=')) {
        $receiptPaths[] = substr($argument, strlen('--receipt='));
    } elseif (str_starts_with($argument, '--package=')) {
        $packageRoot = substr($argument, strlen('--package='));
    } elseif ($argument === '--without-packages') {
        $withoutPackages = true;
    } elseif (! str_starts_with($argument, '--') && $uiRoot === null) {
        $uiRoot = $argument;
    } else {
        $uiRoot = null;
        break;
    }
}

if (! is_string($uiRoot) || ($receiptPaths === []) === ! $withoutPackages) {
    fwrite(STDERR, "Usage: php scripts/materialize-framework-runtime.php /absolute/ui (--receipt=/absolute/package-receipt.json ... | --without-packages) [--package=/absolute/docara-package]\n");
    exit(2);
}

$uiRoot = realpath($uiRoot);
$receiptPaths = array_map(static fn (string $path): string|false => realpath($path), $receiptPaths);
$packageRoot = realpath($packageRoot);
if ($uiRoot === false || in_array(false, $receiptPaths, true) || $packageRoot === false || ! is_dir($packageRoot)) {
    throw new RuntimeException('FRAMEWORK_MATERIALIZATION_INPUT_MISSING');
}

$git = static function (string $root, array $arguments): string {
    $pipes = [];
    $process = proc_open(['git', '-C', $root, ...$arguments], [
        1 => ['pipe', 'w'],
        2 => ['pipe', 'w'],
    ], $pipes);
    if (! is_resource($process)) {
        throw new RuntimeException('FRAMEWORK_GIT_PROCESS_FAILED');
    }
    $stdout = stream_get_contents($pipes[1]);
    $stderr = stream_get_contents($pipes[2]);
    fclose($pipes[1]);
    fclose($pipes[2]);
    $status = proc_close($process);
    if ($status !== 0 || ! is_string($stdout)) {
        throw new RuntimeException('FRAMEWORK_GIT_COMMAND_FAILED: ' . trim((string) $stderr));
    }

    return $stdout;
};

$writeJson = static function (string $path, array $value): void {
    $bytes = json_encode($value, JSON_THROW_ON_ERROR | JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES) . "\n";
    if (file_put_contents($path, $bytes, LOCK_EX) === false) {
        throw new RuntimeException('FRAMEWORK_MATERIALIZATION_WRITE_FAILED: ' . $path);
    }
};

$copyBytes = static function (string $bytes, array $paths): void {
    foreach ($paths as $path) {
        if (file_put_contents($path, $bytes, LOCK_EX) === false) {
            throw new RuntimeException('FRAMEWORK_MATERIALIZATION_WRITE_FAILED: ' . $path);
        }
    }
};

foreach ([
    [$uiRoot, UI_METADATA_REVISION],
    [$uiRoot, UI_RUNTIME_REVISION],
] as [$root, $revision]) {
    $actual = trim($git($root, ['rev-parse', $revision . '^{commit}']));
    if ($actual !== $revision) {
        throw new RuntimeException('FRAMEWORK_REVISION_MISMATCH: ' . $revision);
    }
}

$release = json_decode(
    $git($uiRoot, ['show', UI_METADATA_REVISION . ':' . RELEASE_LOCK]),
    true,
    512,
    JSON_THROW_ON_ERROR,
);
// The release is named once, by the lock this site is pinned to; the
// identifier inside that lock has to agree with its own file name, and both
// have to name the runtime revision pinned above. Release lock v2: Core and
// Smart are the same `ui` revision, Smart under `distr/smart`.
$expected = [
    'schema_version' => 2,
    'compatibility_id' => basename(RELEASE_LOCK, '.lock.json'),
    'core' => UI_RUNTIME_REVISION,
    'smart' => UI_RUNTIME_REVISION,
    'smart_path' => 'distr/smart',
    'source' => SOURCE_REVISION,
    'builder' => BUILDER_REVISION,
];
$actual = [
    'schema_version' => $release['schema_version'] ?? null,
    'compatibility_id' => $release['compatibility_id'] ?? null,
    'core' => $release['runtime_sources']['core']['commit'] ?? null,
    'smart' => $release['runtime_sources']['smart']['revision'] ?? null,
    'smart_path' => $release['runtime_sources']['smart']['runtime_path'] ?? null,
    'source' => $release['build_inputs']['source']['commit'] ?? null,
    'builder' => $release['build_inputs']['builder']['commit'] ?? null,
];
if ($actual !== $expected || ($release['status'] ?? null) !== 'bounded') {
    throw new RuntimeException('FRAMEWORK_RELEASE_LOCK_MISMATCH');
}

$registryBytes = $git(
    $uiRoot,
    ['show', UI_METADATA_REVISION . ':contracts/generated/framework-contract-registry.json'],
);
$documentationBytes = $git(
    $uiRoot,
    ['show', UI_METADATA_REVISION . ':contracts/generated/documentation-source.json'],
);
$registry = json_decode($registryBytes, true, 512, JSON_THROW_ON_ERROR);
if (($registry['compatibility']['id'] ?? null) !== $expected['compatibility_id']) {
    throw new RuntimeException('FRAMEWORK_REGISTRY_COMPATIBILITY_MISMATCH');
}
$docaraPair = $expected['compatibility_id'];

// The pair's core.runtime, for the sets index ranges below.
$inventory = json_decode(
    $git($uiRoot, ['show', UI_METADATA_REVISION . ':' . ($release['unit_inventory']['path'] ?? '')]),
    true,
    512,
    JSON_THROW_ON_ERROR,
);
$coreRuntime = null;
foreach ($inventory['units'] ?? [] as $unit) {
    if (($unit['id'] ?? null) === 'core.runtime') {
        $coreRuntime = (string) $unit['version'];
    }
}
if ($coreRuntime === null || preg_match('/\A\d+\.\d+\.\d+\z/D', $coreRuntime) !== 1) {
    throw new RuntimeException('FRAMEWORK_CORE_RUNTIME_UNKNOWN');
}
// A range of the sets index: space-separated comparators (>=1.69.0 <2.0.0).
$runtimeAdmits = static function (string $range, string $version): bool {
    $comparators = preg_split('/\s+/', trim($range)) ?: [];
    if ($comparators === [] || $comparators === ['']) {
        return false;
    }
    foreach ($comparators as $comparator) {
        if (preg_match('/\A(>=|<=|>|<|=)?(\d+\.\d+\.\d+)\z/D', $comparator, $match) !== 1) {
            return false;
        }
        $order = version_compare($version, $match[2]);
        $holds = match ($match[1] === '' ? '=' : $match[1]) {
            '>=' => $order >= 0,
            '<=' => $order <= 0,
            '>' => $order > 0,
            '<' => $order < 0,
            '=' => $order === 0,
        };
        if (! $holds) {
            return false;
        }
    }

    return true;
};
// The index row of a pinned set release, by its receipt digest.
$setsIndex = json_decode((string) file_get_contents($projectRoot . '/' . SETS_INDEX), true, 512, JSON_THROW_ON_ERROR);
$setRelease = static function (string $name, array $pinned) use ($setsIndex): array {
    foreach ($setsIndex['releases'] ?? [] as $row) {
        if (($row['set'] ?? null) === $name && ($row['version'] ?? null) === $pinned['version']
            && ($row['source_revision'] ?? null) === $pinned['revision']
            && ($row['receipt_sha256'] ?? null) === $pinned['receipt_sha256']
            && ($row['archive_sha256'] ?? null) === $pinned['archive_sha256']
            && ($row['framework']['pair'] ?? null) === $pinned['framework_release']
        ) {
            return $row;
        }
    }
    throw new RuntimeException('FRAMEWORK_PACKAGE_NOT_INDEXED: ' . $name . ' ' . $pinned['version']);
};

// Each receipt has to be the package this site pins, built from the pinned
// source revision into the pinned archive, beside this release. Docara checks
// the package files against the receipt when it lays them.
$receipts = [];
foreach ($receiptPaths as $receiptPath) {
    $receipt = json_decode((string) file_get_contents($receiptPath), true, 512, JSON_THROW_ON_ERROR);
    $name = is_array($receipt) ? ($receipt['package'] ?? null) : null;
    $pinned = is_string($name) ? (PACKAGES[$name] ?? null) : null;
    $actualPackage = [
        'repository' => $receipt['package_source']['repository'] ?? null,
        'revision' => $receipt['package_source']['revision'] ?? null,
        'path' => $receipt['package_source']['path'] ?? null,
        'archive_sha256' => $receipt['output']['archive_sha256'] ?? null,
        'builder' => $receipt['builder']['revision'] ?? null,
    ];
    if ($pinned === null || isset($receipts[$name])) {
        throw new RuntimeException('FRAMEWORK_PACKAGE_NOT_PINNED: ' . (string) $name);
    }
    $pinnedIdentity = array_intersect_key($pinned, $actualPackage);
    if ($actualPackage !== $pinnedIdentity
        || hash_file('sha256', $receiptPath) !== $pinned['receipt_sha256']
    ) {
        throw new RuntimeException('FRAMEWORK_PACKAGE_RECEIPT_MISMATCH: ' . $name);
    }
    if (($receipt['framework']['release'] ?? null) !== $pinned['framework_release']
        || ($receipt['framework']['source']['revision'] ?? null) !== $pinned['framework_source']
    ) {
        throw new RuntimeException('FRAMEWORK_PACKAGE_RELEASE_MISMATCH: ' . $name . ' is built for '
            . (string) ($receipt['framework']['release'] ?? 'no release'));
    }
    if ($pinned['framework_release'] !== $docaraPair) {
        $row = $setRelease($name, $pinned);
        if (! $runtimeAdmits($row['framework']['core_runtime'] ?? '', $coreRuntime)) {
            throw new RuntimeException('FRAMEWORK_PACKAGE_RUNTIME_NOT_ADMITTED: ' . $name . ' '
                . $pinned['version'] . ' runs over core.runtime ' . (string) ($row['framework']['core_runtime'] ?? 'nothing')
                . ', the pair ' . $docaraPair . ' carries ' . $coreRuntime);
        }
        foreach ($row['requires_sets'] ?? [] as $required) {
            $servedVersion = PACKAGES[$required['id'] ?? '']['version'] ?? null;
            if ($servedVersion === null || ! $runtimeAdmits((string) ($required['range'] ?? ''), $servedVersion)) {
                throw new RuntimeException('FRAMEWORK_PACKAGE_REQUIRED_SET_NOT_SERVED: ' . $name . ' requires '
                    . (string) ($required['id'] ?? '') . ' ' . (string) ($required['range'] ?? ''));
            }
        }
    }
    $receipts[$name] = $receiptPath;
}
if (! $withoutPackages && array_diff(array_keys(PACKAGES), array_keys($receipts)) !== []) {
    throw new RuntimeException('FRAMEWORK_PACKAGE_RECEIPT_MISSING: ' . implode(', ', array_diff(array_keys(PACKAGES), array_keys($receipts))));
}

$projectLockPath = $projectRoot . '/simai-framework.lock.json';
$packageLockPath = $packageRoot . '/docs/site/simai-framework.lock.json';
$stubLockPath = $packageRoot . '/stubs/portable/simai-framework.lock.json';
// Docara decides which ui.* manifests a site may admit, and its catalogue
// describes exactly those (since 3.19 nine, not ui.alert and ui.button alone).
// Read the installed copy before this script writes it below; on a rerun it
// holds what the last run wrote, which carries the same admission.
$shippedLock = json_decode((string) file_get_contents($stubLockPath), true, 512, JSON_THROW_ON_ERROR);
$lock = json_decode(
    $git($projectRoot, ['show', 'HEAD:simai-framework.lock.json']),
    true,
    512,
    JSON_THROW_ON_ERROR,
);
// The registry's source digest is the sha256 of `git archive --format=tar`
// of contracts/generated at the metadata revision, as for every earlier pin.
$contractArchiveHash = hash('sha256', $git($uiRoot, [
    'archive', '--format=tar', UI_METADATA_REVISION, 'contracts/generated',
]));
// Packages are recomputed below from their receipts, or left out.
unset($lock['package_projections']);

$uiSource = $release['runtime_sources']['core'];
$smartSource = $release['runtime_sources']['smart'];
$registryHash = hash('sha256', $registryBytes);
$lock['runtime']['pair_id'] = $docaraPair;
$lock['runtime']['bundle_id'] = $docaraPair
    . '-registry-' . substr($registryHash, 0, 8) . '-verified-commit-candidate-v1';
$lock['runtime']['publication_profile'] = 'verified-commit-candidate-v1';
$lock['runtime']['tag'] = null;
$lock['runtime']['ui'] = [
    'tag' => null,
    'commit' => UI_RUNTIME_REVISION,
    'tree' => 'distr',
    'mount' => 'ui',
    'sha256' => $uiSource['archive_sha256'],
    'files' => count(array_filter(
        preg_split('/\R/', trim($git($uiRoot, ['ls-tree', '-r', '--name-only', UI_RUNTIME_REVISION, 'distr']))) ?: [],
    )),
];
// Smart is the same `ui` commit's distr/smart; Docara reads it from there.
$lock['runtime']['ui_smart'] = [
    'tag' => null,
    'commit' => UI_RUNTIME_REVISION,
    'tree' => 'distr/smart',
    'mount' => 'ui',
    'sha256' => $smartSource['archive_sha256'],
    'files' => count(array_filter(
        preg_split('/\R/', trim($git($uiRoot, ['ls-tree', '-r', '--name-only', UI_RUNTIME_REVISION, 'distr/smart']))) ?: [],
    )),
];
$lock['runtime']['framework_registry'] = [
    'schema_id' => 'simai.framework.contract-registry',
    'compatibility_id' => $docaraPair,
    'profile' => 'plain-assets-v1',
    'relative_path' => 'contracts/generated/framework-contract-registry.json',
    'file_sha256' => $registryHash,
    'source' => [
        'commit' => UI_METADATA_REVISION,
        'tree' => 'contracts/generated',
        'tree_oid' => trim($git($uiRoot, ['rev-parse', UI_METADATA_REVISION . ':contracts/generated'])),
        'mount' => 'contract',
        'sha256' => $contractArchiveHash,
        'files' => 2,
    ],
    'documentation_source' => [
        'schema' => 'docara.documentation_source.v1',
        'relative_path' => 'contracts/generated/documentation-source.json',
        'file_sha256' => hash('sha256', $documentationBytes),
    ],
];
$lock['asset_projection']['source'] = ['provider' => 'simai/ui', 'revision' => UI_RUNTIME_REVISION];
$lock['dynamic_asset_projection']['source'] = ['provider' => 'simai/ui', 'revision' => UI_RUNTIME_REVISION];
// A first approximation the Smart sync below replaces; Docara names Smart
// files `smart/<component>/...` whichever repository carries them.
$smartRuntimePaths = array_values(array_filter(
    preg_split('/\R/', trim($git(
        $uiRoot,
        ['ls-tree', '-r', '--name-only', UI_RUNTIME_REVISION, 'distr/smart'],
    ))) ?: [],
    static fn (string $path): bool => preg_match('~/((?:css|js)/[^/]+\.(?:css|js))$~', $path) === 1
        && ! str_contains($path, '.min.'),
));
$smartRuntimeFiles = [];
foreach ($smartRuntimePaths as $path) {
    $smartRuntimeFiles[substr($path, strlen('distr/'))] = [
        'sha256' => hash('sha256', $git($uiRoot, ['show', UI_RUNTIME_REVISION . ':' . $path])),
    ];
}
$lock['dynamic_asset_projection']['files'] = $smartRuntimeFiles;
$lock['runtime']['components']['sf-alert']['css'] = null;
$lock['runtime_projection']['mount'] = '_docara/vendor/simai-framework/runtime/' . UI_RUNTIME_REVISION . '/distr';
$lock['runtime_projection']['source'] = [
    'provider' => 'simai/ui',
    'revision' => UI_RUNTIME_REVISION,
    'tree_sha256' => $uiSource['archive_sha256'],
];
$lock['runtime_projection']['manifest']['path'] = 'portable/vendor/simai-framework/runtime/'
    . UI_RUNTIME_REVISION . '/runtime-manifest.json';
$lock['runtime_projection']['manifest']['public'] = '_docara/vendor/simai-framework/runtime/'
    . UI_RUNTIME_REVISION . '/runtime-manifest.json';

// Same pair as the installed Docara: admit the manifests it ships. Another
// pair keeps the manifests this site's lock already admits.
if (($shippedLock['runtime']['pair_id'] ?? null) === $docaraPair && is_array($shippedLock['manifests'] ?? null)) {
    $lock['manifests'] = $shippedLock['manifests'];
    // And the Loader facts Docara records for a component (sf-close and
    // sf-button-close load through cl-button-close since 3.20).
    foreach ($shippedLock['runtime']['components'] ?? [] as $tag => $component) {
        if (is_array($component) && isset($component['loader'], $lock['runtime']['components'][$tag])) {
            $lock['runtime']['components'][$tag]['loader'] = $component['loader'];
        }
    }
}
ksort($lock['manifests'], SORT_STRING);
foreach (array_keys($lock['manifests']) as $key) {
    // ui.button-copy -> ui-button-copy.json
    $manifestName = str_replace('.', '-', $key) . '.json';
    $manifestPath = $packageRoot . '/resources/framework/manifests/' . $manifestName;
    if (! is_file($manifestPath)) {
        throw new RuntimeException('FRAMEWORK_MANIFEST_MISSING: ' . $manifestName);
    }
    $manifest = json_decode((string) file_get_contents($manifestPath), true, 512, JSON_THROW_ON_ERROR);
    // Rewrite only a manifest of another pair: decoding to arrays turns the
    // empty objects some manifests hold ({} presets) into lists.
    if (($manifest['provenance']['upstream_revision'] ?? null) !== UI_RUNTIME_REVISION) {
        $manifest['provenance']['upstream_revision'] = UI_RUNTIME_REVISION;
        $writeJson($manifestPath, $manifest);
    }
    $lock['manifests'][$key]['sha256'] = hash_file('sha256', $manifestPath);
}

$copyBytes($registryBytes, [
    $projectRoot . '/contracts/generated/framework-contract-registry.json',
    $projectRoot . '/contract/contracts/generated/framework-contract-registry.json',
    $packageRoot . '/docs/site/contracts/generated/framework-contract-registry.json',
    $packageRoot . '/stubs/portable/contracts/generated/framework-contract-registry.json',
]);
$copyBytes($documentationBytes, [
    $projectRoot . '/contracts/generated/documentation-source.json',
    $projectRoot . '/contract/contracts/generated/documentation-source.json',
    $packageRoot . '/docs/site/contracts/generated/documentation-source.json',
    $packageRoot . '/stubs/portable/contracts/generated/documentation-source.json',
]);

$writeJson($projectLockPath, $lock);
$writeJson($packageLockPath, $lock);
$writeJson($stubLockPath, $lock);

$runtimeBase = $packageRoot . '/resources/portable/vendor/simai-framework/runtime/' . UI_RUNTIME_REVISION;
if (! is_dir($runtimeBase) && ! mkdir($runtimeBase, 0755, true) && ! is_dir($runtimeBase)) {
    throw new RuntimeException('FRAMEWORK_RUNTIME_DIRECTORY_FAILED');
}
$writeJson($runtimeBase . '/runtime-manifest.json', [
    'schema' => 'docara.framework_runtime_assets.v1',
    'root' => 'distr',
    'source' => $lock['runtime_projection']['source'],
    'files' => [],
    'packet_sha256' => hash('sha256', ''),
]);

$runPhp = static function (array $arguments) use ($packageRoot): array {
    $pipes = [];
    $process = proc_open([PHP_BINARY, ...$arguments], [
        1 => ['pipe', 'w'],
        2 => ['pipe', 'w'],
    ], $pipes, $packageRoot);
    if (! is_resource($process)) {
        throw new RuntimeException('FRAMEWORK_SYNC_PROCESS_FAILED');
    }
    $stdout = stream_get_contents($pipes[1]);
    $stderr = stream_get_contents($pipes[2]);
    fclose($pipes[1]);
    fclose($pipes[2]);
    $status = proc_close($process);
    if ($status !== 0) {
        throw new RuntimeException('FRAMEWORK_SYNC_FAILED: ' . trim((string) $stderr));
    }

    return json_decode((string) $stdout, true, 512, JSON_THROW_ON_ERROR);
};

$coreReceipt = $runPhp([$packageRoot . '/scripts/sync-framework-rule-registry.php', $uiRoot]);

/* Docara projects a component as its css and js entrypoint plus whatever the
   stylesheet references. A component that ships data files -- the flag sets are
   fetched by the component at runtime, by a URL it builds itself -- has nothing
   pointing at them from CSS, so the projection leaves them behind and the site
   falls back to emoji while the pair itself carries the files.

   Until the projection learns about declared asset directories, this build
   carries them itself. The list is explicit on purpose: a directory appears here
   because a component was read and found to need it, not because a glob matched.
   Generalising this belongs in Docara, and is written up in the handoff. */
$componentAssetDirectories = ['component/flag/flags'];
$runtimeDistribution = $runtimeBase . '/distr';
$carried = 0;
foreach ($componentAssetDirectories as $directory) {
    $listing = trim($git($uiRoot, ['ls-tree', '-r', '--name-only', UI_RUNTIME_REVISION, 'distr/' . $directory]));
    foreach (preg_split('/\R/', $listing) ?: [] as $sourcePath) {
        if ($sourcePath === '' || str_ends_with($sourcePath, '.gz')) {
            continue;
        }
        $target = $runtimeDistribution . '/' . substr($sourcePath, strlen('distr/'));
        if (! is_dir(dirname($target)) && ! mkdir(dirname($target), 0755, true) && ! is_dir(dirname($target))) {
            throw new RuntimeException('FRAMEWORK_ASSET_DIRECTORY_FAILED: ' . $sourcePath);
        }
        file_put_contents($target, $git($uiRoot, ['show', UI_RUNTIME_REVISION . ':' . $sourcePath]), LOCK_EX);
        chmod($target, 0644);
        $carried += 1;
    }
}
/* The site serves the runtime to whoever opens it, so it redistributes the
   third-party code inside those files. Lit, Floating UI and the Material fonts
   ask for their notice to travel with them, and the pair carries that notice as
   a contract file; the projection takes css and js, so it has to be named. */
$runtimeNoticeFiles = ['core/contracts/third-party-notices.v1.json'];
foreach ($runtimeNoticeFiles as $noticePath) {
    $target = $runtimeDistribution . '/' . $noticePath;
    if (! is_dir(dirname($target)) && ! mkdir(dirname($target), 0755, true) && ! is_dir(dirname($target))) {
        throw new RuntimeException('FRAMEWORK_NOTICE_DIRECTORY_FAILED: ' . $noticePath);
    }
    file_put_contents($target, $git($uiRoot, ['show', UI_RUNTIME_REVISION . ':distr/' . $noticePath]), LOCK_EX);
    chmod($target, 0644);
    $carried += 1;
}

$smartReceipt = $runPhp([$packageRoot . '/scripts/sync-framework-smart-runtime.php', $uiRoot]);
$viewUtilitiesPath = $packageRoot . '/resources/framework/view-utilities.json';
$viewUtilities = json_decode((string) file_get_contents($viewUtilitiesPath), true, 512, JSON_THROW_ON_ERROR);
$viewUtilities['compatibility_id'] = $docaraPair;
$viewUtilities['registry_sha256'] = $registryHash;
$writeJson($viewUtilitiesPath, $viewUtilities);
copy($packageLockPath, $projectLockPath);

// Product component packages, each from its receipt, recorded in this site's
// lock only. Their bytes go to the installed Docara copy (ignored here) and
// from there into the built site.
$packageReceipts = [];
foreach ($receipts as $name => $receiptPath) {
    $from = dirname($receiptPath);
    $syncReceipt = $receiptPath;
    if (PACKAGES[$name]['framework_release'] !== $docaraPair) {
        // Docara lays a package beside the lock's pair only. Its projection
        // reads from the receipt the package identity, the output's archive and
        // file hashes and the framework source, never the release: a copy that
        // names the served pair gives the projection this release would have
        // beside it. The copy lives in a temporary folder and is removed.
        $receipt = json_decode((string) file_get_contents($receiptPath), true, 512, JSON_THROW_ON_ERROR);
        $receipt['framework']['release'] = $docaraPair;
        $syncDirectory = sys_get_temp_dir() . '/ui-doc-package-' . $name . '-' . bin2hex(random_bytes(6));
        if (! mkdir($syncDirectory, 0700)) {
            throw new RuntimeException('FRAMEWORK_PACKAGE_SYNC_DIRECTORY_FAILED: ' . $name);
        }
        $syncReceipt = $syncDirectory . '/package-receipt.json';
        $writeJson($syncReceipt, $receipt);
    }
    try {
        $packageReceipts[$name] = $runPhp([
            $packageRoot . '/scripts/sync-framework-package-runtime.php',
            '--receipt', $syncReceipt,
            '--from', $from,
            '--lock', $projectLockPath,
        ]);
    } finally {
        if ($syncReceipt !== $receiptPath) {
            unlink($syncReceipt);
            rmdir(dirname($syncReceipt));
        }
    }
    $packageReceipts[$name]['built_for'] = PACKAGES[$name]['framework_release'];
}

fwrite(STDOUT, json_encode([
    'schema' => 'ui-doc.framework_materialization.v1',
    'status' => 'pass',
    'release_lock' => UI_METADATA_REVISION . ':' . RELEASE_LOCK,
    'candidate' => [
        'ui_metadata' => UI_METADATA_REVISION,
        'ui_runtime' => UI_RUNTIME_REVISION,
        'source' => SOURCE_REVISION,
        'builder' => BUILDER_REVISION,
        'packages' => $withoutPackages ? [] : PACKAGES,
    ],
    'core_projection' => $coreReceipt,
    'smart_projection' => $smartReceipt,
    'package_projections' => $packageReceipts,
    'project_lock_sha256' => hash_file('sha256', $projectLockPath),
    'owner_source_modified' => false,
], JSON_THROW_ON_ERROR | JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES) . "\n");
