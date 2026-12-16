---
title: "Interface fragments"
description: "An interface fragment is a composite smart component in a named page region. Its descriptor declares its regions, ports, access requirement, URL keys, and budget."
---

# Interface fragments

Build an application page from **fragments**, such as a file list, folder tree, notification counter, or record card. Each fragment is a composite smart component placed in a named page region such as `content`. It communicates with the application through exactly one host port and with neighboring components through published composition ports. An interface fragment has a different purpose from a page, a template, a server-side include with its own behavior, or a [Recipe fragment](/en/guide/layouts/building/recipe-templates-and-variants/#recipe-terminology), which is a reusable part of a build plan. The interface fragment standard is [`simai.interface-fragment`](/en/guide/standards/map/#interface-fragment-simai-interface-fragment) 1.0.2.

## How fragments communicate

Fragments operate independently:

- A fragment never calls another fragment's methods, accesses its host port, or looks it up in the DOM.
- A fragment sends values through its published outputs and receives values through its declared inputs.
- The page defines one `layout.scope`. Its fragments serve as endpoints, and the page declares the routes between their ports.
- Each route connects two existing endpoints with matching [value types](/en/guide/layouts/reference/value-types/).

A routed value identifies what changed and where. The receiving fragment loads its own data. For example, a file list emits `files-moved` with file IDs and folder information. The folder tree receives the value and reloads the relevant folders through its own host port, using its own permissions. Effects reported by the application reach fragments through the same routing mechanism via the [page host](#page-host).

```json
{
  "id": "files-page",
  "type": "layout.scope",
  "props": {"routes": [
    {"id": "moved-to-tree",
     "from": {"endpoint": "files", "port": "moved"},
     "to": {"endpoint": "folders", "port": "moved"}}
  ]}
}
```

## Page host

In its port response, the application can report **effects** (`effects`) describing what else changed as a result of an intent. Moving files, for example, can affect the file list, folder tree, and counter. The `<sf-page-host>` element publishes these effects. It is a `layout.scope` endpoint with only outputs, one for each page value type. Each output uses the unversioned type name: `record-changed`, `record-removed`, `collection-changed`, `files-moved`, `counter`, `navigation`, or `preference-changed`. The page's routes deliver the effects to fragments.

```html
<sf-composition-scope data-sf-routes='[{"id": "files-refresh",
    "from": {"endpoint": "host", "port": "collection-changed", "value": "collection-changed.v1"},
    "to": {"endpoint": "files", "port": "changed", "value": "collection-changed"}}]'>
  <sf-page-host data-sf-endpoint="host"></sf-page-host>
  <sf-fragment data-sf-fragment="shop.file-list">
    <shop-file-list data-sf-endpoint="files"></shop-file-list>
  </sf-fragment>
</sf-composition-scope>
```

The example shows the markup that the server would normally render from a composition Document. The `<sf-page-host>` is hidden and has no inputs. Each end of a route uses the type spelling declared by that port. The host outputs use legacy labels such as `collection-changed.v1`, while the file list declares the unversioned name. Both names identify the [same type](/en/guide/layouts/reference/value-types/#type-name), so the route is valid.

Effects are a list of `{type, value}` entries. Use the unversioned type name, such as `record-changed`. Until December 1, 2026, the legacy label `record-changed.v1` is also accepted and maps to the same output. Call `SF.Composition.publishEffects(effects, {origin})` to publish the list. The function finds the host in the `sf-composition-scope` containing `origin`, usually the fragment that received the response. If you omit `origin` or it lies outside a scope, the function uses the page's sole host.

```js
const answer = await host.raise('files.move', payload, {signal});
const {published, refused} = SF.Composition.publishEffects(answer.effects ?? [], {origin: fileList});
```

The host validates each effect against its type. It rejects invalid values and unpublished types while publishing the other effects. The function returns `{published, refused}`. The `published` list contains the published types. Each `refused` entry contains `{type, reason}`. Reasons include `type_not_published`, `value_invalid` (with `message`), and `no_page_host` if no unique host can be found. The host reports rejections in an `sf-page-host-refused` event with `detail: {refused}`. The element itself also exposes `publish(effects)`.

## Fragment descriptor

Each fragment publishes a JSON **descriptor** with `"schema": "simai.interface-fragment.v1"`. It declares everything the fragment exchanges or requires.

```json
{
  "schema": "simai.interface-fragment.v1",
  "id": "shop.order-list",
  "element": "shop-order-list",
  "regions": ["content"],
  "port": {"standard": "simai.composite-host-port", "version": "1.0.4"},
  "outputs": {
    "changed": {"value": "record-changed", "summary": "Order updated in the list."}
  },
  "inputs": {
    "removed": {"value": "record-removed", "summary": "Remove the order from the list."}
  },
  "operation": "orders.read",
  "url_state": ["status", "page"],
  "budget": {"kb": 40, "first_answer_ms": 300}
}
```

| Field | Meaning | Rule |
|:---|:---|:---|
| `schema` | Format identifier | `simai.interface-fragment.v1` or `simai.interface-fragment` with `"schema_version": 1` |
| `id` | Fragment name | At least two dot-separated segments using lowercase Latin letters, digits, and hyphens, such as `shop.order-list` |
| `element` | Element tag | Custom element name containing a hyphen, such as `shop-order-list` |
| `regions` | Page regions that accept this fragment | One to eight unique names. Each starts with a lowercase letter followed by up to 31 lowercase letters, digits, or hyphens. |
| `port` | Host port standard and version | `{standard, version}` with a full version such as `1.0.4` |
| `outputs` | Output ports | Up to 16 ports. Each declares a supported `value` type using its unversioned name (such as `record-changed`) or, until December 1, 2026, its legacy label (`record-changed.v1`). The `summary` can contain up to 1,000 characters. |
| `inputs` | Input ports | Same rules as `outputs` |
| `operation` | Access operation required to display the fragment | A lowercase letter followed by up to 127 lowercase letters, digits, periods, underscores, colons, or hyphens |
| `url_state` | URL keys owned by the fragment | Up to 16 unique keys. Each starts with a lowercase letter followed by up to 63 lowercase letters, digits, underscores, or hyphens. |
| `budget` | Resource and response time limits | `kb` is the size in kilobytes beyond the shared base, from 0 to 2,048. `first_answer_ms` is the time to first response in milliseconds, from 0 to 10,000. |

Every field in the table is required. Additional fields are invalid. Each input or output port accepts only `value` and `summary`.

## Validate a descriptor

`SF.Composition.checkFragmentDescriptor(descriptor)` returns a list of problems. An empty list means the descriptor is valid. The function preserves the input without correcting or coercing values. The same function is available in `distr/core/js/composition/index.mjs`, so package checks, pages, and tests apply the same rules. The format identifier is available as `SF.Composition.FRAGMENT_DESCRIPTOR_SCHEMA`. Schema version 1.2.0 ships in the `ui` distribution at `distr/core/contracts/interface-fragment.v1.schema.json`.

```js
SF.Composition.checkFragmentDescriptor(descriptor); // []

SF.Composition.checkFragmentDescriptor({
  ...descriptor,
  regions: [],
  inputs: {removed: {value: 'files.v9', summary: 'Remove the order.'}},
  script: 'init.js'
});
// [
//   'script: undeclared',
//   'regions: one to eight region names',
//   'inputs.removed: unknown value type files.v9'
// ]
```

Package checks validate every descriptor before release. Only fragments with a valid descriptor can be placed on a page.

## Fragment boundary

Wrap each fragment in `<sf-fragment>`. This **boundary** isolates a fragment failure so the rest of the page can keep working:

```html
<sf-fragment data-sf-fragment="shop.order-list" load-timeout="10000">
  <shop-order-list data-sf-endpoint="orders"></shop-order-list>
</sf-fragment>
```

The boundary replaces the fragment in place with an error state (`<sf-empty-state kind="error">` with a Retry button) if either condition occurs:

- A smart component inside the boundary fails during rendering. The component emits `sf-component-error` with `detail: {phase, message, element}`, sets `data-sf-error`, and logs the error to the console.
- The first custom element inside the boundary, which represents the fragment, is still undefined after `load-timeout` milliseconds (10,000 by default).

Removing the failed fragment disconnects its routes and listeners. Other fragments and their routes continue to work. The boundary sets `data-sf-fragment-state="error"` and emits `sf-fragment-error` with `detail: {fragment, phase, message}`. Here `fragment` is the `data-sf-fragment` value and `phase` is `render` or `load`. Retry restores the original fragment markup, restarts the fragment, and emits `sf-fragment-retry` with `detail: {fragment}`. The error heading uses the page language.

## State, access, and URLs

- **Five states.** Like other smart components, a fragment supports loading, populated, empty, no access, and error states. During loading it shows a [skeleton](/en/guide/smart-components/first-paint/#skeleton) in its region.
- **Failure isolation.** If a fragment fails to load or render, its [boundary](#fragment-boundary) displays an error and a retry action in place.
- **Access before placement.** If the user lacks the permission named in `operation`, omit the fragment or show its no-access state. Hide controls for actions the host would reject.
- **State in the URL.** Store shareable or restorable state, such as the current folder, filter, or selected record, under the keys in `url_state`. Each key belongs to a single fragment on the page.
- **Leaving a region.** When [region navigation](/en/guide/layouts/building/region-navigation/) replaces a region, its outgoing fragments disconnect and release their routes, listeners, and timers.

## Budgets and versions

Package checks measure each fragment against the budget in its descriptor. Exceeding the budget fails the check. A region loads the resources its fragments require and reuses resources already present on the page.

The descriptor follows the port's versioning rules. A minor version can add optional outputs, inputs, or URL keys. Removing or renaming one, or changing a value type, requires a new major version.

## See also

- [Composite components in a layout](/en/guide/layouts/building/composite-smart-component/) describes how a composite component acts as a layout type.
- [Route value types](/en/guide/layouts/reference/value-types/) lists supported types and rejection rules.
- [Page region navigation](/en/guide/layouts/building/region-navigation/) explains how to replace the content region without a full page load.
- [Server data](/en/guide/smart-components/data/) covers the fragment's host port.
- [Interface fragment standard](/en/guide/standards/map/#interface-fragment-simai-interface-fragment) lists the requirements for `simai.interface-fragment`.
