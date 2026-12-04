---
title: "View preferences"
description: "Use SF.Preferences to save column order, column widths, sorting, and list density in the browser and on the host."
---

# View preferences

When users change column order, adjust widths, sort records, or choose a list density, they expect the same view the next time they open it. `SF.Preferences` gives components a common way to save those choices. A component can read a keyed value synchronously before its first render. The browser stores the value locally. If the host, such as Larena, supports user preferences, it receives a copy too.

## Usage

```js
const key = 'sf-table/orders';
const view = SF.Preferences.read(key);              // value or null
SF.Preferences.write(key, {density: 'compact'});
const stop = SF.Preferences.subscribe(key, (value) => apply(value));
SF.Preferences.remove(key);                          // “Reset view”
```

| Member | Behavior |
|:---|:---|
| `read(key)` | Immediately returns the host-supplied value if available, otherwise the browser copy. Returns `null` if neither exists. |
| `readMerged(...keys)` | Merges values field by field, from general to specific, as in `readMerged('sf-table/*', 'sf-table/orders')`. |
| `write(key, value)` | Saves a plain JSON value in the browser. If a host is connected, sends the value 400 ms after the last write. Skips duplicate values. Returns `false` for an invalid key. |
| `remove(key)` | Removes the value from the browser and host and notifies subscribers with `null`. |
| `subscribe(key, listener)` | Calls `listener(value, key)` when a value arrives from the host, changes in another tab, or is removed. Returns an unsubscribe function. |
| `preload(values)` | Supplies host preferences for the current user as `{key: value}`. Values that differ from the browser copy replace it and are sent to subscribers. |
| `useHost(adapter)` | Connects a host adapter with `{save(key, value), remove(key), load?(keys)}`. |
| `load(keys)` | Requests keys the host has not yet supplied. |
| `hosted` | Indicates whether a host is connected. |
| `flush()` | Sends pending writes to the host immediately. This also happens automatically when the user leaves the page. |

Use a key in the form `<component>/<instance>`, such as `sf-table/orders`. The key can be up to 200 characters long. Its parts can contain letters, digits, and the characters `_ . * : -`.

## Availability

Available from Core as soon as `core.js` runs.

## Example

The example host stores preferences in memory, supplies them through `preload`, and logs what it receives. Choose a density to write the preference. The host receives it after 400 ms. Use Reset to remove it.

:::example {id="guide/functions/preferences" label="View preferences" preview=sandbox log_console=true}
:::

You can include the host’s values in the page markup before the first read:

```html
<script type="application/json" data-sf-preferences>{"sf-table/orders": {"density": "compact"}}</script>
```

## Special cases

- With a missing or invalid key, `read` returns `null` and `write` returns `false`. Nothing is stored.
- A local write does not call its own subscribers.
- If browser storage is unavailable, for example in a sandboxed frame or when blocked by browser settings, `read` can return only values supplied by the host. Writing a key that the host has never supplied does not make it available to `read`.

## See also

- [View preferences for smart components](/en/guide/smart-components/view-preferences/) lists the settings each component remembers.
- [Interaction rules](/en/guide/standards/interaction-rules/) explains where preferences are stored and how to reset them.
