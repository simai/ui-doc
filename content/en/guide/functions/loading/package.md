---
title: "Component set API"
description: "Access functions exported by the pro, view, chat, mail, editor, effects, and chart component sets with SF.package."
---

# Component set API

Component sets (pro, view, chat, mail, editor, effects, and chart) are added to a page separately from SIMAI Framework. Each set can export functions for page scripts. `SF.package('<set>')` returns a promise for the object registered by the set. See the set’s documentation for its functions and parameters.

## Usage

```js
const effects = await SF.package('effects');
```

| Parameter | Purpose |
|:---|:---|
| `name` | The set name as declared in the Core script’s `data-sf-sets` attribute or in `SF_BOOT_CONFIG.packages`. |

The promise resolves to the set’s exported functions, supplied by its bundle through `SF.RuleLoader.registerPackage(name, {exports})`. If the set’s code has not loaded yet, Loader loads its API element.

## Availability

Core exposes `SF.package` as soon as `core.js` runs. A call made before Loader starts waits for it.

## Example

The first button requests the `pro` set, which this page declares. The second requests `chart`, which it does not. The log shows the first set’s exports and the error for the undeclared set.

:::example {id="guide/functions/package" label="Component set API" preview=sandbox log_console=true}
:::

Declare a set on the Core script:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="effects"></script>
```

## Special cases

- If the page does not declare the set, the promise rejects with an error showing the declaration to add: `data-sf-sets="<set>"` on the Core script or `SF_BOOT_CONFIG.packages.<set> = true`.
- If a declared set supplies no exports within ten seconds, the promise rejects with `gave no exports within 10000 ms`.

## See also

- [Connect a component set](/en/sets/connect/) covers declarations, versions, and set URLs.
- [Component sets](/en/sets/) lists the available sets and their documentation.
