---
title: "Distributions and releases"
description: "Learn how a source revision becomes a framework release and how to identify its distribution files and npm package."
---

# Distributions and releases

A project loads the built files from a single release. This page explains where they come from, how the release record identifies them, and how to obtain the same release through npm or a self-hosted copy.

## Source and built files

The framework is developed in the `ui-source` repository. The `ui-builder` tool builds a distribution from an exact source revision. The same tool builds a [product component package](/en/guide/introduction/structure/#product-component-packages) from the product's component directory against a pinned framework source revision.

| Repository | Contents | Distribution directory |
|:---|:---|:---|
| `ui` (framework) | Core, tokens, utilities, class-based components, smart components, Loader, and loading rules | `distr/` |

The `ui` repository is **generated**. Make fixes in the source and rebuild the distribution. If you edit `distr/` directly in a project, the next upgrade silently overwrites those edits.

Projects can serve the built CSS, JavaScript, fonts, and JSON from a static web server or CDN without installing the builder. In the full distribution, each module stylesheet or script has a minified version (`<name>.min.css`, `<name>.min.js`) that Loader uses by default and a readable version for debugging. See [Minified files](/en/guide/connection/loader/#minified-files). The `ui` repository also includes a `.gz` copy alongside each file for servers that support precompressed assets. The smaller [npm package](#npm-package) omits gzip copies and the readable versions of utility and component modules.

## Release and release record

Smart components render with class-based component styles and depend on the base class in Core. See [Component directory and manifest](/en/guide/smart-components/folder/). The complete distribution is therefore tested and published as one **release**. Pin one release for both Core and smart components.

A release corresponds to one build commit in `ui`. Its identifier includes the first 12 characters of that commit:

| Item | Value for release `ui-da57c86bfa12` |
|:---|:---|
| Release ID | `ui-da57c86bfa12` |
| Full `ui` commit for a self-hosted distribution or project pin | `da57c86bfa12fe4449c50b5a412028220d5beb3b` |
| Version of the `@simai-studio/ui` npm package for CDN URLs | `5.20261128.1600` |
| `ui-source` commit for a package's `framework.lock.json` | `a3c7589a8d328ec67a2e7293aa83067c07e32c4a` |
| `ui-builder` commit | `58fc73027f3b40a9f6fcc82f67e89542e4f1fb05` |
| Release record | `contracts/releases/ui-da57c86bfa12.lock.json` in `ui`, added in commit `cd0a3bce4da73a3abcaa319add5a94bb8c5c3e11` |
| `pro` product package built for this release | `simai/ui-pro` at `cfaab360bb397013e3eadec139b60b9d9b9f14e4`. See [Product component packages](/en/guide/introduction/structure/#product-component-packages). |

**Use the full commit for a self-hosted copy and the npm version for CDN URLs.** Releases have no Git tag: the release record sets `tag` to `null`. A reference such as `simai/ui@ui-da57c86bfa12` therefore does not exist. See [npm package](#npm-package).

For each release, `ui/contracts/releases/` contains a **release record** named `ui-<revision>.lock.json`, following `contracts/schema/framework-release-lock.v2.schema.json`. It records the release revision, the last commit that wrote each part of the distribution (`distr` and `distr/smart`), the source and builder revisions, and archive checksums. Use it to verify that the files on a server match the tested release.

**Read the record from the current `main` branch of `ui`.** The record is added in a separate commit after the build commit, so the build commit itself does not yet contain `contracts/releases/ui-<revision>.lock.json`. The branch also holds records of earlier releases.

**Release order.** The record contains no date, and hash-based IDs do not indicate which release is newer. List the commits that added the records to see the releases in order, newest first:

```bash
git log --diff-filter=A --format='%cs %s' -- 'contracts/releases/ui-*.lock.json'
```

Use these fields in the record:

| Field | Meaning |
|:---|:---|
| `compatibility_id` | Release ID, `ui-<revision>` |
| `runtime_sources.core.commit` | Full `ui` commit. Use it for a self-hosted copy. Its timestamp determines the npm version. |
| `runtime_sources.core.tag` | `null` for an untagged release |
| `runtime_sources.core.runtime_tree` | Git tree ID of `distr/` at that commit |
| `runtime_sources.core.archive_sha256` | SHA-256 digest of `git archive --format=tar <commit> distr` |
| `runtime_sources.smart` | Corresponding information for `distr/smart/` |
| `build_inputs.source.commit` | Full `ui-source` commit used to build the release and pinned in a product package's `framework.lock.json`. See [Product component packages](/en/guide/introduction/structure/#product-component-packages). |
| `build_inputs.builder.commit` | `ui-builder` commit used to build the release |

**Obtain the release files.** Take `distr/` from `simai/ui` at the full release commit and verify it against the record:

```bash
git archive --format=tar da57c86bfa12fe4449c50b5a412028220d5beb3b distr | shasum -a 256
# matches runtime_sources.core.archive_sha256
git rev-parse da57c86bfa12fe4449c50b5a412028220d5beb3b:distr
# matches runtime_sources.core.runtime_tree
```

The `VERSION` file helps readers navigate the changelog. Use the release ID to establish compatibility.

**Product package builds** include a receipt listing package file checksums and the framework release used for building and testing. Build the package against the framework source revision that produced that release. See [Product component packages](/en/guide/introduction/structure/#product-component-packages).

## npm package

Each release is published as the [`@simai-studio/ui` npm package](https://www.npmjs.com/package/@simai-studio/ui). Both jsDelivr and unpkg serve package files at versioned URLs.

| CDN | `distr/` URL for release `ui-da57c86bfa12` |
|:---|:---|
| jsDelivr | `https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261128.1600/distr/` |
| unpkg | `https://unpkg.com/@simai-studio/ui@5.20261128.1600/distr/` |

Set `window.sfPath` to the directory URL. The Core stylesheet and script are at `core/css/core.css` and `core/js/core.js` beneath it. See [Load order](/en/guide/connection/project-setup/#load-order).

**Package version.** The version is derived from the release commit's UTC timestamp using `5.<year><month><day>.<hour><minute>`. The final segment has no leading zeros: 09:05 UTC produces `905` and 15:59 produces `1559`. The commit identifies the release. The version locates it in npm. The package's `package.json` maps the version to its release in the `simai` field:

```bash
npm view @simai-studio/ui@5.20261128.1600 simai
# { release: 'ui-da57c86bfa12', commit: 'da57c86bfa12fe4449c50b5a412028220d5beb3b' }
```

**Package contents.** The package includes the release's `distr/` directory with two differences from the `ui` repository. Core (`distr/core/`) includes both readable and minified files, while utility, component, and smart component modules ship only as `<name>.min.css` and `<name>.min.js`. The package also omits `.gz` copies. Loader uses minified modules by default and falls back to them in debug mode when readable modules are unavailable. For readable module files, use the full distribution from `ui`. See [Minified files](/en/guide/connection/loader/#minified-files). Beside `distr/`, `package-manifest.json` lists the release, commit, version, and SHA-256 digest of every package file in the `sha256-…` format accepted by the `integrity` attribute.

**Check that a version has been published before requesting it from a CDN.** jsDelivr caches `404` responses. A URL requested too early can continue returning that response after publication. Check the available versions with `npm view @simai-studio/ui versions`.

For self-hosting, obtain the full `distr/` directory from `simai/ui` at the release commit. It includes readable module files and `.gz` copies. See [CDN or self-hosted files](/en/guide/connection/project-setup/#cdn-or-self-hosted-files).

## Match a product package to a release

Each SIMAI Pro package targets a specific framework release. The shared [package index](https://github.com/simai/ui-pro/releases/download/package-index/releases.json) lists compatible packages by framework release in `by_framework`, newest first. Under `packages`, each entry has a readable version such as `1.20261030.1242` for comparing builds. Pin the package by its `pro-<12>` ID.

## Pinning a release instead of `main` or `latest`

The `main` branch and `latest` reference can change over time. A project that loads files from `main` can silently start using a different build that has never been tested with its pages.

Always pin a working project to one framework release. Use the full commit for a self-hosted copy or the exact npm version for a CDN. The npm `latest` tag can move as well. If a product package is installed, its receipt must name the same framework release.
