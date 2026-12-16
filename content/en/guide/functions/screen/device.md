---
title: "Device layout and pointer"
description: "Use SF.device to determine layout from available width, distinguish coarse and fine pointers, and filter items by their devices setting."
---

# Device layout and pointer

`SF.device` answers two separate questions from the [touch screen guidelines](/en/guide/size-and-type/touch-screens/). Which **layout** does the component use, `phone` or `desktop`? Which **pointer** does the page have, `coarse` (touch without a mouse) or `fine`? Components can also use this API to filter items marked with `devices`.

## Usage

```js
SF.device.layoutOf(element);          // 'phone' when the element has less than 600 px of space, otherwise 'desktop'
SF.device.pointer();                  // 'coarse' or 'fine'
const stop = SF.device.watchLayout(element, (layout) => redraw(layout));
SF.device.watchPointer((pointer) => redraw(pointer));

SF.device.itemsInLayout(items, 'phone');                   // items visible on phones
SF.device.markDevices(items, {nowrap: ['desktop']});       // custom component breakpoints
```

| Member | Behavior |
|:---|:---|
| `PHONE_BELOW` | `600`. A component uses the `phone` layout when its available width is below this threshold in pixels. |
| `LAYOUTS` | The layout names, `['phone', 'desktop']`. |
| `COARSE_QUERY` | The media query `(pointer: coarse) and (not (any-pointer: fine))`. |
| `layoutOf(target)` | For an element, uses the width available to it. For a number, uses that width. Returns an explicit `phone` or `desktop` string unchanged. |
| `layoutOfWidth(width)` | Returns the layout for a width. A zero or missing width, as for an element before layout, gives `desktop`. |
| `layoutPlace(element)` | Returns the element itself or its closest ancestor with `container-type`, including across a shadow root. Returns `null` for the page. |
| `watchLayout(element, callback)` | Calls `callback(layout)` when the layout changes, with no initial call. Returns a `stop()` function. |
| `pointer()` | Returns `'coarse'` when `COARSE_QUERY` matches and `'fine'` otherwise. |
| `watchPointer(callback)` | Calls `callback(pointer)` on pointer changes. Returns `stop()`. |
| `devicesOf(item)` | Returns the item’s layouts from its `devices` array or space-separated string, ignoring unknown names. Returns `null` for an item visible everywhere. |
| `inLayout(item, layout)` | Returns whether the item is visible in the layout. |
| `itemsInLayout(items, layout, {options})` | Returns visible items, filtering nested `items` as well. With `options: true`, also filters `options`. Preserves the input items. |
| `markDevices(items, marks)` | Applies the component’s defaults, such as `{id: ['desktop']}`, from an object or `Map` to items without their own `devices`. Includes nested items. Author-supplied settings take precedence. Returns new items. |

## Availability

Available from Core as soon as `core.js` runs. Releases before `core.runtime` 1.69.0 lack this object. Check `window.SF?.device` when supporting older releases.

## Example

Use the buttons to set the container width to 320, 480, or 720 pixels. When its actual width reaches 600 pixels, the layout changes from `phone` to `desktop`. On a touch device without a mouse, the pointer indicator shows `coarse`.

:::example {id="guide/functions/device" label="Layout and pointer" preview=sandbox log_console=true}
:::

## Special cases

- A component in a narrow sidebar uses the `phone` layout even on a wide page.
- A host that already knows its layout can pass the layout name directly, as the `device` attribute does in [Settings](/en/smart/navigation/settings/#phone-and-desktop).
- The module is stateless. A copy bundled with a component set produces the same result as Core.

## See also

- [Touch screens](/en/guide/size-and-type/touch-screens/) explains the layout and input guidelines.
- [Long press](/en/guide/functions/screen/long-press/) covers `SF.longPress`.
- [Breakpoints](/en/guide/functions/screen/breakpoints/) exposes viewport width thresholds to scripts.
