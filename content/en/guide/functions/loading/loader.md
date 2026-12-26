---
title: "On-demand loading"
description: "Use SF.Loader to load elements missing from the markup, wait for a class-based component, or watch a region for newly rendered components."
---

# On-demand loading

Loader finds components in page markup and loads their code automatically. Use `SF.Loader` to preload an element you will insert later, such as a menu or a dialog editor, and find out which tags loaded. It can also return a registered class-based component and watch a region where an element renders new content.

## Usage

```js
const {ready, missing} = await SF.Loader.ensure(['input-date', 'sf-dropdown'], {timeout: 3000});
SF.Loader.ready('Inputs', (Inputs) => { /* component class or object */ });
SF.Loader.ensurePlugin('toast');
const stop = SF.Loader.watch(panel);
SF.Loader.preloadIcons([{icon: 'mail'}]);
```

| Member | Behavior |
|:---|:---|
| `ensure(tags, {timeout})` | Loads the elements named in a string or array. A short name such as `input-date` stands for `sf-input-date`. Resolves to `{ready, missing}`, listing defined and undefined tags. The timeout defaults to 3000 milliseconds. Use `Infinity` to wait indefinitely. The promise never rejects. Already defined tags require no additional work. |
| `ready(name, callback)` | Calls `callback` with a class-based component’s class or object once registered, or immediately if already registered. Use its registry name (`Inputs`, `Toast`), which can differ from the object name (`SF.Input`). This call does not start loading. |
| `ensurePlugin(name)` | Loads a component or utility rule by name as if its class had appeared in the markup. Returns `false` if the rule does not exist. |
| `watch(root)` | Tells Loader to scan a region where an element renders content, such as a panel or dialog at the end of `body`. Loader continues to load components added there. Returns a function that stops watching the region. |
| `unwatch(root)` | Stops watching a region registered with `watch`. |
| `preloadIcons(entries)` | Adds icons to the first icon font request when the component discovers their names only at runtime. See [Icons](/en/components/content/icons/#javascript). |
| `theme`, `themePreference`, `setTheme`, `changeTheme` | Read and change the [page theme](/en/guide/functions/actions/theme/). |
| `clearCache()` | Clears the rule lists saved in the browser. Loader rebuilds them on the next page load. |
| `smartPath`, `minified` | The distribution’s smart component directory URL and a flag indicating minified files. |

`registerComponent` and `ensureSmartElementLoaded` are used internally by components and Loader.

## Availability

`SF.Loader` is available after Loader starts and dispatches `sf-loader-init`. Use [`await SF.ready`](/en/guide/functions/loading/ready/) to wait for it.

## Example

The button requests a quantity field missing from the markup and a tag that does not exist. The log shows which tag was defined, and the quantity field appears below the button.

:::example {id="guide/functions/loader" label="On-demand loading" preview=sandbox log_console=true}
:::

## Special cases

- `ensure` lists tags with no rule or an expired timeout in `missing`. Render the available components and provide a fallback for the rest.
- Loader automatically loads elements already in the markup. See [Wait for an element](/en/guide/functions/loading/when-defined/) to wait for their definitions.
- An element rendered later inside another component’s region can remain undefined unless you call `watch`. Loader scans the page, which does not automatically include every component’s rendered content.

## See also

- [How Loader works](/en/guide/connection/loader/) explains loading rules, dependencies, and caching.
- [Create an element](/en/guide/functions/loading/create/) shows how to create an element and wait for it.
