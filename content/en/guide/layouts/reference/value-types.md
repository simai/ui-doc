---
title: "Route value types"
description: "Reference for the shapes, limits, and validation rules of values routed through layout.scope."
---

# Route value types

A `layout.scope` route carries a typed value from one component's output to another component's input. Each supported type has a schema and a validator. Validation returns an immutable copy or throws `TypeError` without coercing the value. A route requires matching input and output types. A mismatch produces `route_type_mismatch`.

## Type name

Use an unversioned type name such as `record-ids`, `record-removed`, or `collection-changed`. The legacy versioned label (for example, `record-ids.v1`) identifies the same type and is accepted until December 1, 2026 in port manifests, fragment descriptors, routes, `static sfPorts`, and effects in port responses. The [change log](/en/guide/connection/change-lifecycle/#change-log) records the removal date under `value-types-without-version`. Routes compare unversioned names, so a `record-ids` output can feed a `record-ids.v1` input and vice versa. Composition Routing 1.1.0 defines these rules.

The built-in `sf-table` manifest and `<sf-page-host>` outputs use legacy labels. Routes to and from them accept either form. The keys in `SF.Composition.VALUE_TYPES` also use the legacy labels.

## Common rules

- The implementation, port manifest schema (`distr/core/contracts/composition-port-manifest.v1.schema.json`), and fragment descriptor schema 1.2.0 (`distr/core/contracts/interface-fragment.v1.schema.json`) share the same set of types. Both schemas accept both forms of the name. In the browser, `SF.Composition.VALUE_TYPES` exposes a `summary`, `schema`, and `check(value)` for each type.
- A JSON value can occupy up to 64 KiB. Validation rejects larger values in full.
- Object values accept only declared keys. Extra keys and missing required keys both fail validation.
- A record ID must be a nonempty string of up to 256 characters without control characters, or a JavaScript safe integer. A revision follows the same rules but limits strings to 128 characters.
- A collection name is a nonempty string of up to 128 characters without control characters.
- A short identifier (`reason` or a counter's `key`) starts with a lowercase Latin letter followed by up to 127 lowercase letters, digits, periods, underscores, colons, or hyphens. Examples include `created` and `requests.new`.

## Values within a composite component

Use these types to connect parts of a single workflow, such as passing selected rows from one table as context for another.

| Type | Value | Rejected inputs |
|:---|:---|:---|
| `record-ids` | Ordered array of up to 1,000 unique record IDs. An empty array means nothing is selected. | Non-array, more than 1,000 items, invalid ID, or duplicate ID |
| `record-id` | One record ID, or `null` for no record | Invalid ID |
| `text` | Plain text up to 2,000 characters. Treat it only as text, never as markup or a query language. | Non-string or more than 2,000 characters |
| `boolean` | Exactly `true` or `false` | Anything else, including `0`, `1`, and `"true"` |

## Page values

These types pass between [interface fragments](/en/guide/layouts/building/interface-fragments/) on one page. Each identifies **what changed and where**. A fragment receiving `record-changed` retrieves the record through its own host port, with its own permissions.

| Type | Value shape | Meaning |
|:---|:---|:---|
| `record-changed` | `{collection, id, revision, fields?}` | A collection record changed and now has the specified revision. Optional `fields` lists up to 256 unique keys for the changed fields. |
| `record-removed` | `{collection, id}` | A record was removed from the collection. |
| `collection-changed` | `{collection, reason}` | The list needs to reload after a change to the collection. The `reason` identifier can describe a change such as `created`, `imported`, `reordered`, or `settings`. |
| `files-moved` | `{ids, from, to}` | Files moved between folders. Supply 1–1,000 unique IDs. The `from` and `to` values identify folders, with `null` for the root. |
| `counter` | `{key, value}` | A named counter changed. The `key` is an identifier such as `notifications` or `requests.new`. The `value` is a nonnegative integer. |
| `navigation` | `{url, region}` | Navigate to a path on the same site (`url`) in the named `region`. |
| `preference-changed` | `{key}` | The user changed a view preference. Supply only its `SF.Preferences` key, such as `sf-table/<key>`, `sf-table/*`, or `sf-admin-menu/main`. |

Validation rules include:

- `record-changed` rejects a missing `revision`, an extra key such as `values`, an empty collection name, or duplicates in `fields`.
- `record-removed` requires a non-null `id`.
- `collection-changed` requires a valid `reason` identifier. For example, `Created!` is invalid.
- `files-moved` rejects empty or duplicate `ids` and any folder value other than an ID or `null`.
- `counter` rejects negative or fractional values and uppercase characters in `key`.
- `navigation` accepts a path of up to 2,048 characters beginning with a single slash. External URLs (`https://…`), network-path references (`//…`), and `javascript:` URLs are invalid. The region name begins with a lowercase Latin letter followed by up to 31 lowercase letters, digits, or hyphens.
- `preference-changed` rejects an empty key, a key containing spaces, or an extra `value` field. The key can contain up to 256 characters.

## Validate a value

`SF.Composition.checkPortValue(type, value)` applies the same validation as `sf-composition-scope` before delivery. It returns a frozen copy or throws `TypeError`. On the server, import the same function from `distr/core/js/composition/index.mjs`.

```js
const moved = SF.Composition.checkPortValue('files-moved', {
  ids: [41, 42],
  from: null,
  to: 'f-2'
});
Object.isFrozen(moved); // true

try {
  SF.Composition.checkPortValue('navigation', {url: '//other.example/', region: 'content'});
} catch (error) {
  error instanceof TypeError; // true: URL on another site
}
```

A component sends a value through `sf-port-output` with `detail: {port, value}` and receives one through `sfPortInput(port, value, meta)`. Declare the ports and their types in `static sfPorts = {outputs, inputs}`. The `sf-composition-scope` element validates the value against the output type. If validation fails, it withholds the value and puts the route in an error state.

## See also

- [Roles and connections](/en/guide/smart-components/assemblies/#roles-and-connections) covers `layout.scope` routes.
- [Interface fragments](/en/guide/layouts/building/interface-fragments/) describes fragment descriptors, inputs, and outputs.
- [Interface fragment standard](/en/guide/standards/map/#interface-fragment-simai-interface-fragment) lists the requirements for `simai.interface-fragment`.
- [Diagnostics](/en/guide/layouts/reference/diagnostics/) covers Document validation error codes.
