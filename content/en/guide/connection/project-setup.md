---
title: "Project setup"
description: "Add a framework distribution to a project, load it on a page, and verify the installation."
---

# Project setup

To use SIMAI Framework, add the Core stylesheet and script to the page template and set any global options before Core starts. This page covers load order, configuration, and how to add project components.

## Set up the framework

### Distribution contents

The `distr/` directory contains five main directories:

```text
distr/
├── core/       Core styles and scripts (core.css, core.js and its parts),
│               the shared smart component base (smart-base.js), fonts, contracts
├── utility/    utility modules, one directory per module and breakpoint
├── component/  components, one directory per component
├── rule/       load rule registry (rule.json)
└── smart/      smart components, one directory per component with script js/<name>.js
                and manifest smart.manifest.json
```

In the full distribution, each stylesheet and script has readable and minified versions. For example, Core provides `core/css/core.css` and `core/css/core.min.css`, and `core/js/core.js` and `core/js/core.min.js`. Modules follow the same convention. See [Minified files](/en/guide/connection/loader/#minified-files). Below, `core.css` and `core.js` refer to either version.

For a self-hosted distribution, get the full release commit from `simai/ui` and verify its checksum against the [release record](/en/guide/connection/delivery/#release-and-release-record). For CDN delivery, the same release is available as the [`@simai-studio/ui` npm package](/en/guide/connection/delivery/#npm-package). It contains the complete Core and minified versions of utility, component, and smart component modules.

A built product package follows the structure of `distr/smart/`: one directory per component and a `rule.js` file with loading rules. See [Component packages](/en/guide/connection/loader/#component-packages).

Copy the directory as a unit. Loader derives file URLs from this structure, so copying individual files can leave dependencies unavailable.

### Load order

Add the following to the page in order:

1. The Core stylesheet, `core.min.css`.
2. Global settings, before Core starts.
3. The Core script, `core.min.js`.

```html
<link rel="stylesheet" href="/assets/simai-framework/ui/distr/core/css/core.min.css">
<script>
  window.sfPath = '/assets/simai-framework/ui/distr/';
</script>
<script src="/assets/simai-framework/ui/distr/core/js/core.min.js"></script>
```

Core reads the settings at startup. If you set `sfPath` after `core.js` runs, Core has already selected a base URL.

Include `core.css` explicitly. Without it, Loader can still load utility and component modules, but the page will lack the tokens and base styles.

The stylesheet sets the `body` background to `--sf-surface-page`, its text color to `--sf-on-surface`, and its default font, font size, and line height in the `sf.base` layer. To override the body background or text color, set it in the project's own layer. See [Cascade layers](/en/guide/colour/cascade-layers/).

Loader loads the remaining framework CSS and JavaScript.

SIMAI Framework supports only pages encoded in UTF-8
(`<meta charset="utf-8">`). Other encodings, such as windows-1251, are not
supported.

### Global settings

| Setting | Purpose | Default |
|:---|:---|:---|
| `window.sfPath` | URL of the distribution's `distr/` directory | The `distr/` directory containing the Core script (`core/js/core.js` or its minified version). If Core cannot determine its URL, it falls back to the unpinned `main` branch of `simai/ui` on a CDN and logs a warning. |
| `window.sfSmartPath` | URL of the directory containing `smart/` when smart components are served separately | `sfPath`. Smart components load from `<sfPath>/smart/`. |
| `window.SF_BOOT_CONFIG` | Startup options: `preloader`, `theme` (only `false` is accepted, to disable [automatic theme selection](/en/guide/colour/themes/#how-a-page-selects-its-theme)), `icons`, `smart`, [`packages`](/en/guide/connection/loader/#component-packages), [`minified`](/en/guide/connection/loader/#minified-files), `spinner` (legacy page spinner appearance setting, see [Spinner](/en/components/feedback/spinner/#markup)), `cacheVersion`, and `pluginListVersion`. The spinner has one appearance. | Empty object |
| `window.SF_PRELOADED` | [Plan for preloaded modules](/en/guide/connection/loader/#prebuilt-plan-for-production) | None |
| `window.SF_SMART_TEMPLATE_PATH` | Directory for the project's external smart component templates. See [Project components](#project-components). | `/local/smart/templates` |

The following details affect where assets load from and how Loader caches them.

**Leave `sfSmartPath` unset for the standard distribution.** Loader looks for smart components in `<sfPath>/smart/`, which matches the `ui` distribution. Set it only when serving smart components from another location. An empty value counts as unset. [Component packages](/en/guide/connection/loader/#component-packages) supply their own URLs in their declarations.

**Core loads its own parts from the same location as `core.js`.** The small entry script loads rules, Loader, and the shared smart component base from its own directory. The minified entry loads minified parts, and the readable entry loads readable parts. Loader uses `sfPath` for utility and component modules. Point both URLs to the same `distr/` directory to avoid mixing two framework releases on one page.

**For self-hosted files, use the release ID for both cache labels.** Loader accepts nonempty strings for `cacheVersion` and `pluginListVersion` and compares them directly with values in `localStorage`. Set both to the release ID, for example `ui-87018fb0417e`. Change both when upgrading. Loader then clears its saved module lists and adds a new `sf_v` parameter to module URLs. See [Caching and URL versions](/en/guide/connection/loader/#caching-and-url-versions).

```html
<script>
  window.sfPath = '/assets/simai-framework/ui/distr/';
  window.SF_BOOT_CONFIG = {
    cacheVersion: 'ui-87018fb0417e',
    pluginListVersion: 'ui-87018fb0417e',
  };
</script>
```

**`sfPath` is optional.** Core can derive `…/distr/` from a script URL ending in `…/distr/core/js/core.js`. A page loading Core from a versioned npm URL then loads modules from the same package version. A self-hosted page loads them from the same copy. The documentation examples set `sfPath` explicitly so the module source and release pin are visible. Set it explicitly if Core is outside its usual `distr/core/js/` location, for example when it has been bundled or renamed.

If `sfPath` is unset and Core cannot determine its script URL, it requests files from the `main` branch of `simai/ui` on a CDN. The console warning begins as follows:

```text
SIMAI Framework: window.sfPath is not set and Core could not tell where it was loaded from, …
```

The `main` branch moves between releases. The `simai/ui` repository also exceeds jsDelivr's limits for serving GitHub repositories, so some files are unavailable through that URL. If you see the warning, point `sfPath` to your own `distr/` copy or the versioned npm package URL. Each document in an iframe needs its own `sfPath` configuration. See [CDN or self-hosted files](#cdn-or-self-hosted-files).

A relative `sfPath` resolves against the document's base URL, including any `<base>` tag.

### CDN or self-hosted files

| Method | Suitable for |
|:---|:---|
| CDN with the release version of `@simai-studio/ui` | Getting started, prototypes, and documentation |
| Self-hosted distribution | Production projects that need their own cache and independence from an external CDN |

For self-hosting, place the entire `distr/` directory from one release in a public directory such as `public/assets/simai-framework/ui/distr/`. Keep its contents intact and separate from other releases.

Get the files from `simai/ui` at the full release commit. Before extracting the archive into the public directory, verify its checksum against `runtime_sources.core.archive_sha256` in the [release record](/en/guide/connection/delivery/#release-and-release-record). Read that record from the repository's `main` branch. The documentation site's [framework lockfile](/ai/framework-lock.json) also lists this checksum under `runtime.ui.sha256`:

```bash
git clone https://github.com/simai/ui.git simai-ui
git -C simai-ui archive --format=tar 87018fb0417e44798c45131c1a679827e6b441eb distr | shasum -a 256
# matches runtime_sources.core.archive_sha256 in simai-ui/contracts/releases/ui-87018fb0417e.lock.json
# and runtime.ui.sha256 in this site's /ai/framework-lock.json
mkdir -p public/assets/simai-framework/ui
git -C simai-ui archive --format=tar 87018fb0417e44798c45131c1a679827e6b441eb distr | tar -x -C public/assets/simai-framework/ui
```

The resulting directory is `public/assets/simai-framework/ui/distr/`.

For CDN hosting, use the same version of `@simai-studio/ui` in all three URLs:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/css/core.css">
<script>window.sfPath = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/';</script>
<script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/core.js"></script>
```

Version `5.20261213.2224` corresponds to release `ui-87018fb0417e`. See [npm package](/en/guide/connection/delivery/#npm-package) for the rule that maps release commits to versions. The same package is available on unpkg at URLs such as `https://unpkg.com/@simai-studio/ui@5.20261213.2224/distr/`. The [quick start](/en/guide/introduction/quick-start/#build-a-page-with-core) includes a complete page.

The npm package contains only minified utility, component, and smart component modules and omits `.gz` copies. You can load either version of Core from a CDN. Debug mode (`?sf-debug`, `data-sf-debug`, or `minified: false`) also works from the package URL. Loader falls back to the minified module if the readable version is unavailable. Use a self-hosted copy of the full distribution for [readable modules](/en/guide/connection/loader/#minified-files). Product packages ship with the product and are declared as [component packages](/en/guide/connection/loader/#component-packages).

In a static site, put the tags in the HTML. In a web application, put them in the shared page template. No server-side framework wrapper is required.

A server can cache self-hosted distribution files for a long time because Loader adds a [version label to module URLs](/en/guide/connection/loader/#caching-and-url-versions). Use a shorter cache lifetime for the HTML document that selects the distribution.

### Verify the setup

1. In the Network tab, confirm that all framework files load from the pinned location and none return `404`.
2. Check the console for loading errors and the unpinned `main` branch warning. For CDN delivery, all framework URLs should contain the same `@simai-studio/ui` version.
3. Confirm that `window.SF?.Loader` returns Loader.
4. View the main pages at mobile and desktop widths in both light and dark themes.
5. Record the release ID and the receipt for each product package alongside the project's other dependencies.

## Project components

The framework supplies the foundation for custom components. **The project owns its component files.**

Loader recognizes framework rules and rules from declared [component packages](/en/guide/connection/loader/#component-packages). It looks for files only in the distribution and those package directories. Keep project files outside [`distr/`](/en/guide/connection/delivery/#source-and-built-files) and choose one of the following approaches:

What the project gets:

- **Custom smart component.** Load the project's script, await `SF.ready`, call `SF.loadSmartBase()`, extend `SF.smart.SfBaseElement`, and register a tag such as `ProjectGreeting.define('project-greeting')`. Use a project-specific prefix to avoid collisions with future `sf-` framework tags. For names absent from [package rules](/en/guide/connection/loader/#component-packages), `SF.whenDefined()` and `SF.create()` add `sf-`. Wait for a project tag with `customElements.whenDefined('project-greeting')`. To have Loader load a component by tag, distribute it as a [product component package](/en/guide/introduction/structure/#product-component-packages).
- **External template for a framework smart component.** To customize the appearance while reusing the component's behavior, place the template in a project directory and set `window.SF_SMART_TEMPLATE_PATH` to that directory. Then `<sf-button template="compact">` loads `<directory>/button/compact/index.js`. The template runs as trusted project code.
- **Class-based component.** Compose the markup with framework utilities and component classes. Loader loads the modules those classes use.

See [Component directory and manifest](/en/guide/smart-components/folder/) for the directory structure and [where to develop components](/en/guide/smart-components/folder/#where-to-develop-components). See [Markup and templates](/en/guide/smart-components/markup/) for template authoring.
