---
title: "How Loader works"
description: "Loader finds framework classes and tags in page markup and loads the modules they require."
---

# How Loader works

Loader finds framework classes and tags on a page and loads only the modules they require. Loading rules, dependencies, caching, events, and component packages determine which files it loads and when they become available.

## How Loader chooses modules

A page typically uses only a fraction of the framework. Loader inspects the rendered markup, identifies framework classes and tags, and loads the corresponding CSS and JavaScript modules.

**Write framework classes and tags in the markup.** Loader discovers their files, including those needed by [markup added later](#observing-page-changes).

## Loading rules

Each module in the source repository has a `rule.js` that tells Loader how to recognize the module in markup. The build combines these rules into the `SF.RuleLoader` registry (`distr/rule/` in the distribution). Each [component package](#component-packages) supplies a separate rules file.

There are three kinds of rules.

**Utility.** A regular expression matches a class name. The rule key names the module and breakpoint:

```js
SF.RuleLoader["gap/default"] = new RegExp("^(?:gap-(?:0|1(?:\\/(?:2|3|4))?|2|…))(?![\\s\\S])");
```

The expression above is abbreviated. The class `gap-2` matches, so Loader loads `gap/default`.

**Class-based component.** The rule specifies a matching expression and the assets to load:

```js
SF.RuleLoader['buttons'] = {
  regex: /class\s*=\s*["'][^"']*\bsf-button\b/i,
  type: 'component',
  css: true,
  js: true,
};
```

**Smart component.** The rule specifies tags and dependencies:

```js
SF.RuleLoader['cl-input-date'] = {
  tags: ['sf-input-date'],
  type: 'smart',
  mode: 'smart',
  js: true,
  relation: [
    { name: 'datepicker' },
    { name: 'cl-input' },
    { name: 'cl-button' },
    { name: 'cl-button-icon' },
    { name: 'cl-icon' },
    { name: 'cl-drawer', lazy: true },
  ],
};
```

Smart component rules use the `cl-` prefix internally. Their distribution directories omit it: `cl-input-date` maps to `smart/input-date/`. Use the `<sf-input-date>` tag in project markup and code.

The full release registry, `distr/rule/rule.json`, lists each rule's name, tags, kind, and dependencies. Core includes the same rules in `distr/core/js/core-rules.js`.

## Utility modules and breakpoints

Utilities are grouped by purpose (`gap`, `display`, `font-size`, and others). Each module has separate files for the `default`, `sm`, `md`, `lg`, `xl`, and `xxl` breakpoints. Some modules also have files for `hover`, `focus`, `focus-visible`, and `active` states. The class `gap-2` loads only `utility/gap/default/`. A class with the `md:` condition also loads `utility/gap/md/`. See [Utility conditions](/en/guide/utilities/conditions/).

Some modules have an extension such as `width-ext` or `background-size-ext`. These contain less common values and load only when a page uses those values.

Loader derives the file URL from the module name and kind:

| Module | URL |
|:---|:---|
| Utility `gap/md` | `<sfPath>/utility/gap/md/css/md.min.css` |
| Component `buttons` | `<sfPath>/component/buttons/css/buttons.min.css` and `…/js/buttons.min.js` |
| Smart component `cl-input-date` | `<sfPath>/smart/input-date/js/input-date.min.js` |
| Smart component `cl-catalog` from package `shop` | `<base>/catalog/js/catalog.min.js`, where `<base>` is the [package directory](#component-packages) |

The table shows the minified files that Loader requests by default. In debug mode it uses the same URLs without `.min`. See [Minified files](#minified-files).

By default, a smart component gets its styles from a class-based component loaded as a dependency, so it does not load a stylesheet of its own.

## Dependencies

The `relation` field lists the modules a component needs. For `<sf-input-date>`, these include the class-based calendar, smart input, buttons, icon buttons, and icons. Loader loads dependencies before the component and waits for them to be ready. The page author only needs to add the date input tag.

Each dependency loads once per page, even if several components require it.

**Lazy dependencies.** Some features appear only after user interaction, such as a filter editor, date picker, or editor for a cell type that the page might never display. Mark these dependencies with `lazy: true`. The following excerpt is from the `pro` package's `sf-table` rule:

```js
relation: [
  { name: "cl-checkbox" },
  { name: "cl-input-date", lazy: true },
  { name: "cl-modal", lazy: true },
],
```

Neither the component nor the initial page display waits for a lazy dependency. After `sf-loader-ready`, Loader fetches lazy dependencies a few at a time while the browser is idle. It loads a dependency immediately if its element appears in markup or code requests it explicitly, for example with `SF.Loader.ensurePlugin('cl-input-date')`. If your code creates the element and needs to use it immediately, first await `customElements.whenDefined('sf-input-date')`.

## Page startup

1. **Core.** `core.js` sets the theme class on `<html>` based on the `sf-theme` cookie or system preference. It sets `dir` if missing and hides `body` until the page is ready to avoid a flash of unstyled content.
2. **Rules and Loader.** Core loads the rule registry and Loader.
3. **Cache.** If the page has been visited and both `cacheVersion` and `pluginListVersion` are set, Loader starts fetching modules from the [cached list](#caching-and-url-versions) before it scans the markup.
4. **Markup scan.** Once the document loads, Loader walks the DOM and matches smart component tags, icons, attributes, and classes against its rules. It skips `script`, `style`, `head`, `meta`, `link`, and elements marked `data-sf-observer="ignore"`, including their descendants. It scans inline SVG: `svg-*`, `fill-*`, and `stroke-*` classes on `<svg>`, `<g>`, and shapes load their modules.
5. **Loading.** Loader fetches the discovered modules and dependencies in parallel, prioritizing layout modules for containers, flex, grid, spacing, and sizing. When the first smart element enters the queue, Core requests the [shared smart component base](#shared-smart-component-base).
6. **Ready.** When the first batch has loaded and the shared base has arrived if requested, Loader dispatches `sf-loader-ready` and shows `body`.
7. **Lazy dependencies.** After `sf-loader-ready`, Loader fetches the remaining [lazy dependencies](#dependencies).

If loading takes longer than 300 ms, a loading indicator appears. Disable it with `SF_BOOT_CONFIG = {preloader: {enabled: false}}`.

## Observing page changes

After the initial scan, Loader uses `MutationObserver` to watch for new nodes and changes to classes or attributes. It batches changes over about 100 ms, so inserting a large fragment triggers one scan for the batch.

Markup fetched through AJAX, generated by a client-side template, or inserted by a script loads modules just like the original page markup.

To exclude a subtree, such as an external widget or code editor, mark its root with `data-sf-observer="ignore"`.

On pages using Hotwire Turbo, Loader resets its state on navigation and scans the new page.

## Caching and URL versions

Loader tracks a page's modules, version labels, and missing files separately.

**Page module list.** After loading a page, Loader saves its module list in `localStorage`. The list and missing-file records survive a reload only when both `cacheVersion` and `pluginListVersion` are set. Loader clears stored data on startup if a label is missing. The storage key derives from the page URL. For URLs ending in an ID, Loader drops the final segment so detail pages of the same type share a list. On the next visit, Loader starts loading the saved modules immediately. It still scans the markup and fetches anything missing.

**URL version label.** When `cacheVersion` or `pluginListVersion` is set, Loader adds `sf_v=<version>` to each file URL. Changing the label gives the browser and CDN new cache keys. Loader also clears its saved module list.

**Choosing labels.** Use a nonempty string. Loader compares it directly with
the stored value. For a self-hosted copy, set both labels to the release ID,
such as `ui-87018fb0417e`, so a label changes exactly when the release changes
(see [Global settings](/en/guide/connection/project-setup/#global-settings)).

**Missing files.** Loader remembers a missing JavaScript module file and skips repeat requests. After a CSS load failure, it removes the incomplete stylesheet entry and retries on the next page load.

To clear the saved list, open the page with `?loader_clear=Y`. Cache records use a prefixed format. Loader ignores records in other formats and rebuilds the cache.

## Prebuilt plan for production

With dynamic discovery, the initial display waits for Loader to scan the markup. Projects with a build step can identify and include the initial modules ahead of time. The `ui` distribution includes `scripts/plan-framework-assets.py`, which reads the final HTML and the same rule registry used by Loader, then produces an asset plan for the first display.

Declare the preloaded modules in `window.SF_PRELOADED` before Core starts. Loader then:

- Treats the listed modules as loaded.
- Leaves `body` visible and signals readiness immediately.
- Skips the module list in `localStorage`.
- Continues discovering and loading modules for markup added later.

Without `SF_PRELOADED`, Loader uses its normal dynamic scan. Projects without a build step need no changes.

## Minified files

Loader requests minified modules (`<name>.min.js` and `<name>.min.css`). The page can include minified Core (`core/css/core.min.css` and `core/js/core.min.js`) or readable Core (`core/css/core.css` and `core/js/core.js`). The minified entry loads minified Core parts. If a module has no minified file, Loader loads its readable version once.

To request readable module files for debugging, use any of these options:

- Set `window.SF_BOOT_CONFIG = {minified: false}` before `core.js`.
- Add `?sf-debug` to the page URL.
- Add `data-sf-debug` to `<html>`.

These options affect modules fetched by Loader. The Core entry script determines the format of its own parts: `core.js` loads readable files and `core.min.js` loads minified ones. If the page already included either form of a file, Loader skips it.

Readable modules are available in the full distribution from the `ui` repository. The [`@simai-studio/ui` npm package](/en/guide/connection/delivery/#npm-package) served by CDNs includes Core in both forms, but utility, component, and smart component modules only in minified form. If a readable stylesheet or script is missing, Loader tries the minified version once. Debug mode therefore still works with the npm package and smart elements are defined, although their modules remain minified. Use a self-hosted copy of the full distribution to inspect readable modules.

## Shared smart component base

The page's smart components share `core/js/smart-base.js` (or `smart-base.min.js`). It contains Lit, the smart component base class, page language support, positioning, and control spacing. As soon as the first smart element enters the loading queue, Core loads the base from beside its entry script, in the same format: `smart-base.min.js` for `core.min.js`, or `smart-base.js` for `core.js`. Pages without smart elements do not load the base automatically.

Smart component modules omit the base. A module waits for it through `SF.runtimeModule(id)`, then registers its element. The tag may still be undefined when its script finishes loading. Wait with `SF.whenDefined(name)` or `customElements.whenDefined(name)`. When the base arrives, `window` receives `sf-runtime-ready`.

If you include scripts manually without Loader, place `smart-base.js` after `core.js`. If you also omit Core, place it before smart component modules.

## Icons

A page often uses only a few dozen glyphs from the large Material Symbols font. Loader finds icons in `.sf-icon` and `<sf-icon>`, requests a font subset containing those glyphs from the icon service, and swaps in the new font once it is ready. If more icons appear, Loader requests an expanded subset. It tracks the `outlined`, `rounded`, and `sharp` styles separately.

Visible icons stay in place while the expanded font downloads. Only a newly requested icon waits. For example, if a theme button switches from `light_mode` to `dark_mode`, the new icon stays hidden until the glyph arrives, preventing the icon name from appearing as ordinary text.

If the service is unavailable, Loader uses full fonts from `<sfPath>/component/icons/fonts/` and logs one diagnostic per style. It never uses an `@latest` URL. The markup needs no special configuration for fallback. To configure icon loading, the default style, or the service URL, use `SF_BOOT_CONFIG.icons`.

Each request returns one font containing all icons discovered so far. An icon discovered only after data arrives can trigger a second request. Declare anticipated icons in `SF_BOOT_CONFIG.icons.preload` as names or `{icon, weight, filled, grade, opticalSize, type}` entries. A component that discovers icons at runtime can pass the same entries to `SF.Loader.preloadIcons([...])` in time for the first request. While the initial font loads, the root has `data-sf-icons="subset-pending"` and icons are hidden. See [Icons](/en/components/content/icons/#javascript).

## Loader events

| Event | Target | When it fires |
|:---|:---|:---|
| `sf-loader-init` | `window` | Loader is initialized. `SF.Loader`, `SF.create`, `SF.createAsync`, `SF.whenDefined`, `SF.loadSmartBase`, `SF.smartBaseReady`, `SF.whenFieldRenderers`, and `SF.RuleLoader.registerPackage` are available. `SF.ready` resolves at this point. A listener registered afterward misses the event, so use `SF.ready` when timing is uncertain. |
| `sf-loader-ready` | `window` | The first batch of modules has loaded. This event fires once. |
| `sf-runtime-ready` | `window` | The [shared smart component base](#shared-smart-component-base) has arrived, including the runtime modules the component scripts were built against. |
| `sf-smart-base-ready` | `window` | The base class has loaded and `SF.smart` is available. Fires once per page. Use `await SF.loadSmartBase()` to handle an already loaded base as well. |
| `sf-theme-change` | `window` | The theme or theme preference changed. Carries `detail: {theme, preference}`. Also fires when Loader first selects the theme at startup. See [How a page selects its theme](/en/guide/colour/themes/#how-a-page-selects-its-theme). |
| `component:ready` | `document` | A class-based component registered. `detail.name` is the registry name, such as `Inputs`. Its `SF.<Name>` object has already been assigned. |

**When each `SF.*` name becomes available.** Core loads in stages. Calling an API before its stage can produce `undefined` or a `TypeError`.

| API | Availability | How to wait |
|:---|:---|:---|
| `SF.Composition`, `SF.Position`, `SF.Mask`, [`SF.RegionNavigation`](/en/guide/layouts/building/region-navigation/), [`SF.Effects`](/en/guide/layouts/building/background-effects/), [`SF.Preferences`](/en/guide/smart-components/view-preferences/), [`SF.notify` and `SF.notifications`](/en/guide/functions/actions/notify/), `SF.language`, `SF.pageLanguage`, `SF.pageText`, `SF.deprecations`, `SF.loadRuntime`, `SF.runtimeModule`, `SF.ready`, and the initially empty `SF.RuleLoader` | As soon as `core.js` executes | Available immediately |
| `SF.Loader`, `SF.create`, `SF.createAsync`, `SF.whenDefined`, `SF.loadSmartBase`, `SF.smartBaseReady`, `SF.whenFieldRenderers`, `SF.RuleLoader.registerPackage` | Together after Loader loads asynchronously | `await SF.ready` |
| `SF.Loader.theme` (`light` or `dark`, the active theme) and `SF.Loader.themePreference` (`system`, `light`, or `dark`, the user's preference) | The properties arrive with `SF.Loader` and receive values when Loader selects the initial theme. | `sf-theme-change` first fires at startup. |
| `SF.smart` (`SfBaseElement`, `html`, `nothing`, and helpers) | When the first smart element loads or after `await SF.loadSmartBase()`. Absent on pages without smart elements unless explicitly loaded. | After `sf-loader-init`, use `await SF.loadSmartBase()`. |
| Class-based component objects such as `SF.Input`, `SF.Toast`, and `SF.Tabs` | When Loader discovers the component's markup and loads it. Without that markup the object is absent. | After `sf-loader-init`, use `SF.Loader.ready('Inputs', () => SF.Input.setState(…))`. The callback runs immediately if already loaded, otherwise after registration and assignment of `SF.<Name>`. The registry name (`Inputs`, `Modal`) can differ from the object name (`SF.Input`). |
| A smart element on the page | After its tag is loaded and registered | For a new element, use `await SF.createAsync('input-date')`. For existing markup, use `await SF.whenDefined('sf-input-date')`, then `await element.whenRendered()`. See [Wait for the element definition](/en/guide/smart-components/page/#wait-for-the-element-definition). |

This example waits for Loader and the smart component base. It works both before and after `sf-loader-init`:

```js
const SF = await window.SF.ready;   // window.SF with Loader ready
await SF.loadSmartBase();           // SF.smart is now available
```

**`SF.ready` signals Loader initialization.** It is available on `window.SF` immediately after `core.js` executes, before the next script runs.

- `await SF.ready`, `SF.ready.then(fn)`, and `Promise.resolve(SF.ready)` resolve to `window.SF` when Loader dispatches `sf-loader-init`. Later callers receive an already resolved promise. It never rejects.
- Calling `SF.ready(fn)` invokes `fn` when Loader is ready and the document has been parsed. If both conditions already hold, the callback runs synchronously.
- A page has one `SF.ready`. A second Core script or component bundle preserves it.
- For scripts that run before `core.js`, queue a callback in `SF_ON_READY`. It receives `window.SF` when `SF.ready` resolves:

  ```html
  <script>
    (window.SF_ON_READY = window.SF_ON_READY || []).push((SF) => SF.loadSmartBase());
  </script>
  <script src=".../distr/core/js/core.js"></script>
  ```

When creating or waiting for elements:

- `SF.whenDefined()` waits for registration without loading the module. Put the element in the markup or load it another way. To create an element that is not yet on the page, use `SF.createAsync()`. It creates the element, loads its module, and waits for tag registration.
- Short names in `SF.create()`, `SF.createAsync()`, and `SF.whenDefined()` denote framework elements. For example, `'button'` means `sf-button`. A full package tag such as `shop-catalog` keeps its name if it is declared in the [package rules](#component-packages).
- **You can wait for a package tag before its rules arrive.** Before package registration, `SF.whenDefined('shop-catalog')` waits for both `shop-catalog` and `sf-shop-catalog`, resolving as soon as either is defined. A name without a hyphen always denotes a framework element.
- To call `SF.RuleLoader.registerPackage()` just after `core.js`, first use `await SF.ready`.

## Component packages

A **component package** is a collection of smart components in its own directory, with its own loading rules. The same Loader handles both framework and package components. The `ui` distribution and its rules exclude these package components. The product declares the package under its own name. See [Product component packages](/en/guide/introduction/structure/#product-component-packages).

The `pro` product package contains seventeen elements, including `sf-table`, `sf-data-view`, `sf-property-view`, `sf-admin-menu`, `sf-chat-*` conversation elements, `sf-mail-*` mail editor elements, and `sf-content-editor`. Declare [`pro`](/en/guide/introduction/structure/#product-component-packages) on pages that use them. The prebuilt package is published as a release of `simai/ui-pro`. See [Prebuilt pro package](/en/guide/introduction/structure/#prebuilt-pro-package). The examples below use a fictional `shop` package to illustrate the same process.

Until January 1, 2027, Loader treats the legacy [`packages.larena` declaration](/en/guide/introduction/structure/#product-component-packages) as `pro` and records its use in `SF.deprecations`.

Packages follow the [`simai.component-package` standard](/en/guide/standards/map/#component-package-simai-component-package) and are built with [`sf-build`](/en/guide/introduction/structure/#build-a-package-with-sf-build). A package declaration and rules file extend Loader without changing framework code or files. See [Principles](/en/guide/introduction/principles/), principle 8. Standard edition 1.1.1 validates package component manifests against schema 2.5.0, the same version used for framework components. The earlier edition 1.0.0 pinned schema 2.2.0. The requirements are unchanged.

**Declare the package.** Set each package's location in `window.SF_BOOT_CONFIG.packages` before including `core.js`. This example loads self-hosted copies of the framework and the `shop` package:

```html
<link rel="stylesheet" href="/assets/simai-framework/ui/distr/core/css/core.min.css">
<script>
  window.sfPath = '/assets/simai-framework/ui/distr/';
  window.SF_BOOT_CONFIG = {
    packages: {
      shop: {base: '/assets/shop/smart'},
    },
  };
</script>
<script src="/assets/simai-framework/ui/distr/core/js/core.min.js"></script>
```

With this configuration:

- Loader loads `<base>/rule.js` before its first markup scan. The page does not need a separate rules script tag.
- Use package tags such as `<shop-catalog>` just like other smart component tags. Loader finds their files in the package directory.
- Package components extend `SfBaseElement`. Their text follows the page language, and they render again when `SF.language.use()` changes it.

**Package tag prefixes.** Use the [package owner's prefix](/en/guide/standards/map/#component-package-simai-component-package) for a new package tag, such as `shop-catalog`. The framework reserves `sf-` for its own elements. Loader loads any tag declared by a package rule. Only package rules may claim tags outside `sf-`. The rule declares the full tag, so there is no separate prefix setting. `SF.create('shop-catalog')` preserves the name, whereas `SF.create('button')` refers to `sf-button`. Components moved from the framework into a package keep their original `sf-` tags, as with `sf-table`, `sf-data-view`, `sf-property-view`, and `sf-admin-menu` in `pro`.

Package declaration fields:

| Field | Meaning |
|:---|:---|
| Name (key in `packages`) | Lowercase Latin letters, digits, and hyphens, starting with a letter. Loader stores the package rules under this name. |
| `base` | Directory containing the component folders, structured like `distr/smart/`: `<base>/<folder>/js/<folder>.js` and `<base>/<folder>/css/<folder>.css` |
| `rule` | Optional rules file URL. Defaults to `<base>/rule.js`. |

**Rules file.** Use an ordinary script that calls `SF.RuleLoader.registerPackage` once:

```js
SF.RuleLoader.registerPackage('shop', {
  rules: {
    'cl-catalog': {
      tags: ['shop-catalog'],
      type: 'smart',
      mode: 'smart',
      js: true,
      css: true,
      relation: [{name: 'cl-icons'}, {name: 'cl-pagination'}],
    },
  },
});
```

Write package rules in the same format as [framework smart component rules](#loading-rules). Loader associates each rule with the package name and loads the component from its package directory. Each dependency retains its own source. For example, a package rule depending on `cl-icons` loads icons from the framework distribution's `distr/smart/` directory.

The second argument to `registerPackage` can also include the directory as `{rules, base}`. If both it and the page declaration supply a base directory, the page declaration takes precedence. The deployment determines where the files live.

You can call `registerPackage` after startup. Loader then scans the page again and loads matching elements that appeared before their rules arrived.

**Package loading failures.** Loader keeps package lookups separate from framework smart components. It logs one warning per rule identifying the tag and the reason it could not load:

- The rule names an undeclared package.
- The package has no `base` directory.
- The rules file failed to load or did not register any rules.

**Missing files.** Loader records missing package files under a package-qualified name such as `shop::cl-catalog`. A `404` from a package therefore does not mask a framework file with the same name, or vice versa. See [Caching and URL versions](#caching-and-url-versions).

**Language.** Package components use the same page language as framework components. `SF.language.use()` updates both. See [Interface language](/en/guide/size-and-type/language/).

**Package reference.** A framework release can provide a machine-readable package reference at `distr/core/contracts/packages/<name>.package.json`. It lists the package's elements, rules, directories, and framework dependencies. Component files are supplied separately. If the reference is present, the package receipt checks its rules against the reference. A mismatch prevents receipt generation. See [Product component packages](/en/guide/introduction/structure/#product-component-packages).

Package requirements:

- Declare the package in `SF_BOOT_CONFIG.packages` before `core.js`.
- Load a package build whose receipt names the page's [framework release](/en/guide/connection/versions/).
- Prefer a separate path for each package build, including its source commit, such as `/assets/pro/<package-commit>/smart`. The documentation examples use this pattern. Package and Core files receive the same [version label](#caching-and-url-versions), so a distinct path ensures new URLs for a new package build.
- Keep package files outside `distr/smart/`. Loader looks for them in the declared package directory.
