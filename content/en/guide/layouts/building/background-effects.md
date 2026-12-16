---
title: "Background effects"
description: "Add an animated background to a page region. Define its manifest, settings, and color schemes, load it from a verified catalog, and test it before listing it."
---

# Background effects

A **background effect** draws an animated scene inside a single page region. It might fill the illustrated half of a sign-in screen, sit behind a large section, or span several cards that act as windows onto one scene. Each effect consists of an `effect.json` manifest and a JavaScript module. A product can use the manifest to list and describe the effect and build its settings form before running any effect code. The [`simai.effect` 1.5.0 standard](#standard-requirements) defines the rules. SIMAI Framework supplies the manifest schema, the `SF.Effects` API in Core, and a test kit. The [effect catalog](#effect-catalog) supplies ready-made effects. The product handles installation, activation, and settings storage.

## Manifest

```json
{
  "schema": "simai.effect",
  "schema_version": 1,
  "id": "sample-dots",
  "version": "1.0.0",
  "label": {"ru": "Dots", "en": "Dots"},
  "entry": "sample-dots.js",
  "surfaces": ["sign-in", "hero"],
  "schemes": ["dark", "light"],
  "capabilities": ["windows"],
  "settings": [
    {"key": "count", "type": "integer", "label": {"ru": "Number of dots"}, "default": 24, "min": 4, "max": 200},
    {"key": "speed", "type": "number", "label": {"ru": "Speed"}, "default": 1, "min": 0.25, "max": 4, "step": 0.25},
    {"key": "shape", "type": "choice", "label": {"ru": "Shape"}, "default": "round",
      "options": [{"value": "round", "label": {"ru": "Circle"}}, {"value": "square", "label": {"ru": "Square"}}]}
  ],
  "needs": {"network": false}
}
```

| Field | Required | Meaning |
|:---|:---|:---|
| `schema` | Yes | Use `simai.effect` with `"schema_version": 1`. The schema also accepts `simai.effect.v1`, which needs no separate `schema_version`. |
| `schema_version` | With `simai.effect` | `1` |
| `id` | Yes | A lowercase Latin letter followed by 1–40 lowercase letters, digits, or hyphens |
| `version` | Yes | Effect version in `<major>.<minor>.<patch>` format |
| `label` | Yes | Localized label, for example `{"ru": "…", "en": "…"}`, up to 200 characters |
| `author` | No | Author name, up to 200 characters |
| `homepage` | No | HTTP or HTTPS URL where the author presents the effect, without embedded credentials |
| `interactive` | No | Set to `true` to let the effect's elements receive hover, press, wheel, and touch input wherever page content does not cover them. If omitted or `false`, the effect ignores pointer input. |
| `entry` | Yes | A `.js` or `.mjs` module file alongside the manifest |
| `styles` | No | Up to eight `.css` files alongside the manifest |
| `preview` | No | A `.png`, `.jpg`, `.jpeg`, or `.webp` catalog image showing the home scheme |
| `surfaces` | Yes | Page regions for which the effect can be selected, such as `sign-in` |
| `schemes` | No | Schemes the effect can draw: `dark`, `light`, or both. The first is the **home scheme**. Omitting the field means both are supported. |
| `pair` | No | An effect that serves the same purpose in the other scheme. See [Paired effect](#paired-effect). |
| `capabilities` | No | `["windows"]` enables [window mode](#window-mode). |
| `settings` | Yes | Up to 40 settings. An empty array is valid. |
| `needs` | Yes | Exactly `{"network": false}`. The effect makes no network requests. |

The schema accepts only the listed fields. Manifest schema version 1.3.0 ships at `distr/core/contracts/effect.v1.schema.json` in the `ui` distribution. It also accepts manifests that omit `schemes`, `pair`, and `capabilities`.

### Paired effect

A single-scheme effect can use `pair` to name an effect that serves the same purpose in the other scheme. The pair is subject to the same verification as the effect itself:

- For a catalog ID, Core looks up the effect in the same catalog and verifies its SHA-256 digest against the index before running it.
- An `https://…/effect.json` URL outside the pinned catalog identifies an external effect. It runs only in a [sandboxed frame](#external-effects-in-a-sandboxed-frame). If external effects are disabled (`foreign: 'refuse'`), a placement that needs the pair stays hidden with the reason `foreign-pair-needs-sandbox` and emits `sf-effect-refused`.

A trusted effect cannot bring an untrusted pair into the page's execution context.

## Settings

Every setting declares a `key` (a Latin letter followed by up to 40 letters or digits), a `type`, a `label`, and a `default` that passes the setting's own validation. Optional fields include `hint`, `unit`, and `step`.

| `type` | Value | Additional requirements |
|:---|:---|:---|
| `choice` | One value from `options` | `options` lists `{value, label}` entries. |
| `integer` | Integer within a range | `min` and `max` |
| `number` | Number within a range | `min` and `max` |
| `boolean` | True or false | — |
| `string` | Single-line string | `max` specifies maximum length. |
| `text` | Multiline text | `max` specifies maximum length. |
| `color` | A `#rgb`, `#rrggbb`, or `#rrggbbaa` color | — |
| `file` | An empty value or the URL or ID of a site file already validated by the product | Optional `accept` specifies file types such as `image/webp`. |

Out-of-range values fail validation. Stored values are coerced only when unambiguous: a numeric string for a number, or `"1"`, `"0"`, `"true"`, and `"false"` for a boolean. The product generates the form from `settings` using its own record view, so one form implementation can serve all effects.

### Conditional settings

Starting with `simai.effect` 1.3, you can show and read a setting only when another setting in the same effect has one of the specified values:

```json
{"key": "trail", "type": "boolean", "label": {"ru": "Trail"}, "default": false},
{"key": "trailLength", "type": "integer", "label": {"ru": "Trail length"}, "default": 8, "min": 1, "max": 40,
  "when": {"key": "trail", "is": [true]}}
```

- `when.key` names a different setting. `when.is` lists one or more valid values for that setting. For `choice`, each must be one of its options. Conditions can form chains but cannot form cycles. `checkEffectManifest` and the test kit reject invalid conditions.
- While the condition is false, `effectSettings` omits the key. It skips both the stored value and the default, and leaves the key out of `invalid`. Neither `mount` nor `update` receives the setting.
- The form shows the keys returned by `effectSettings` for its current values. Recalculate them whenever a value changes. Preserve a hidden setting's stored value so it becomes available again when the condition is met.

## Schemes, color, and contrast

Design each scheme for its own background: dark for a dark surface and light for a light surface. Inverting the other scheme's image is insufficient. The region receives the class of the scheme actually drawn (`theme-dark` or `theme-light`), regardless of the page theme. Text and controls over the effect then use that scheme's roles. Core also applies `sf-effect-area`, which sets `color: var(--sf-on-surface)`. Text over a dark effect stays light even on a light page. A color utility on the region still takes precedence. Set a background on the region itself, for example `bg-surface`, to show while the effect loads or is hidden. See [A region with a different theme](/en/guide/colour/themes/#a-region-with-a-different-theme).

Draw with **palette tones**, such as `--sf-primary-40` and `--sf-neutral-98`, following the pattern `--sf-<palette>-<tone>`. Tones reflect project colors and retain their values across themes. Choose the tones for each scheme explicitly. Theme roles such as `--sf-surface` and `--sf-on-surface` change with the region's theme and may be unavailable on pages without framework stylesheets. Read tones through a temporary probe element so the browser resolves nested `var()` and `light-dark()` expressions. Supply fallback colors for pages without the stylesheets, and read the tones again when the theme or project colors change. See [Color primitives and palettes](/en/guide/colour/palettes/).

At default settings, text over the brightest frame must meet these contrast ratios:

| Text | Role | Minimum contrast |
|:---|:---|:---|
| Primary | `--sf-on-surface` | 4.5:1 |
| Secondary | `--sf-on-surface-variant` | 3:1 |

Use secondary text over the effect only at large sizes: at least 24px, or 18.66px if bold, for the WCAG 3:1 threshold. Use the primary role for smaller text. The contrast guarantee applies to the defaults. If you increase a setting beyond its default, check the resulting contrast.

Default settings must produce repeatable output. Use a fixed random seed or derive the seed from the settings. Unseeded `Math.random` makes contrast and scheme tests vary between runs.

## Effect module

Export one function, `mount(host, settings, context)`. It returns an object with `update(settings, context)`, `pause()`, `resume()`, and `destroy()` methods. The context contains:

| Field | Meaning |
|:---|:---|
| `reducedMotion` | Whether the user requested reduced motion |
| `locale` | Page language |
| `scheme` | Scheme currently being drawn: `dark` or `light` |

```js
export function mount(host, settings, context) {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;inline-size:100%;block-size:100%';
  host.append(canvas);
  const ratio = Math.min(globalThis.devicePixelRatio || 1, 2);
  let values = settings;
  let scheme = context.scheme;
  let frame = 0;
  let running = false;
  const paint = () => { /* draws a frame using values with scheme tones scheme at density ratio */ };
  const tick = () => { paint(); frame = requestAnimationFrame(tick); };
  const start = () => { if (running || context.reducedMotion) return; running = true; frame = requestAnimationFrame(tick); };
  const stop = () => { running = false; cancelAnimationFrame(frame); };
  paint();
  start();
  return {
    update(next, nextContext) { values = next; scheme = nextContext.scheme; paint(); },
    pause: stop,
    resume: start,
    destroy() { stop(); canvas.remove(); }
  };
}
```

Draw only inside `host`. Add your `canvas` or `video` there and leave the rest of the page alone. Cap the pixel ratio at 2. With `reducedMotion`, draw one still frame and stop requesting frames. Receive new settings and scheme changes through `update(settings, context)` without remounting. On `destroy`, remove nodes, cancel frame requests, and release observers and listeners.

## Effect catalog

The [official effect catalog](https://effects.simai.io/) shows the effects, their schemes, and their settings. The source and catalog files live in `simai/ui-effects`. Pin the catalog URL to a commit. These examples use commit `e3a6c512f562e214bb33cab79cfac0c8ad1ead4e`, whose effects have no pairs:

```text
https://cdn.jsdelivr.net/gh/simai/ui-effects@e3a6c512f562e214bb33cab79cfac0c8ad1ead4e/
```

| Supported schemes | Effects |
|:---|:---|
| Both | `constellation-net`, `hex-conduits`, and `glyph-tide` default to dark. `contour-map` and `halftone-tide` default to light. |
| Dark only | `aurora-curtain`, `comet-flow`, `nebula-mesh`, `neon-horizon`, `abyss-caustics`, `rain-glass`, `liquid-chrome` |
| Light only | `mist-gradient`, `daylight-caustics`, `leaf-shadows`, `paper-facets`, `paper-hills` |

All 17 declare `capabilities: ["windows"]`. Configure the catalog before loading `core.js`:

```html
<script>
  window.SF_BOOT_CONFIG = {
    effects: {
      catalogue: 'https://cdn.jsdelivr.net/gh/simai/ui-effects@e3a6c512f562e214bb33cab79cfac0c8ad1ead4e/',
      indexSha256: '41dc65f33c5dd5bc519b153bd289de91e4dcf9e1632b0403edfc2f0ad018e2e2',
    },
  };
</script>
<script src="…/core/js/core.js"></script>
```

| `SF_BOOT_CONFIG.effects` key | Required | Purpose |
|:---|:---|:---|
| `catalogue` | Yes | Catalog URL pinned to a commit |
| `index` | No | Index path relative to the catalog URL. Defaults to `catalogue/index.json`. |
| `indexSha256` | No | SHA-256 digest used to verify the index itself |
| `foreign` | No | Policy for external effects. Use `sandbox` (default) to run them in a [sandboxed frame](#external-effects-in-a-sandboxed-frame) or `refuse` to reject them. |

Core fetches each effect file once: `effect.json`, the module, and the files listed in `styles`. Before anything runs, it checks each file's SHA-256 digest against `effects[].files[].sha256` in the catalog index. It executes the module from the verified bytes without downloading it again. Verification requires `crypto.subtle` in a secure context (HTTPS or `localhost`). Core runs effects from outside the pinned catalog only in a [sandboxed frame](#external-effects-in-a-sandboxed-frame).

## External effects in a sandboxed frame

An effect outside the pinned catalog, including a pair specified by an external manifest URL, runs in a separate frame. Core creates the frame as follows:

```js
window.SF_BOOT_CONFIG = {
  effects: {
    foreign: 'sandbox', // default; 'refuse' rejects effects from other sources
  },
};

const effect = await SF.Effects.loadEffect('https://example.com/fx/aurora/effect.json');
effect.sandboxed; // true

const placement = await SF.Effects.placeEffect(section, {effect: 'https://example.com/fx/aurora/effect.json'});
placement.sandboxed; // true
```

- **Trust boundary.** With no index to verify against, the frame isolates the effect. The page fetches the manifest and its files once, omitting cookies and the referring page URL. It validates the manifest with `checkEffectManifest`. The module text executes only in the frame. The effect server must support CORS, and the page's `connect-src` must permit the request. Use HTTPS or a same-origin URL ending in `/effect.json`. Invalid URLs produce `invalid-reference`.
- **Frame permissions.** The `<iframe sandbox="allow-scripts">` fills the effect region. Without `allow-same-origin`, its origin is opaque and it has no access to the page document, cookies, or storage. The frame has no `allow-top-navigation`, `allow-popups`, `allow-forms`, or `allow-modals` permissions. Top-level navigation throws, `window.open` returns `null`, and dialogs and forms are disabled. The frame is outside the accessibility tree and ignores pointer input.
- **Content policy.** The frame permits the hash-verified Core runner script, the effect module from `blob:`, inline styles, and images, audio, and fonts from `data:` and `blob:`. Its policy blocks network requests, workers, nested frames, and external images, scripts, and styles (`connect-src 'none'`, `default-src 'none'`).
- **Messages.** The page passes one `MessagePort` to the frame. The `mount` message carries module text, styles, settings validated by `effectSettings`, context, size, and palette tones. The same port carries `update`, `size`, `pause`, `resume`, and `destroy`. The frame replies only with `mounted` and `error`, which the page treats as data.
- **Lifecycle.** The same rules apply as on the page: draw a still frame for reduced motion, pause in a hidden tab or offscreen, and leave the region empty after `destroy`.
- **Theme.** The frame's `<html>` receives `theme-dark` or `theme-light` and the matching `color-scheme`. The outer region also receives the drawn theme. The page reads palette tones (`--sf-<palette>-<tone>`) from the region and passes them to the frame, so the effect can match the page without framework stylesheets inside the frame.
- **Windows.** An external effect can appear behind a group of cards only if it declares `capabilities: ["windows"]`. The frame spans the group and the layer is clipped to the windows, just as for a catalog effect.
- **Pairs.** A catalog effect's URL-based pair loads in a frame. An external effect cannot resolve a paired catalog ID. Core skips that pair and emits `sf-effect-refused` with `pair-of-foreign-effect`.

A `srcdoc` frame inherits the page's Content Security Policy in addition to its own. If the page sets `script-src`, include the runner hash and `blob:` to allow both the runner and the effect to execute:

```text
script-src 'self' 'sha256-<SF.Effects.SANDBOX_RUNNER_SHA256>' blob:
```

Use the `SF.Effects.SANDBOX_RUNNER_SHA256` string from your release. Check the hash again when upgrading the framework.

The frame has the following limits:

- A frame can navigate itself to another URL. If its document changes, Core removes the frame and emits `sf-effect-error` with `phase: 'sandbox'`. Such a request can carry information supplied to the frame, including settings, dimensions, scheme, and palette tones.
- A frame can send the page a message through `parent.postMessage`. Page-level `message` handlers must check `event.source` and `event.origin`.
- A frame may share the page's process and consume its CPU time unless the browser isolates sandboxed frames in another process.

With `foreign: 'refuse'`, Core rejects external effects with `foreign-effect-needs-sandbox` and hides placements that need an external pair with `foreign-pair-needs-sandbox`. It does not fetch those URLs. Any explicit value other than `'sandbox'` refuses external effects, so a typo fails closed. Read the current mode with `SF.Effects.foreignMode()`.

## Add an effect in markup

After the page loads, Core places a catalog effect in each region marked `data-sf-effect`. It removes the placement when the region leaves the page. At its initial scan, Core decides whether to watch for regions inserted later. It enables observation if `SF_BOOT_CONFIG.effects.catalogue` is already set or the page already contains an effect region. For a page that inserts regions later, configure the catalog before `core.js` or use `placeEffect`. Setting the catalog after page load does not start observation. Requesting an effect by ID without a catalog produces `no-catalogue`.

| Attribute | Element | Purpose |
|:---|:---|:---|
| `data-sf-effect` | Region | Catalog ID or `effect.json` URL. A URL outside the catalog identifies an [external effect](#external-effects-in-a-sandboxed-frame). |
| `data-sf-effect-settings` | Region | Settings as a JSON object. For invalid JSON, Core uses the defaults and logs a warning. |
| `data-sf-effect-theme` | Region | [Theme mode](#theme-mode): `auto` (default), `dark`, or `light` |
| `data-sf-effect-windows` | Group | Effect for [window mode](#window-mode). Use in place of `data-sf-effect`. |
| `data-sf-effect-window` | Card in the group | Marks the card as a window onto the scene. |

Core inserts `[data-sf-effect-layer]` as the region's first child. It gives statically positioned regions `position: relative` and all effect regions `isolation: isolate` to keep the layer behind the content. The region exposes placement state through these attributes:

| Attribute | Values |
|:---|:---|
| `data-sf-effect-state` | `loading`, `running`, `hidden`, `refused`, `failed` |
| `data-sf-effect-reason` | Reason for a hidden or refused effect. Present only in the `hidden` and `refused` states. |

:::example {id="guide/background-effects/declarative" label="Place a catalog effect in markup"}
:::

### Theme mode

Set a placement's theme mode to `auto` to follow the page, `dark` to request dark, or `light` to request light. Core resolves the effect in this order:

1. Use the effect itself if it supports the requested scheme.
2. Use its pair if the pair supports that scheme.
3. In `auto` mode, a single-scheme effect keeps its scheme. A dark-only effect stays dark on a light page, and a light-only effect stays light on a dark page. The region takes the drawn scheme's class.
4. If neither effect supports a fixed mode, hide the effect. The region takes the requested theme class and shows its ordinary surface.

In `auto` mode, the placement follows the theme class on `<html>`, the `sf-theme-change` event, and `prefers-color-scheme`. When the same effect can draw the new scheme, it receives `update` without remounting. Use `allowedModes` to offer only fixed modes that the effect or its pair supports.

| Reason for hiding | Condition |
|:---|:---|
| `mode-not-drawable` | Neither the effect nor its pair supports the fixed mode. |
| `foreign-pair-needs-sandbox` | The required pair uses an external URL, and external effects are disabled (`foreign: 'refuse'`) or its module was supplied outside `loadEffect`. |
| `pair-refused` | Loading the pair was refused. |
| `pair-not-loaded` | The placement needs a pair but received none, an invalid manifest, or another effect's manifest. |
| `pair-without-windows` | Window mode needs a pair that does not declare `windows`. |
| `unknown-theme-mode` | The mode is not `auto`, `dark`, or `light`. |

:::example {id="guide/background-effects/theme-modes" label="Dark, light, and hidden effects"}
:::

### Window mode

Window mode draws one scene in a layer the size of the group. The scene is visible only through the marked cards and continues across the gaps between them. Core rebuilds the window mask when the group resizes or scrolls, or when cards are added, removed, or marked as windows. Only the windows receive the effect theme. They draw no background of their own. Other cards keep the page theme. The effect must declare `capabilities: ["windows"]`. Otherwise the placement enters the `refused` state with `windows-not-declared`.

:::example {id="guide/background-effects/windows" label="One scene through two cards"}
:::

## Add an effect from JavaScript

`SF.Effects` is available as soon as `core.js` executes:

| Member | Behavior |
|:---|:---|
| `checkEffectManifest(manifest)` | Validates the manifest and returns a list of problems. An empty list indicates success. |
| `checkSetting(setting, value)` | Validates one value and returns `{ok, value}`. |
| `effectSettings(manifest, stored)` | Resolves each active manifest key to a valid stored value or its default. Omits settings whose conditions are false. Returns `{settings, invalid}`, where `invalid` lists the keys whose values were discarded. |
| `effectSchemes(manifest)` | Returns the supported schemes. Defaults to `['dark', 'light']` when `schemes` is absent. |
| `pairIsForeign(manifest)` | Returns `true` for a URL-based pair. |
| `pageScheme(document?)` | Returns `'dark'` or `'light'` from the theme class on `<html>`, falling back to the system preference. |
| `allowedModes(manifest, {pair?, foreign?})` | Returns `'auto'` and any fixed modes the effect or pair can draw. If known, pass the pair's manifest as `pair`. External pairs count in sandbox mode and are excluded under `foreign: 'refuse'`. |
| `resolveTheme(manifest, {pageScheme?, themeMode?, pair?, foreign?})` | Returns `{effect: 'self' \| 'pair', scheme}` or `{hidden: true, reason}`. When using the pair, the result includes `pair` and, for a URL-based pair, `sandboxed: true`. |
| `mountEffect(host, options)` | Mounts a loaded module. Passing `themeMode` creates a placement that resolves its theme. |
| `mountWindows(group, options)` | Mounts a loaded module in window mode. |
| `loadEffect(reference, {catalogue?, foreign?})` | Loads a catalog effect with integrity verification or prepares an external effect for a sandboxed frame. |
| `placeEffect(element, options)` | Loads and places an effect inside a region or behind a group's windows. |
| `foreignMode(value?)` | Returns `'sandbox'` or `'refuse'`. Without an argument, reads `SF_BOOT_CONFIG.effects.foreign`. |
| `SANDBOX_RUNNER_SHA256` | Base64 SHA-256 digest of the frame runner script for the page's `script-src` policy |
| `EFFECT_FORMAT` | `{schema: 'simai.effect', schema_version: 1}`, the fields to include when writing an `effect.json` manifest |
| `EFFECT_SCHEMA` | Legacy `simai.effect.v1` format label, supported until December 1, 2026. Use `EFFECT_FORMAT` for new manifests. |

### `loadEffect` and `placeEffect`

`loadEffect(reference, {catalogue, foreign})` accepts a catalog ID or an `effect.json` URL. The defaults come from `SF_BOOT_CONFIG.effects.catalogue` and `SF_BOOT_CONFIG.effects.foreign`. The promise resolves to `{id, url, manifest, module, styles, sandboxed}`. For a catalog effect, `sandboxed` is `false`. For an external effect it is `true`, and the module executes only in the frame. Rejection produces an error with a `reason` field:

| `reason` | Cause |
|:---|:---|
| `integrity` | A file's digest differs from the index. See `detail.file` for the file name. |
| `foreign-effect-needs-sandbox` | The URL is outside the pinned catalog and `foreign: 'refuse'` is set. |
| `invalid-reference` | The external URL is neither HTTPS nor same-origin, or its path does not end in `/effect.json`. |
| `no-catalogue` | No catalog is configured. |
| `not-in-catalogue` | The effect is absent from the index. |
| `file-not-in-index` | The effect's index entry omits the file. |
| `invalid-index` | The index is unreadable or has an invalid format. |
| `invalid-manifest` | Manifest validation failed. |
| `manifest-mismatch` | The manifest `id` differs from the index entry. |
| `fetch-failed` | A file failed to load. |
| `module-failed` | The module failed to execute or does not export `mount`. |
| `no-integrity-check` | The page is outside a secure context and `crypto.subtle` is unavailable. |
| `no-effect` | The effect reference is empty. |

`placeEffect(element, {effect, settings, themeMode, windows, catalogue, locale, foreign})` loads the effect and its pair, verifies catalog IDs against the index, and prepares URL-based external effects for a frame. It draws in a layer beneath the region's content. Set `windows` to `true` or a window selector to draw behind a group's windows. It returns a placement with a `sandboxed` field, or `null` on refusal. A refused region receives `data-sf-effect-state="refused"` and a `data-sf-effect-reason` with the reason from `loadEffect`. Window mode refuses an effect without `capabilities: ["windows"]` with `windows-not-declared`.

If a pair fails to load, Core emits `sf-effect-refused` for the pair. The reason is the load error, `pair-of-foreign-effect` if an external effect names a catalog ID as its pair, or `pair-failed` if the failure has no reason. Core still places the original effect. If a subsequent mode requires the missing pair, the placement stays hidden for the reason listed under [Theme mode](#theme-mode).

:::example {id="guide/background-effects/catalogue" label="Verify the index with loadEffect and placeEffect"}
:::

### `mountEffect` and `mountWindows`

Use `mountEffect` or `mountWindows` for a built-in product effect whose module the product has already loaded and verified.

```js
const manifest = await fetch('/effects/sample-dots/effect.json').then((response) => response.json());
const module = await import('/effects/sample-dots/sample-dots.js');
const host = document.querySelector('.sign-in-art');

const effect = SF.Effects.mountEffect(host, {manifest, module, stored: savedValues, scheme: 'dark'});
effect.update(newValues, {scheme: 'light'});

const placement = SF.Effects.mountEffect(host, {manifest, module, stored: savedValues, themeMode: 'auto', area: section});
placement.update(savedValues, {themeMode: 'dark'});
placement.destroy();
```

| `mountEffect` variant | Behavior |
|:---|:---|
| Without `themeMode` | Draws in `scheme` if supported, otherwise in the home scheme. Call `update(settings, {scheme})` to change the settings and scheme. |
| With `themeMode` | The placement resolves the effect and scheme from the theme mode. Supply a loaded catalog pair as `pair: {manifest, module}`. The `area` element receives the theme class and defaults to `host`. Call `update(settings, {themeMode})` to change settings and mode. |

In addition to `update`, `pause`, `resume`, and `destroy`, the placement exposes `effect` (`'self'`, `'pair'`, or `null` when hidden), `resolution` (the result from `resolveTheme`), `scheme` (the drawn scheme or `null`), and `themeMode`. The `sandboxed` field is `true` while the drawn effect runs in a frame. Calling `destroy` restores the region's original theme classes. Since `mountEffect` executes the supplied module on the page, use `loadEffect` or `placeEffect` for external code. A URL-based pair must run in the frame prepared by `loadEffect(url)`. If supplied another way, its module does not execute and the placement stays hidden with `foreign-pair-needs-sandbox`.

`mountWindows(group, {manifest, module, stored, pair, locale, themeMode, windows})` draws behind the group's windows. The `windows` selector defaults to `[data-sf-effect-window]` and `themeMode` defaults to `auto`. Call `refresh()` to rebuild the mask when using a custom selector whose matches change, for example when you change a class. If the manifest omits `capabilities: ["windows"]`, `mountWindows` throws a `TypeError`.

`mountEffect` throws a `TypeError` if the manifest is invalid or the module does not export `mount`. Each mount:

- Applies `aria-hidden="true"`, `pointer-events: none`, and `data-sf-effect` with the effect name to the drawing element. This is `host` for a direct mount or the effect layer for `placeEffect` and markup placements. The decorative background stays out of the accessibility tree and does not intercept input by default.
- Passes settings through `effectSettings` and uses the default for invalid or missing values.
- Calls `pause()` when the tab is hidden or the region is offscreen, and `resume()` when it becomes visible again.
- Remounts the effect when the user's reduced-motion preference changes, so switching to reduced motion immediately displays a still frame.
- Clears the element and removes its listeners on `destroy()`. The lifecycle methods support repeated calls in any order.

### Events

| Event | When it fires | `detail` |
|:---|:---|:---|
| `sf-effect-refused` | Loading was refused, or the placement is hidden because of an external or refused pair. The event bubbles from the region, and Core logs a warning. | `{effect, reason, …}` |
| `sf-effect-error` | A lifecycle method (`update`, `pause`, `resume`, or `destroy`) threw an error, or a markup placement failed to mount (`phase: 'mount'`). The event bubbles. | `{effect, phase, message}`, plus `sandboxed: true` for an effect in a frame |

For an effect in a frame, `phase` is `module` if the module failed to load or lacked a `mount` export. It is `mount` or the method name if that call threw, or `sandbox` if Core removed the frame after it navigated away.

The product handles mounting errors and displays its default effect as a fallback. Core runs effects that the product has not supplied and verified only in a [sandboxed frame](#external-effects-in-a-sandboxed-frame).

## Test kit

Before listing an effect, run `scripts/effect-kit.mjs` from the framework source (`simai/ui-source` at the release revision). The script requires Node.js and Playwright with Chromium installed. Pass the effect directory (containing `effect.json` and its referenced files) and the framework build root produced by [`sf-build framework --out`](/en/guide/introduction/structure/). The kit loads `core/core/js/core.js` from that root. You can also supply a directory in which `core/core` points to `distr/core` from the matching `ui` release.

```bash
node scripts/effect-kit.mjs ./effects/sample-dots ./framework-build
```

The script prints `ok` or `FAIL` and details for each check. It exits with code 1 if any check fails. Every effect must pass these eleven checks:

| Check | What it verifies |
|:---|:---|
| `manifest` | The manifest passes `checkEffectManifest`. If it fails, the remaining checks do not run. |
| `defaults` | Each setting has a valid default. |
| `mounts` | `mount()` draws inside the region and returns `update`, `pause`, `resume`, and `destroy`. |
| `no-network` | The effect requests only its own files. |
| `still-motion` | With reduced motion enabled, the effect draws and then stops requesting frames. |
| `hidden-tab` | The effect requests no frames while the tab is hidden. |
| `pixel-ratio` | The canvas dimensions do not exceed twice the region's dimensions. |
| `update` | Changing settings with `update()` preserves the region's nodes without remounting. |
| `cleanup` | After `destroy()`, the region is empty and there are no frame requests. |
| `remount` | The effect can mount again after `destroy()`. |
| `accessibility` | The decorative region is outside the accessibility tree and ignores pointer input. |

Additional checks depend on the manifest:

| Check | What it verifies |
|:---|:---|
| `scheme-<scheme>` | For each declared scheme, every sampled frame in `.theme-<scheme>` has the expected mean relative luminance: below 0.18 for dark and at least 0.18 for light. |
| `contrast-<scheme>` | With default settings, even in the worst of five frames, `--sf-on-surface` reaches 4.5:1 and `--sf-on-surface-variant` reaches 3:1 against at least 95% of pixels. |
| `scheme-switch` | A dual-scheme effect switches through `update(settings, {scheme})` without remounting, and the frame changes from dark to light or vice versa. |
| `windows` | A single scene spans the group behind three masked windows. Nothing is visible outside them, including after the group narrows. |
| `pair` | A URL-based pair is marked for sandbox-only execution and never runs on the page. A catalog ID is resolved in the catalog and verified against its index. |

Pass `--sandbox` to test the effect as an external effect as well:

```bash
node scripts/effect-kit.mjs ./effects/sample-dots ./framework-build --sandbox
```

| Check | What it verifies |
|:---|:---|
| `sandbox` | Loaded from its `effect.json` URL, the effect runs in a sandboxed frame (`sandboxed`), mounts without error, draws inside the region, and leaves the region empty after `destroy()`. |

The source includes example fixtures. `tests/fixtures/effect-sample` passes all checks. `tests/fixtures/effect-schemes` supports both schemes and window mode. `tests/fixtures/effect-bad` makes network requests, animates with reduced motion enabled and in hidden tabs, and keeps requesting frames after `destroy`. It fails `no-network`, `still-motion`, `hidden-tab`, and `cleanup`.

## Standard requirements

The `simai.effect` 1.5.0 standard has twenty mandatory requirements.

| Requirement | Behavior |
|:---|:---|
| `manifest-describes-everything` | The manifest describes the effect's name, version, label, module, styles, preview, surfaces, schemes, pair, capabilities, settings, and needs. The product lists and configures the effect without executing its code. It generates the form from the manifest using its own record view. |
| `settings-are-typed-and-bounded` | Each setting declares a key, type, label, and valid default. Numbers declare bounds, strings declare length limits, choices list options, and file settings describe site file types. A `when` condition names another setting and its valid values. Conditions must be acyclic. |
| `values-checked-before-use` | Validate stored values before saving and before passing them to the effect. Use defaults for invalid or missing values. Skip settings whose conditions are false. |
| `one-module-one-mount` | The module exports `mount(host, settings, context)` and returns `update`, `pause`, `resume`, and `destroy`. New settings and scheme changes go through `update(settings, context)` without remounting. |
| `draws-in-its-host-only` | Draw only inside the host at a pixel ratio of at most 2. Leave the rest of the page alone. |
| `no-network` | The effect makes no network requests. Available files are its own assets and site files referenced by its settings. |
| `reduced-motion-still` | Show one still frame for reduced motion. Respond immediately when the user enables the preference. |
| `hidden-tab-idle` | In a hidden tab, stop drawing and requesting frames. |
| `not-in-the-way` | The decorative layer sits beneath controls, stays outside the accessibility tree, and ignores pointer input by default. An in-page effect with `interactive: true` can receive pointer input in uncovered areas, but takes no focus and stays out of the Tab order. A sandboxed external effect never receives pointer input. Right-clicking the background can open a small menu with the effect name, version, author, homepage, and a pause action. |
| `clean-destroy` | Remove nodes, frame requests, observers, and listeners on `destroy`. The effect must support mounting again. |
| `schemes-and-pair-declared` | Declare the supported schemes, home scheme first. Design each for its own background. Omitting the field indicates support for both. A single-scheme effect may name a pair for the other scheme. |
| `theme-follows-the-placement` | Resolve `auto`, `dark`, or `light` using the effect first, then its pair. In auto mode a single-scheme effect can keep its own scheme on a page of the opposite theme. For an unsupported fixed mode, show the ordinary surface. Offer only drawable fixed modes in the editor. |
| `area-takes-the-drawn-theme` | Apply the drawn scheme's class to the region. At default settings, primary text must reach 4.5:1 and large secondary text at least 3:1. |
| `drawn-with-palette-tones` | Select palette tones for each scheme and use them to draw the effect. |
| `windows-are-mask-safe` | An effect with `windows` draws one continuous scene across the card group without depending on content hidden by the mask. Only the windows take the effect theme. |
| `failure-falls-back` | If the effect fails to mount or crashes, report the error (`sf-effect-error`) and show the product's fallback effect. |
| `foreign-effects-sandboxed` | Run an external effect only in a frame without `allow-same-origin`, under a restrictive Content Security Policy. Supply settings through messaging. |
| `pair-under-the-same-trust` | Apply the same trust rules to the pair. Verify catalog IDs against the index. Run external URLs only in a sandboxed frame and refuse them when sandboxing is unavailable. |
| `installed-effects-checked` | Before installation, verify permitted files, sizes, the manifest, and each file's digest. Install the effect disabled until a user enables it. |
| `kit-before-listing` | Before listing an effect, run the test kit, including applicable checks for schemes, contrast, scheme changes, window mode, and paired effect trust. |

The standard draws on the [component interaction rules](/en/guide/standards/interaction-rules/) for motion and failure isolation. Review the requirements manually. The kit measures the behavior that can be verified in a browser.

## See also

- [Standards map](/en/guide/standards/map/) lists related standards and their machine-readable copies.
- [Component interaction rules](/en/guide/standards/interaction-rules/) covers reduced motion and failure isolation.
- [Themes](/en/guide/colour/themes/) describes `theme-dark`, `theme-light`, and regions with their own theme.
- [Color primitives and palettes](/en/guide/colour/palettes/) describes the tones used to draw an effect.
- [Motion](/en/guide/size-and-type/motion/) explains the system reduced-motion preference.
- [Build the framework package with `sf-build`](/en/guide/introduction/structure/) explains how to prepare a framework build for the test kit.
