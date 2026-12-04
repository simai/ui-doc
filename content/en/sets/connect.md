---
title: "Connect a set"
description: "Load one or more sets with data-sf-sets on the SIMAI Framework core script. Pin a version or supply your own set URL."
---

# Connect a set

Add the set name to the `data-sf-sets` attribute on the SIMAI Framework core script. The Loader finds a compatible release and loads only the set components used on the page.

The `data-sf-sets` attribute requires SIMAI Framework `5.20261103.2154` (`core.runtime` 1.25.0) or later.

## Load a set with one attribute

This example loads the effects set with SIMAI Framework `5.20261128.1600` and places one effect on the page:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261128.1600/distr/core/css/core.min.css">
<script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261128.1600/distr/core/js/core.min.js" data-sf-sets="effects"></script>

<sf-effect effect="aurora-curtain" speed="200"></sf-effect>
```

Replace `5.20261128.1600` with your project’s pinned `@simai-studio/ui` version, which must be `5.20261103.2154` or later (see [Versions](/en/guide/connection/versions/)). The Loader selects the newest compatible set release from the shared release catalog. In this example it finds `effects` 1.0.0 and loads it from jsDelivr.

## Pin a set version

Append `@` and the version to the set name to load the same release every time:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="effects@1.0.0"></script>
```

With an exact version, the Loader skips the release catalog and loads the npm package `@simai-studio/effects@1.0.0` directly. Pin the version in a production project so it changes only when the project updates its pin.

## Load multiple sets

Separate set names with spaces. Each set can have its own version:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view chat@1.1.1"></script>
```

If one set depends on another, declare both. For example, chat uses the `view` set to display conversations. The Loader requires the page to declare that dependency explicitly.

## Use a custom set URL

To load a set from your server or a local copy, declare its URL in `SF_BOOT_CONFIG` before loading the core script:

```html
<script>
  window.SF_BOOT_CONFIG = {packages: {effects: '/assets/sets/effects/dist/smart'}};
</script>
<script src=".../distr/core/js/core.min.js"></script>
```

The following forms are valid in `SF_BOOT_CONFIG.packages`:

| Entry | Meaning |
|:---|:---|
| `effects: true` | Select a release from the catalog, as with `data-sf-sets="effects"`. |
| `effects: '1.0.0'` | Load this npm package version directly, skipping the catalog. |
| `effects: '/assets/sets/effects/dist/smart'` | Load the set from this URL. |

If both `SF_BOOT_CONFIG` and `data-sf-sets` declare the same set, `SF_BOOT_CONFIG` takes precedence.

## Troubleshooting

If a set fails to load, other components on the page keep working. The Loader writes a warning to the browser console.

| Problem | Result |
|:---|:---|
| The page does not declare the set | Its custom elements remain undefined. `SF.package('effects')` returns an error showing the line to add. |
| The catalog has no entry for the set or no release compatible with the page’s Framework version | The Loader reports the reason and skips the set’s components. Use a pinned version or a custom URL. |
| A word in `data-sf-sets` is not a valid set name | The Loader skips it and logs a warning. |
| The set’s files fail to load | The warning includes the URL. The set’s components remain unloaded. |
| The page omits a set required by another set | In debug mode (`?sf-debug`), the Loader identifies the missing dependency. |
