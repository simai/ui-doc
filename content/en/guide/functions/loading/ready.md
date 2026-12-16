---
title: "Loader readiness"
description: "Use SF.ready to wait for Loader startup or run a callback once both Loader and the document are ready."
---

# Loader readiness

`SF.ready` tells a page script that Loader has started and its APIs are available, including `SF.Loader`, `SF.create`, `SF.whenDefined`, and `SF.loadSmartBase`. You can await it as a promise or pass it a callback. Both forms work whether the script runs before or after Loader starts.

## Usage

```js
const SF = await window.SF.ready;      // window.SF with Loader running
window.SF.ready((SF) => { /* … */ });  // call the function when ready
```

| Form | Behavior |
|:---|:---|
| `await SF.ready`, `SF.ready.then(fn)` | Resolves to `window.SF` once Loader dispatches `sf-loader-init`. The promise never rejects. |
| `SF.ready(fn)` | Calls `fn(window.SF)` once, after Loader starts and the document has been parsed. If both conditions already hold, the callback runs synchronously. |
| `window.SF_ON_READY.push(fn)` | Queues a callback from a script that runs before `core.js`. It runs at the same point as an `SF.ready` callback. |

## Availability

Core exposes `SF.ready` on `window.SF` as soon as `core.js` runs, before the next page script. Each page has one instance. Loading `core.js` again or loading a component bundle preserves that instance.

## Example

The example checks readiness on load and again when you click the button. The second check resolves immediately because Loader has already started.

:::example {id="guide/functions/ready" label="Loader readiness" preview=sandbox log_console=true}
:::

A script placed before `core.js` can queue its callback:

```html
<script>
  (window.SF_ON_READY = window.SF_ON_READY || []).push((SF) => SF.loadSmartBase());
</script>
<script src=".../distr/core/js/core.js"></script>
```

## Special cases

- A listener registered after `sf-loader-init` has fired will miss the event. Use `SF.ready` to handle either startup order.
- Components and the smart component base have their own readiness checks. Use [Wait for an element](/en/guide/functions/loading/when-defined/) for a component or [`SF.loadSmartBase()`](/en/guide/functions/loading/smart-base/) for the base.

## See also

- [Loader events](/en/guide/connection/loader/#loader-events) lists the events and the order in which APIs appear.
- [On-demand loading](/en/guide/functions/loading/loader/) describes the `SF.Loader` API.
