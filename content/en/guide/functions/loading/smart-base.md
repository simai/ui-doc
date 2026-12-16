---
title: "Load the smart component base"
description: "Use SF.loadSmartBase and SF.smartBaseReady to access the shared base on a page that has no smart elements yet."
---

# Load the smart component base

All smart components on a page share a base that provides the base class, templates, and page language. Normally the first smart element loads it. If a project script needs the base earlier, for example to define its own component, call `SF.loadSmartBase()`. `SF.smartBaseReady` resolves once the base is available, however it was loaded.

## Usage

```js
const smart = await SF.loadSmartBase();   // same as SF.smart
const same = await SF.smartBaseReady;      // the base, regardless of how it was loaded
```

| Member | Behavior |
|:---|:---|
| `SF.loadSmartBase()` | Loads the base if needed and resolves to `SF.smart`. Subsequent calls reuse the loaded base. |
| `SF.smartBaseReady` | Resolves to `SF.smart` when a smart element or `SF.loadSmartBase()` loads the base. The promise itself does not start loading. |

## Availability

Both APIs are available after `sf-loader-init`. The base itself is available once loaded. Wait for Loader with [`await SF.ready`](/en/guide/functions/loading/ready/).

## Example

The button loads the base and shows its members. Both calls resolve to the same `SF.smart` object.

:::example {id="guide/functions/smart-base" label="Load the base" preview=sandbox log_console=true}
:::

## Special cases

- On a page with no smart elements, `SF.smartBaseReady` stays pending until something calls `SF.loadSmartBase()`.
- If loading fails, `SF.loadSmartBase()` resolves to `null` and logs the warning `smart base load failed`. Check the result before using `extends`.
- When the base loads, `window` receives `sf-smart-base-ready` once per page. Use the promise if your script might run after that event.

## See also

- [Define a smart component](/en/guide/functions/loading/smart/) describes the members of `SF.smart` and how to write a component.
- [Loading and the shared runtime](/en/guide/smart-components/runtime/) explains how components share the base.
