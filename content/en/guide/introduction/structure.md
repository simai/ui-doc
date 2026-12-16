---
title: "Framework structure"
description: "See how the framework source becomes a distribution that projects can pin and load."
---

# Framework structure

The framework includes source repositories, prebuilt distributions, releases, product component packages, the Loader, and documentation. This page explains what each contains and how they fit together.

## Source and distributions

Framework development takes place in the source repository. Projects use prebuilt distributions.

| Repository | Purpose | Where to make changes |
|:---|:---|:---|
| [`simai/ui-source`](https://github.com/simai/ui-source) | Source for Core, the Loader, utilities, components, smart components, host ports, contracts, and tests | Make framework changes here |
| [`simai/ui-builder`](https://github.com/simai/ui-builder) | Reproducible builds of distributions and packages from source using [`sf-build`](#build-a-package-with-sf-build) | Edit the build tool here |
| [`simai/ui`](https://github.com/simai/ui) | Framework distribution in `distr/`, including Core, the Loader, utilities, components, smart components, and loading rules | Generated from source |
| [`@simai-studio/ui`](https://www.npmjs.com/package/@simai-studio/ui) (npm) | The same release packaged for CDN delivery, with the full Core and minified modules. See [npm package](/en/guide/connection/delivery/#npm-package). | Published from `ui` |
| [`simai/ui-doc`](https://github.com/simai/ui-doc) | Public documentation | Edit documentation here |

The `ui` distribution contains everything a page needs. **Core** (`distr/core`) includes the core styles, tokens, themes, Loader, and shared smart component base (`core/js/smart-base.js`). All smart components on a page use the same base. The other directories contain utilities (`distr/utility`), components (`distr/component`), loading rules (`distr/rule`), and smart components (`distr/smart`). Smart components require Core.

Build `ui` from source. The next build overwrites any edits made directly to the distribution.

Each `ui` release is also available as the `@simai-studio/ui` npm package. Its version derives from the release commit's timestamp, and the release identifies the commit. See [npm package](/en/guide/connection/delivery/#npm-package).

Each product maintains and distributes its own product-specific smart components. See [Product component packages](#product-component-packages).

## Release

A **release** is a build of `ui` in which Core, utilities, components, and smart components have been checked together. Its ID has the form `ui-<revision>`, where the revision is the first 12 characters of the build commit in `ui`. Its release record is `contracts/releases/ui-<revision>.lock.json`. A release ID is distinct from a Git tag. Use the full commit from the release record in URLs and project pins. See [Release and release record](/en/guide/connection/delivery/#release-and-release-record).

Pin the entire release. The `main` branch and the name `latest` can change without notice. See [Distribution](/en/guide/connection/delivery/), [Pin a release](/en/guide/connection/versions/), and [Update a project](/en/guide/connection/updating/#how-to-update-a-project).

## Product component packages

**Each component belongs to the project that maintains it.** The framework contains general-purpose components. The public `simai/ui-pro` repository (SIMAI Pro) maintains advanced smart components shared by several SIMAI products, including administration and conversation components. Products receive them as a prebuilt **product package**. The `pro` package contains the admin components `sf-table`, `sf-data-view`, `sf-property-view`, and `sf-admin-menu`; the conversation components `sf-chat-window`, `sf-thread-list`, `sf-message-log`, `sf-chat-message`, `sf-chat-composer`, and `sf-chat-interlocutor`; the `sf-mail-*` email editor components; and `sf-content-editor`. See the smart component reference for details. The framework itself provides `sf-confirm-change` for confirming changes.

The package source is in the `components` directory of `simai/ui-pro`. You can choose the PolyForm Small Business 1.0.0 or PolyForm Noncommercial 1.0.0 license, or request a commercial license from SIMAI. Within Larena, the package uses the Larena license. The package follows the [`simai.component-package` standard](/en/guide/standards/map/#component-package-simai-component-package) and uses only the documented extension points (see [Principles](/en/guide/introduction/principles/), principle 8). Edition 1.1.1 of the standard pins manifest schema 2.5.0. The earlier edition, 1.0.0, pinned schema 2.2.0. The requirements are the same.

The package was previously named `larena`. Until January 1, 2027, the Loader accepts `SF_BOOT_CONFIG.packages.larena` as a declaration of `pro`, using the same base path and rules, and records each declaration in `SF.deprecations`. The same builds are available under the old name in the `larena-<12>` releases of `simai/larena-ui`.

A product package has the following structure:

- **Source location.** The package can live at the root of the product's UI repository or in a subdirectory. It follows the framework source layout. Each component has its own `src/smart/<folder>/` with an `index.js` entry point, a `rule.js` loading rule, a `smart.manifest.json` manifest, templates, and styles. See [Component directory](/en/guide/smart-components/folder/#component-directory). Package tests go in `tests/`. The build takes only `src/`, `tests/`, and `docs/` from the package directory. Here is a complete single-component package:

  ```text
  acme-ui/
    framework.lock.json              revision of Framework, that the package uses
    sf-build.config.json             build settings
    src/smart/acme-counter/
      index.js                       component class
      rule.js                        load rule
      smart.manifest.json            manifest
      js/templates/default.js        built-in template
      js/templates/default.css       template styles
    tests/acme-counter.test.mjs      package tests
  ```

  The [component folder guide](/en/guide/smart-components/folder/#component-directory) lists the files in each directory. See [Component folder and manifest](/en/guide/smart-components/folder/) for the manifest requirements.
- **Imports and styles.** Use relative paths to import the framework, just as built-in components do. The base class is the default export of `smart-base`. Use named imports for the other exports:

  ```js
  import SfBaseElement from '../../core/js/smart-base';
  import {pageText} from '../../core/js/page-language';
  import {html} from 'lit';
  ```

  A named import such as `import {SfBaseElement} from '../../core/js/smart-base'` lets the build finish, but the class is undefined and the element never registers. The builder overlays the package on the framework source so relative imports resolve. The component gets `lit` and its directives, `smart-base`, `page-language`, `position`, and `control-spacing` from the [shared smart component base](/en/guide/connection/loader/#shared-smart-component-base) at runtime. The build bundles other imports into the component file.

  Put component styles next to the template in `js/templates/default.css`, import them from the template with `import './default.css'`, and declare `css: true` in the loading rule. The build writes the styles to `<folder>/css/<folder>.css`. Use the framework's [cascade layers](/en/guide/colour/cascade-layers/): put appearance in `@layer sf.components` and states in `@layer sf.states`.
- **Framework revision.** The package's root `framework.lock.json` pins the exact framework source revision that supplies the base class, helper modules, and field renderers. A package can add files alongside framework files but cannot replace them.

  ```json
  {
    "schema": "simai.framework.product-package-source-lock.v1",
    "package": "shop",
    "source": {
      "repository": "simai/ui-source",
      "revision": "4b03a636dfc51e23d0976e230eca0d18730b031c"
    }
  }
  ```

  Use the exact `schema` string shown above. Set `source.repository` to `simai/ui-source` and `source.revision` to the full source commit used to build your framework release. Find it in `build_inputs.source.commit` in the [release record](/en/guide/connection/delivery/#release-and-release-record). This example uses the source revision for `ui-22467e65a6a9`. If you include the optional `package` field, it must match the package name in the build. The builder reads no other fields.
- **Component rule.** Define exactly one rule named `cl-<folder>` in `src/smart/<folder>/rule.js`. Use plain data and omit regular expressions, functions, and the `package` field:

  ```js
  SF.RuleLoader['cl-catalog'] = {
    tags: ['shop-catalog'],
    type: 'smart',
    mode: 'smart',
    js: true,
    css: true,
    relation: [{name: 'cl-icons'}, {name: 'cl-pagination'}],
  };
  ```

  In `relation`, list the rules for every framework element the component renders. Include smart components (`cl-icons` for `<sf-icon>`) and class-based components used by the template (`buttons` for `sf-button`, `icons` for `sf-icon` classes). Use each rule's `name` from the release's `distr/rule/rule.json`. If you omit a dependency, that component's styles load only when another element on the page requests them. For example, package buttons may appear unstyled on an otherwise empty page.

  Both `sf-build package` and `sf-build verify package` warn about missing dependencies and name the rules to add. They check template tags, elements created with `createElement` or `SF.create`, and declarations such as `component: {type: …}`. Elements explicitly loaded with `SF.Loader.ensureSmartElementLoaded` do not trigger a warning. These warnings allow the build to continue.

  The builder combines the individual rules into one [package rules file](/en/guide/connection/loader/#component-packages).
- **Element names.** Prefix new tags with the package owner's name, as in `shop-catalog`. The Loader recognizes any tag listed in a package rule. Only package rules can claim tags outside the `sf-` namespace. Components moved from the framework into a package retain their original names under the [component package standard](/en/guide/standards/map/#component-package-simai-component-package). Examples in `pro` include `sf-table`, `sf-data-view`, `sf-property-view`, and `sf-admin-menu`. Name the directory after the full tag, including the owner prefix (for example, `acme-counter`). The resulting rule name (`cl-acme-counter`) stays distinct from framework rules.
- **Tests.** The package owner runs package tests and browser checks against the pinned revision and the built package before using it. `sf-build` does not run these tests. Keep the build workspace using `--workspace` and `--keep-workspace` (see [Build a package with sf-build](#build-a-package-with-sf-build)). Its `wave-1/overlay` directory contains the framework source with the package's `src/`, `tests/`, and `docs/` overlaid. Tests can use the same paths as framework tests. Write `tests/*.test.mjs` files for the built-in Node.js test runner. Both test suites share `tests/`, so select package tests by prefix, for example `node --test tests/acme-*.test.mjs`. Run `node scripts/sf-contract.mjs build` in the same directory to check all manifests against the schema. Exit code 0 means they passed. The build has already installed the dependencies for these commands. A minimal package test checks its manifest:

  ```js
  // tests/acme-counter.test.mjs
  import test from 'node:test';
  import assert from 'node:assert/strict';
  import {readFileSync} from 'node:fs';

  test('acme-counter declares its tag', () => {
    const manifest = JSON.parse(readFileSync('src/smart/acme-counter/smart.manifest.json', 'utf8'));
    assert.equal(manifest.custom_element, 'acme-counter');
  });
  ```

- **Build.** The [sf-build tool](#build-a-package-with-sf-build) in `ui-builder` overlays the package on the pinned framework source and builds it twice. Both builds must match byte for byte. The resulting `smart/` directory contains `rule.js` and one directory per component with `<folder>/js/<folder>.js`, plus `<folder>/css/<folder>.css` for components with styles. The Loader uses the accompanying minified `.min.js` and `.min.css` files by default. Make changes in the source and regenerate the output.
- **Distribution.** The product ships the built `smart/` directory with the framework release used to build it. Build artifacts are distributed outside Git, without a separate build repository. For `pro`, use the Larena distribution or a [prebuilt package release](#prebuilt-pro-package) from the source repository, `simai/ui-pro`. The receipt identifies the required framework release. Declare the package on the page as `SF_BOOT_CONFIG.packages.<name> = {base: '<path>/smart'}`. The Loader fetches [the rules file](/en/guide/connection/loader/#component-packages) at `<base>/rule.js`. During deployment, place `smart/` under a path containing the receipt's `package_source.revision`. Write that path into the page configuration or template that emits `SF_BOOT_CONFIG`. This keeps the base path and receipt in sync.
- **Package receipt.** Every package build comes with a receipt. Projects use it to pin the package, as described below.
- **License.** Package components use the product's license. The framework (`ui`) uses Apache 2.0. See [Principles](/en/guide/introduction/principles/).

The **package receipt**, `package-receipt.json`, identifies its format as `simai.framework.product-package-receipt` in `schema_id` and stores the major version in `schema_version`. It records the inputs, tools, and output of the build.

| Field | Contents |
|:---|:---|
| `package` | Package name |
| `loader` | Page configuration: `SF_BOOT_CONFIG.packages.<name>.base`, the `smart` directory, and the `smart/rule.js` rules file |
| `package_source` | Repository, revision, package directory path, and Git tree for that directory |
| `licence` | A `{ref}` object derived from the package directory's `package.json` at the build revision. Its `license` field contains an SPDX identifier, a `LicenseRef-…` identifier, or an SPDX expression. For `pro` the object is `{"ref": "PolyForm-Small-Business-1.0.0 OR PolyForm-Noncommercial-1.0.0 OR LicenseRef-SIMAI-Commercial"}`. A missing `package.json`, missing `license`, or `UNLICENSED` value prevents receipt generation. |
| `framework` | Framework source revision and corresponding `ui-<revision>` release, or `null` if no such release exists |
| `builder` | Builder revision and whether the working tree was clean |
| `node` | Node.js version used for the build |
| `output` | File count, file manifest checksum (`manifest_sha256`), and the name and checksum (`archive_sha256`) of `package-<name>.tar` |
| `required_files` | SHA-256 and size for each required file: the rules file, each component script, and any stylesheet declared by its rule |
| `inventory` | Component and rule counts, plus the rule, directory, JS and CSS availability, and dependencies for each tag |
| `package_reference` | Comparison with the package reference in the framework release: `{path, release, status}`. Possible statuses are `agrees`, `absent`, `no-release`, and `not-checked`. A new package normally reports `absent` when the release has no reference for it. This produces a warning. |
| `files` | SHA-256 and size for every package file |
| `claims` | `production_ready: false`. The receipt makes no production readiness claim. |

One command, [`sf-build package`](#build-a-package-with-sf-build), builds the package twice and issues the receipt. The output contains `smart/`, `package-receipt.json`, and a deterministic `package-<name>.tar` archive.

When using a receipt:

- A receipt is issued only after verification and a byte-for-byte match between builds.
- With `--ui`, the builder also checks that each dependency resolves to a package or release rule, that package and framework tags do not collide, and that any release reference at `distr/core/contracts/packages/<name>.package.json` agrees with the package rules. A missing reference produces a warning.
- [Pin the framework release and the package together](/en/guide/connection/versions/). Record `package`, `package_source.revision`, `framework.release`, `output.manifest_sha256` (or `output.archive_sha256`), and the checksums from `required_files`. Compare the files served by your project with these values.
- To update, start with a published framework release. Pin its source revision in the package's `framework.lock.json`, run the package tests, rebuild the package, and obtain a new receipt.

The framework retains the host ports and their test suites, field renderers, and composition editor parts. Product components access application data through a [public framework port](/en/guide/smart-components/data/#port). The application implements its host and checks it against the [port contract and test suite](/en/guide/standards/ports/).

### Build a package with `sf-build`

**`sf-build`** builds both the framework and component packages. The `ui-builder` repository provides a CLI (`bin/sf-build.js`) and a Node.js API (`libs/api.js`). The CLI parses arguments and calls the API, so both interfaces produce the same result.

**Access.** The `ui-builder` and `ui-source` repositories and the `ui` distribution are public under Apache 2.0. Building a package requires working copies of both repositories (see the requirements below). Public source revisions in `simai/ui-source` are available starting with release `ui-82fc0ba882ba`. Building against an earlier release requires access to the private source history archive through the framework team.

`sf-build` checks package structure, rules, reproducibility, and the receipt. Package tests must check component manifests against schema 2.5.0, as required by `manifest-conforms` in the [component package standard](/en/guide/standards/map/#component-package-simai-component-package).

**Commands**

| Command | Action | Output in `--out` |
|:---|:---|:---|
| `sf-build package` | Builds twice against the revision pinned in `framework.lock.json`, compares the builds, and issues a receipt | `smart/…`, `package-receipt.json`, `package-<name>.tar` |
| `sf-build framework` | Builds Core, components, utilities, and smart components twice from the `ui-source` working copy and compares the results | `core/`, `component/`, `utility/`, `smart/`, and `build-report.json` |
| `sf-build verify package`, `sf-build verify framework` | Builds twice and compares the results | None. Use `--workspace` to retain both builds. |
| `sf-build receipt --report <report.json>` | Issues a receipt from the report of a verified package build | With `--out`, the same output as `sf-build package` |

Run `sf-build --help` for all options. Common options include `--config`, `--name`, `--package-root`, `--package-revision`, `--package-repository`, `--ui-source`, `--ui`, `--out`, `--replace-out`, `--workspace`, `--keep-workspace`, and `--json`.

**Configuration file: `sf-build.config.json`**

Place `sf-build.config.json` next to the package directory or at the repository root. The format is `simai.sf-build.config`; its schema is `schemas/sf-build.config.v1.schema.json` in `ui-builder`. This example builds the `acme` package from `resources/ui`:

```json
{
  "schema": "simai.sf-build.config.v1",
  "package": { "name": "acme", "kind": "components", "path": "resources/ui" },
  "framework": { "source": "../ui-source" },
  "out": "public/vendor/acme-ui"
}
```

| Field | Required | Purpose |
|:---|:---|:---|
| `schema` | Yes | The versioned `simai.sf-build.config` format name shown above. See [Names and versions](/en/guide/standards/map/#names-and-versions). |
| `package.name` | Yes | The key in `SF_BOOT_CONFIG.packages` and the name registered by the rules file. Start with a lowercase letter and use lowercase ASCII letters, digits, and hyphens. |
| `package.kind` | Yes | Package kind. Use `components` for a component package. |
| `package.path` | No | Directory containing `framework.lock.json` and `src/smart/<folder>/`. Defaults to the configuration file's directory. |
| `package.revision` | No | Package repository commit to build. Defaults to `HEAD`. The builder reads committed files only. |
| `package.repository` | No | Repository ID for the receipt, such as `simai/acme`. Defaults to the GitHub repository from the `origin` remote. |
| `framework.source` | No | A working copy of `ui-source` containing the revision pinned in the package's `framework.lock.json`. |
| `framework.ui` | No | A working copy of `ui`. The builder finds the release corresponding to the pinned source revision and checks the package against it. Use a checkout that already contains the [release record](/en/guide/connection/delivery/#release-and-release-record), such as the current `main` branch. |
| `out` | No | Output directory. |
| `workspace` | No | A new directory for each run, outside `ui-builder`, the package repository, and `ui-source`. Defaults to a temporary directory. |

Configuration rules:

- The schema rejects unknown fields.
- Relative paths resolve from the directory containing the configuration file.
- CLI and API arguments override environment variables (`SF_BUILD_UI_SOURCE`, `SF_BUILD_UI`), which override file settings. A build server can specify its own checkouts without changing the file.
- Without `--config`, the `package` and `verify package` commands use `sf-build.config.json` in the current directory if present.

**Output directory: `--out`**

The `--out` option (or `out` configuration field) selects the output directory. For a package it contains:

- `smart/`: component files such as `smart/<folder>/js/<folder>.js` and `smart/<folder>/css/<folder>.css`, plus the `smart/rule.js` rules file. Set [`SF_BOOT_CONFIG.packages.<name>.base`](/en/guide/connection/loader/#component-packages) to this directory.
- `package-receipt.json`: the [package receipt](#product-component-packages).
- `package-<name>.tar`: a deterministic archive of the same build.

Output directory rules:

- The builder stages the result in a neighboring temporary directory and checks its files against the receipt before moving it into `--out`.
- Replacing a nonempty `--out` requires `--replace-out` and a file written by `sf-build` (`package-receipt.json` or `build-report.json`). The builder preserves directories it did not create.
- The output directory cannot contain the builder, the package directory, or the `ui-source` working copy. It cannot be inside the build workspace.
- The `--workspace` directory must be new and outside `ui-builder`, the entire package repository, and `ui-source`. A path inside the package repository, such as a sibling `build/` directory next to the source, produces exit code `2` (`USAGE`) and the message `workspace root must be outside the builder, the package repository and ui-source`.
- `sf-build package` requires either `--out` or `--workspace`. Without `--out`, the build and receipt stay in the workspace.
- After a successful run with `--out`, the builder removes its temporary workspace. On failure, it retains the workspace for diagnosis.

**JSON output**

With `--json`, the CLI writes one `simai.sf-build.result` JSON document to standard output. The Node.js API returns the same object. Without `--json`, the CLI writes progress to standard error and ends with a short summary.

| Field | Meaning for the caller |
|:---|:---|
| `status` | `PASS` or `FAIL`. Use this field to determine success. |
| `exit_code` | Exit code (see below). |
| `error` | `null` on success, otherwise `{code, message}` describing the failure. |
| `out.runtime` | Path to `<out>/smart`. Serve it as `SF_BOOT_CONFIG.packages.<name>.base`. |
| `out.receipt` | Path to `<out>/package-receipt.json`, which the product pins. |
| `out.archive` | Path to `package-<name>.tar`. |
| `output.manifest_sha256`, `output.archive_sha256` | File manifest and archive checksums, matching the receipt. |
| `framework.release` | Framework release built from the pinned revision, or `null` if unresolved. |
| `package_reference` | Comparison with the [package reference](/en/guide/connection/loader/#component-packages) in the framework release. |
| `warnings` | Nonfatal build warnings. |

**Exit codes**

| Code | Outcome | `error.code` |
|:---|:---|:---|
| `0` | Both builds matched. The builder issued the receipt and wrote the output. | — |
| `1` | Build failed or the two builds differ. | `BUILD_FAILED`, `NOT_REPRODUCIBLE`, `OUTPUT_MISMATCH` |
| `2` | Invalid arguments, configuration, or output directory. | `USAGE`, `CONFIG_INVALID`, `KIND_NOT_SUPPORTED`, `OUT_CONFLICT`, `WORKSPACE_CONFLICT` |
| `3` | Receipt refused because the package differs from the framework release. | `RECEIPT_REFUSED` |
| `4` | Unsupported environment. | `UNSUPPORTED_NODE`, `TOOL_MISSING`, `BUILDER_NOT_A_CHECKOUT` |

**Node API**

The `<ui-builder>/libs/api.js` module exports `buildPackage`, `verifyPackage`, `buildFramework`, `verifyFramework`, `writeReceipt`, `loadConfig`, `validateConfig`, `EXIT_CODES`, `RESULT_SCHEMA`, and `SfBuildError`. CLI options use camelCase in the API: `packageRoot`, `packageRevision`, `packageRepository`, `uiSource`, `ui`, `out`, `replaceOut`, `workspace`, and `keepWorkspace`. Additional options include `config`, `cwd` (the base for relative paths), `env`, and `onProgress(message)`. This example builds a package from a product's Node.js build script (`build-ui.mjs`, an ES module):

```js
import sfBuild from '/path/to/ui-builder/libs/api.js';

const result = await sfBuild.buildPackage({
  config: 'sf-build.config.json',
  out: 'public/vendor/acme-ui',
  replaceOut: true,
  onProgress: (message) => console.error(message),
});

if (result.status !== 'PASS') {
  throw new Error(`${result.error.code}: ${result.error.message}`);
}
```

For expected failures such as a build error, a refused receipt, or an invalid argument, the function returns an object with `status: "FAIL"` instead of throwing. Check `status` in the calling script.

**Call sf-build from a product build**

Use either interface:

- In a build script, run `node <ui-builder>/bin/sf-build.js package --replace-out --json` in the directory containing `sf-build.config.json`. Read the JSON result from standard output.
- From Node.js, call `buildPackage` as shown above.

On success, serve `out.runtime` as `SF_BOOT_CONFIG.packages.<name>.base` alongside the framework release identified by the receipt. Pin `out.receipt` with that release. See [Pin a release](/en/guide/connection/versions/).

**Build requirements**

- Run `sf-build` from a Git checkout of `ui-builder` with dependencies installed using `yarn install --frozen-lockfile`. The builder records its commit in every report. A copy without `.git` fails with `BUILDER_NOT_A_CHECKOUT`.
- Pin the builder. The release record identifies the framework's build tool revision in `build_inputs.builder.commit`. Use that commit or a later one to build packages for that release. The package receipt records the commit in `builder`. See [Release and release record](/en/guide/connection/delivery/#release-and-release-record).
- Install Node.js 20.19.0 or later and `git`.
- The `package` and `receipt` commands require `python3` to write the receipt.
- Provide a `ui-source` checkout containing the revision pinned in the package's `framework.lock.json`. Set `--ui-source`, `SF_BUILD_UI_SOURCE`, or `framework.source`.
- Each of the two builds reinstalls the builder's locked dependencies. Provide a Yarn cache or network access.

#### Theme packages

In addition to component packages, `sf-build` builds theme packages. These use the framework's own calculation to generate site or product colors. A theme package contains two files:

- `framework.lock.json` pins the `ui-source` revision that supplies the theme rules, just as it does for a component package.
- `theme.json` declares `{"schema": "simai.framework.theme-source", "schema_version": 1}` and either `color` (`#rgb` or `#rrggbb`) or both `hue` and `chroma`. Optional fields include `selector` (default `:root`) and `palettes`. Use `palettes` to supply custom `{hue, chroma}` values for `primary`, `secondary`, `tertiary`, `neutral`, `error`, `warning`, `success`, or `info`.

```json
{"schema": "simai.framework.theme-source", "schema_version": 1, "color": "#2e7d32", "selector": ":root"}
```

The builder uses `src/core/js/theme-palette.js` from the pinned revision, the same calculation used by the [brand color field](/en/smart/forms/color/#theme-in-code). It runs the calculation twice and compares the output byte for byte. The `--out` directory contains:

| File | Contents |
|:---|:---|
| `theme/theme.css` | One rule defining theme variables under `selector` |
| `theme/theme.json` | The complete theme, including each palette and its tones |
| `theme-receipt.json` | A `simai.framework.theme-receipt` identifying build inputs and file hashes |

```bash
node <ui-builder>/bin/sf-build.js package --kind theme \
  --package-root brand-theme --package-revision <commit> \
  --ui-source <ui-source> --out build/brand-theme --json
```

Select the package kind with `--kind theme` or `package.kind: "theme"` in `sf-build.config.json`. Load `theme/theme.css` after `core.css`.

#### Prebuilt `pro` package

Each `pro` build is available as a [simai/ui-pro release](https://github.com/simai/ui-pro/releases). Release names consist of `pro-` followed by the first 12 characters of the package commit. The release contains the `package-pro.tar` archive, its SHA-256 checksum in `package-pro.tar.sha256`, and a `package-receipt.json` identifying the compatible framework release. Choose the package whose receipt has a `framework.release` value matching your project's release. Download it as follows:

```bash
commit=cfaab360bb397013e3eadec139b60b9d9b9f14e4
tag="pro-${commit:0:12}"
gh release download "$tag" --repo simai/ui-pro \
  --pattern 'package-pro.tar*' --pattern package-receipt.json
shasum -a 256 -c package-pro.tar.sha256
mkdir -p "public/assets/pro/$commit"
tar -xf package-pro.tar -C "public/assets/pro/$commit"
```

Without `gh`, download the same files from `https://github.com/simai/ui-pro/releases/download/<release>/<file>`. Verify the checksum before extracting the archive. It contains a `smart/` directory. Declare its URL as `SF_BOOT_CONFIG.packages.pro = {base: '/assets/pro/<package-commit>/smart'}`. If the checksum differs, stop before extracting the archive.

You can reproduce the build with `sf-build package` under the same conditions. The archive should match the published file byte for byte and have the same SHA-256 checksum. You need pinned revisions of three public repositories: `simai/ui-builder` (see its [README](https://github.com/simai/ui-builder#using-sf-build-in-a-product) for setup and usage), `simai/ui-source` at the revision in the package's `components/framework.lock.json` (`4b03a636dfc51e23d0976e230eca0d18730b031c` for this release), and `simai/ui-pro` for the package source. The example reproduces release `ui-22467e65a6a9`. Replace `<ui-builder>`, `<ui-source>`, and `<ui>` with checkout paths. The `<ui>` checkout uses the current `main` branch.

1. **Build.** Use the `components` directory in `simai/ui-pro`. The receipt's `package_source.revision` identifies the last commit that changed that directory for this build. See [Release and release record](/en/guide/connection/delivery/#release-and-release-record).

   Check out the builder commit identified in the package receipt. It may be newer than the builder used for the framework release. For this package, run `git -C <ui-builder> checkout 58fc73027f3b40a9f6fcc82f67e89542e4f1fb05`.

   ```bash
   git clone https://github.com/simai/ui-pro.git
   git -C ui-pro checkout cfaab360bb397013e3eadec139b60b9d9b9f14e4
   node <ui-builder>/bin/sf-build.js package --name pro \
     --package-root ui-pro/components \
     --package-revision cfaab360bb397013e3eadec139b60b9d9b9f14e4 \
     --package-repository simai/ui-pro \
     --ui-source <ui-source> --ui <ui> --out build/pro --json
   ```

2. **Verify the receipt.** The command should return exit code `0` and `status: "PASS"`. In `build/pro/package-receipt.json`, check that `framework.release` is `ui-22467e65a6a9`, `package_source.revision` matches the commit from step 1, and `package_reference.status` is `agrees`.
3. **Load the package.** Place `build/pro/smart` under a public path containing the package commit, such as `public/assets/pro/cfaab360bb397013e3eadec139b60b9d9b9f14e4/smart/`. Declare the path before loading `core.js`:

   ```js
   window.SF_BOOT_CONFIG = {
     packages: {pro: {base: '/assets/pro/cfaab360bb397013e3eadec139b60b9d9b9f14e4/smart'}},
   };
   ```

   Copy `output.manifest_sha256` from this build's receipt into your project's lock file. See [Versions](/en/guide/connection/versions/).

## Loader

The **Loader** is a Core module included in `core.js`. Once initialized, it is available as `SF.Loader`. It:

- Finds utility classes, component classes, and smart component tags using the distribution's loading rules.
- Loads the required modules, minified by default. The `sf-button` class loads the button component. The `<sf-button>` tag loads the smart button, its dependencies, and the shared smart component base.
- Watches the page for new elements, including those added after a server response, and loads their modules.

Set `window.sfPath` to the distribution's `distr/` directory before loading `core.js`. If omitted, the Loader derives the path from the Core script URL. It loads smart components from `<sfPath>/smart/`. Use `window.SF_BOOT_CONFIG` to configure loading and declare [product component packages](#product-component-packages). See [Global settings](/en/guide/connection/project-setup/#global-settings) for options and defaults, [How the Loader works](/en/guide/connection/loader/) for module discovery and loading, and [Component packages](/en/guide/connection/loader/#component-packages) for package declarations.

## Documentation

The **documentation site** (`ui-doc`) includes this guide and three references covering utilities, components, and smart components. The guide explains how to use the framework. The references list exact classes, settings, and events. Documentation is tied to a specific distribution release and checked against its code. The site provides a machine-readable `ai.json` index and Markdown versions of its pages for AI tools.
