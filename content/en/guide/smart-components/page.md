---
title: "On the page"
description: "Use a smart component from HTML and JavaScript through attributes, properties, change events, cancelable requests, and data-sf-action buttons."
---

# On the page

You can use a smart component directly in page markup or JavaScript without an assembly. Supply settings as attributes or properties, read values from the element, listen for DOM events, and invoke actions through element methods or buttons with `data-sf-action`.

## Add a component to a page

The `ui` distribution includes smart components in `distr/smart/`. Loader locates them using `window.sfPath`, which the project template sets once before loading `core.js`. See [Load order](/en/guide/connection/project-setup/#load-order) and [Global settings](/en/guide/connection/project-setup/#global-settings). Include these three lines in the page head:

```html
<link rel="stylesheet" href="/assets/simai-framework/ui/distr/core/css/core.min.css">
<script>window.sfPath = '/assets/simai-framework/ui/distr/';</script>
<script src="/assets/simai-framework/ui/distr/core/js/core.min.js"></script>
```

Once Core is loaded, add the component tag to the page:

:::internal_preview {size="tall" title="Live example"}
[Open the demo](/en/demos/guide/smart-button/)
:::

:::code {src="../../../../examples/guide/smart-button/index.en.html" lang="html" title="index.html"}
:::

When Loader finds `<sf-button>`, it loads the smart button and its dependencies. It also picks up elements added later, such as markup received from the server.

- The first smart component loads the [shared runtime](/en/guide/smart-components/runtime/) once for the page.
- Pin Core and smart components to the same release. Use all files from that release. See [Release and release record](/en/guide/connection/delivery/#release-and-release-record).
- To use a component from a package, declare the package in `SF_BOOT_CONFIG.packages` before loading Core, then add the component tag. If the package is missing from the configuration, Loader skips the component and logs the tag and the reason in the console. This applies to `<sf-view-table>`, `<sf-view>`, `<sf-view-properties>`, `<sf-admin-menu>`, and other components from the `pro` package. See [Prebuilt `pro` package](/en/guide/introduction/structure/#prebuilt-pro-package) and [Partner and project packages](/en/guide/smart-components/packages/).

## Wait for the element definition

If your script needs to use an element as soon as it appears on the page, wait for its tag to be defined:

```js
await SF.whenDefined('button'); // same as customElements.whenDefined('sf-button')
const button = document.querySelector('sf-button');
```

- Wait even if the component script has already loaded. The tag can be defined only after the shared runtime is available.
- Settings and values are ready to use as soon as the tag is defined.
- `SF.whenDefined()` does not load the component. If the tag is absent from the page, the promise stays pending. To create a new element, use `await SF.createAsync('button')`. See [Loader events](/en/guide/connection/loader/#loader-events).
- The element dispatches the base event `sf-after-render` after each render. See [Base interface](/en/guide/smart-components/model/#base-interface).

## Example

```html
<sf-switch id="notify" label="Notifications" name="notify"></sf-switch>

<sf-modal id="confirm" heading="Delete record?">…</sf-modal>
<button type="button" data-sf-action="confirm.open">Delete</button>

<script>
  document.querySelector('#notify')
    .addEventListener('change', (event) => console.log(event.currentTarget.checked));
</script>
```

| Interface member | How to use it on the page |
|:---|:---|
| Setting | Set a tag attribute such as `label` or `size`. Pass lists and objects as properties, for example `element.items = [...]`. |
| Value | Read a property on the element, such as `element.checked` or `element.selected`. |
| Event | Call `addEventListener` on the element. |
| Action | Call a method such as `element.open()` or use a button with `data-sf-action="<id>.<action>"`. |

## Event names

Event names and payloads come from the [shared vocabulary](/en/guide/smart-components/names/). The manifest declares an event with a **verb** such as `close`, `saved`, or `change`. The build derives the DOM event name:

| Kind | Pattern | Example |
|:---|:---|:---|
| Request | `<tag>-<verb>` | `sf-view-properties-close` |
| Completed event | `<tag>-<verb>ed` | `sf-view-properties-saved` |
| Shared trait event | `sf-<trait>-<verb>` with `tag` in `detail` | `sf-field-reset` |
| Native browser event | Native name when `"carries": "native"` | `change`, `input` |
| Partner package component event | `<tag>-<verb>` with the package prefix | `acme-map-pick` |

Assembly rules receive the event as `<role>.<verb>`. Enter only the verb in the manifest’s `events` list. An `sf-…` name there is an error because the build generates that name. Mark a component-specific verb with `"own-verb": true` and store its user-facing label in the language file under `events.<name>.label`.

- `detail` is always an object, as in `select {ids}` and `delete {ids, revisions}`.
- Include only identifiers and data in `detail`. Leave DOM elements out of the payload.
- Event names use neither colons nor the `-intent` suffix. Older names such as `sf-accordion:toggle`, `sf-menu:navigate`, `sf-field:reset`, and `sf-code-input:complete` remain available as aliases with an expiration date while components adopt the naming pattern.
- Each action produces one event, dispatched by the component that owns the action. An assembly’s `emit` step creates a distinct assembly event. It does not forward a part’s event under the assembly’s name.

## The change event

`change` reports a **user action**: the user changed a value directly or pressed a button that invoked an action such as reset.

- Setting a value externally through a setting, an action, or a form reset does not send a change notification back. Native HTML fields behave the same way.
- An assembly rule that also needs to observe external changes listens for `data.<key>` on the key bound to the value.
- A form field can use native `input` and `change` events (`"carries": "native"`). They must reach the host element. Read the value from the host in the listener because `event.target` may be the internal input.

```js
const quantity = document.querySelector('#amount');
quantity.addEventListener('change', () => {
  // Read the value from the host; event.target may be an internal input.
  console.log(quantity.value);
});
```

## Cancelable requests

Declare `"cancelable": true` when a component dispatches an event **before** acting and waits for a decision.

| Who can decline | How |
|:---|:---|
| Page | Call `event.preventDefault()`. |
| Assembly rule | Use the `refuse` step. See [Rules](/en/guide/smart-components/rules/). |

If the request is declined, the action returns `refused`. Examples include resetting a field to its inherited value and closing a window.

```js
const editor = document.querySelector('#editor');
editor.addEventListener('sf-modal-close', (event) => {
  if (event.detail.unsaved && event.detail.reason !== 'api') {
    event.preventDefault(); // keep the dialog open
  }
});
```

## Buttons with `data-sf-action`

Set `data-sf-action="<element ID>.<action>"` on a page button to invoke an action without writing JavaScript. The available actions are generated from the component’s `actions` list.

```html
<sf-drawer id="filters" label="Filters">…</sf-drawer>
<button type="button" data-sf-action="filters.open">Filters</button>
<button type="button" data-sf-action="orders.refresh">Refresh list</button>
```

Plain slot content also uses this attribute to request an action from its assembly. See [Slots](/en/guide/smart-components/slots/).

## Measure a component

Many smart component tags use `display: contents`. Their children have dimensions, but the host occupies zero pixels. For example, `<sf-button>` can have an `offsetHeight` of `0` even though its button is visible and working. In automated tests and AI tools, measure the rendered content, such as `element.querySelector('button')`, or the first child element.

Styles set on the tag still reach the rendered markup. Alongside `display: contents`, the tag retains inheritable styles for color, font (except font size), text alignment and wrapping, and `direction`, as well as all `--sf-…` custom properties. The component’s markup inherits styles supplied through a `style` attribute, `element.style.color`, or `element.style.setProperty('--sf-…', …)`. Font size is excluded from the host to avoid applying a relative size twice.

## Page interface boundaries

- Read state through values. The interface has no getter methods.
- Listen for the assembly’s own events. Its parts are internal to the assembly.
- State is visible in markup without state classes added by a script. See [Markup and templates](/en/guide/smart-components/markup/).

## See also

- [Component model](/en/guide/smart-components/model/) describes the four parts of the interface.
- [Loading and the shared runtime](/en/guide/smart-components/runtime/) explains load order.
- [Windows and panels](/en/guide/smart-components/layers/) covers reasons for closing and the `<tag>-close` event.
- [Names and shared vocabulary](/en/guide/smart-components/names/) lists event verbs and their payloads.
