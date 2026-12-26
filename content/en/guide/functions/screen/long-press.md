---
title: "Long press"
description: "Use SF.longPress to recognize a 500 ms touch, cancel on scroll, suppress the browser menu, and ignore the click after a long press."
---

# Long press

`SF.longPress` calls your function when a user holds a finger on an element for 500 ms. Framework lists, cards, and boards use the same gesture. See [Long press](/en/guide/size-and-type/touch-screens/#long-press) in the touch screen guidelines.

## Usage

```js
const watch = SF.longPress.watch(card, {
  accepts: (event) => !event.target.closest('button, a, input'),
  press: () => openMenu(card),
});

card.addEventListener('click', (event) => {
  if (watch.swallowed()) return;   // this release follows a long press
  openCard(card);
});

watch.stop();                      // stop observing
```

| Member | Behavior |
|:---|:---|
| `ms` | `500`, the default hold duration in milliseconds. |
| `watch(target, {accepts, press, ms})` | Calls `press(event)` when a primary touch stays on `target` for `ms` milliseconds and `accepts(event)` accepted the initial `pointerdown`. By default, `accepts` accepts every starting target and `ms` is 500. Returns `{swallowed(), stop()}`. |
| `swallowed()` | Returns `true` once for the click the browser sends after a recognized long press. Use it to skip the element’s normal click action. |
| `stop()` | Removes all listeners. |

## Behavior

- Only a primary touch with `pointerType` set to `touch` can trigger a long press. Mouse and pen input do not trigger it.
- If the browser interprets the touch as scrolling, `pointercancel` cancels the gesture before `press` runs.
- The browser’s long-press context menu stays closed while the finger is held down.
- The `press` callback defines the action. On a surface with multiple selection, it selects the item and enters selection mode. Otherwise it opens the item’s “⋯” menu. Always provide a visible alternative, such as a “Select” or “⋯” button.

## Availability

Available from Core as soon as `core.js` runs. Releases before `core.runtime` 1.69.0 lack this object. Check `window.SF?.longPress` when supporting older releases.

## Example

Open the page on a phone or enable touch emulation in developer tools, then hold a finger on the card. The log records the long press. A short tap opens the card. Releasing after a long press does not also open it.

:::example {id="guide/functions/long-press" label="Long press on a card" preview=sandbox log_console=true}
:::

## See also

- [Touch screens](/en/guide/size-and-type/touch-screens/) covers gestures and their visible alternatives.
- [Device layout and pointer](/en/guide/functions/screen/device/) describes `SF.device`.
