---
title: "Assemblies"
description: "Build a screen, card, or panel from smart components. Connect parts through roles and data keys, repeat them for records, and manage layouts, events, instance scope, and persistence."
---

# Assemblies

An assembly is a component made up of other components, such as a screen, card, or panel. Internally, it uses **parts**, **data**, and **rules**. Externally, it exposes the same four-part interface as any other component. This page covers data, roles, bindings, layouts, the assembly boundary, and instance scope. Rules have their own page.

To create an assembly, describe it in a manifest and register it with `SF.Assembly.define(manifest, {layouts, lang})`. You can then use its tag on the page like any other component. The distribution does not yet include assemblies. The tags `sf-record-list`, `sf-source`, `sf-search-field`, `sf-field-group`, and `sf-contact-row` are illustrative.

## Example of a searchable record list

```json
{
  "id": "smart.record-list",
  "tag": "sf-record-list",
  "version": "1.0.0",
  "kind": "assembly",
  "family": "list",
  "settings": {"collection": {"type": "string"}},
  "values": {
    "selected": {"type": "string", "value": "chosen"},
    "total": {"type": "number", "value": "total"}
  },
  "events": {"open": {"carries": {"id": "string"}}},
  "actions": {"refresh": {}},
  "keys": {
    "collection": {"type": "string", "writer": "parent"},
    "query": {"type": "string", "writer": "search"},
    "items": {"type": "list", "writer": "source"},
    "total": {"type": "number", "writer": "source", "nullable": true},
    "state": {"type": "state", "writer": "source"},
    "chosen": {"type": "string", "writer": "logic", "initial": ""}
  },
  "roles": {
    "search": {"part": "sf-search-field", "bind": {"values.query": "query"}},
    "source": {"part": "sf-source", "bind": {"settings.collection": "collection", "settings.query": "query",
                                             "values.items": "items", "values.total": "total", "values.state": "state"}},
    "list": {"part": "sf-view-table", "bind": {"settings.items": "items", "settings.state": "state"}}
  },
  "layouts": {"default": {"file": "layout.default.html"}},
  "rules": [
    {"id": "r-open", "on": "list.open",
     "steps": [{"set": "chosen", "to": {"from": "id"}}, {"emit": "open", "with": {"id": {"from": "id"}}}]},
    {"id": "r-refresh", "on": "outside.refresh", "steps": [{"do": "source.refresh"}]}
  ]
}
```

:::diagram {engine=mermaid title="In a record list assembly, bindings carry data between parts and a rule handles the open event"}
flowchart TB
    subgraph links["Bindings: one part writes a key and another reads it"]
        direction LR
        search["Search"] --> query(["query"]) --> source["Source"] --> items(["items"]) --> list["List"]
    end
    subgraph moment["Rule r-open: when a record opens"]
        direction LR
        rule{{"set chosen — emit open"}} --> chosen(["chosen"])
        rule --> out["External event: open"]
    end
    list -- "open event" --> rule
:::

When the user types, the search field writes `query`. The source receives the new query and writes `items`, and the list rerenders. Bindings handle this entire sequence. Rules handle individual events: when a record opens, remember its ID and notify the parent. When the parent requests a refresh, ask the source to refresh.

The ui-admin playground uses this approach for a complete screen with a menu, page header, record list, and record panel with lazy-loaded sections. The list supports search, filters, sorting, pagination, and saved views. Its three assemblies pass validation and all 35 browser scenarios without any screen-specific JavaScript.

## Each data key has one owner

An assembly declares its keys. Each key has a type and exactly **one owner** that writes it.

| Owner | Who writes the key |
|:---|:---|
| Role name | The part in that role, through a binding from one of its values. |
| `parent` | The parent. The key represents a setting on the assembly itself. |
| `logic` | The assembly’s rules. Studio calls this a variable. |
| `derived` | No writer. The assembly calculates the key from other keys. |

- A `logic`-owned key requires an `initial` value of its declared type. Its label comes from `keys.<key>` in the language file.
- The `state` type holds one of seven data states: `idle`, `loading`, `ready`, `empty`, `error`, `refused`, or `unavailable`.
- Writing an undeclared key, writing a key from outside its owner, or writing a value of the wrong type causes the runtime to reject and log the write.
- Each assembly instance has its own keys. Two assemblies can use the same names independently.

## Derived keys

A key can be calculated from other keys:

```json
"keys": {
  "kind":       {"type": "enum", "values": ["person", "company"], "writer": "choice"},
  "is-company": {"type": "boolean", "writer": "derived",
                 "from": {"left": {"key": "kind"}, "op": "eq", "right": {"value": "company"}}},
  "total":      {"type": "number", "writer": "derived",
                 "from": {"sum": [{"key": "subtotal"}, {"value": 300}]}},
  "request":    {"type": "object", "writer": "derived",
                 "from": {"object": {"query": {"key": "query"}, "page": {"key": "page"}}}}
}
```

- `from` is a read or condition built from the operations that rules support, such as `sum`, `object`, `choose`, `eq`, or `all`. See [Reads and their sources](/en/guide/smart-components/rules/#reads-and-their-sources). There are no arbitrary expressions, functions, or loops. For other calculations, use a computed value in a part’s `behaviour.js` or let the host do the work.
- Parts, rules, and parents cannot write a derived key directly.
- The runtime computes derived keys after applying a turn’s writes and before propagating the results through bindings. All parts therefore see a consistent state. An unchanged result does not propagate again.
- Derived keys have no side effects. Validation rejects cycles between them.
- If two rules respond to the same event by setting a flag to `true` or `false`, express the condition once as a derived key.

:::diagram {engine=mermaid title="Conditional form: the choice writes kind, and the derived is-company key enables the taxpayer ID field"}
flowchart LR
    choice["Choose individual or company"] --> kind(["kind"])
    kind --> derived{{"is-company — kind equals company"}}
    derived --> flag(["is-company"])
    flag -- "if" --> inn["Taxpayer ID field"]
:::

## Roles and connections

A **binding** keeps state in sync. It connects a key to a part’s setting for reading, or a part’s value to a key for writing. A part inserted later receives the current value immediately. Equal values are not sent twice.

| Entry in `bind` | Direction |
|:---|:---|
| `"settings.<setting>": "<key>"` | Key → part setting |
| `"values.<value>": "<key>"` | Part value → key. The part owns the key. |

- Each binding is checked against the part’s interface.
- A part can fill a role only if it supports that role’s bindings.
- Parts read and write keys and carry out requests from rules. They neither call each other directly nor listen to each other’s events.

A role accepts the following fields:

| Field | Purpose |
|:---|:---|
| `part` | Part tag, optionally pinned to a major version, such as `"sf-view-table@2"`. |
| `accepts` | Interface the part must implement, such as `"map-view@1"`. |
| `bind` | Bindings to keys. |
| `settings` | Constant settings passed to the part. |
| `start` | When to start the part. See [First paint and lazy loading](/en/guide/smart-components/first-paint/). |
| `if`, `hidden` | When to remove or hide the part, as described below. |
| `each` | Repeat the role for each record in a list. |

```json
"roles": {
  "inn":    {"part": "sf-input", "settings": {"name": "inn", "required": true}},
  "search": {"part": "sf-search-field", "bind": {"values.query": "query"}},
  "source": {"part": "sf-source", "bind": {"settings.query": {"key": "query", "debounce": 250}}},
  "map":    {"accepts": "acme-map-view@1", "part": "acme-map@1", "bind": {"settings.points": "points"}}
}
```

- **Constant settings.** A role can pass fixed values such as `"settings": {"name": "inn", "required": true}`. Each setting is validated against the part’s interface just like a binding. Put fixed user-facing text in the assembly’s language file under `roles.<role>.settings.<setting>`. The part receives it in its own language. For text that comes from data, such as a record name or host message, bind the setting to the key that holds it.
- **Fixed lists.** For choices, fixed tabs, and table columns, specify only values and keys, as in `"options": [{"value": "open"}, {"value": "won"}]` and `"columns": [{"key": "title"}]`. Store labels in the language file. See [Labels for fixed lists](/en/guide/smart-components/language/#labels-for-fixed-lists).
- **Debounced bindings.** A binding can delay delivery: `{"key": "query", "debounce": 250}`. The key changes immediately. The part receives the value after 250 ms without further changes. The only binding operator is `debounce`.
- **Part major version.** Pin a major version with `"part": "sf-view-table@2"`. At load time, the runtime rejects a different major version and reports `major-mismatch` with both versions. See [Contract fingerprint](/en/guide/smart-components/folder/#contract-fingerprint).
- **Reading several values together.** If a part needs several values at once, bind it to one object-valued key with one owner. This avoids coordinating several keys with different owners.
- **Interface-based roles.** Use `"accepts": "<interface>@<major>"` to check a part’s `implements` declaration, just as for slot content. A partner package part can join an assembly through an interface-based role or a slot. See [Partner and project packages](/en/guide/smart-components/packages/).

## Showing and hiding parts

```json
"roles": {
  "inn":  {"part": "sf-input", "if": "is-company", "settings": {"name": "inn", "required": true}},
  "note": {"part": "sf-input-textarea", "hidden": "!has-note"}
}
```

| Field | Effect | When to use it |
|:---|:---|:---|
| `if` | While false, removes the part from the DOM, submitted form values, and validation. The instance retains its state for when it returns. Rules for its role do not run while it is absent. | The part is irrelevant, such as a company taxpayer ID field for an individual. |
| `hidden` | While true, keeps the part in the DOM with the `hidden` attribute and disables every form field inside it. Those fields neither submit values nor block submission. | The user can bring the part back immediately. |

- `if` and `hidden` take a boolean key or its negation, `!<key>`.
- Setting `if="<key>"` on a layout element applies the condition to every role inside it.
- A field hidden only with CSS can still submit an empty value or block submission with an error the user cannot see. Use `if` or `hidden` to control its participation in the form.

## A role for each record

```json
"roles": {
  "contact": {"part": "sf-contact-row", "each": "contacts",
              "bind": {"settings.name": "entry.name", "settings.phone": "entry.phone"}}
}
```

- `each` names a list key whose records have an `id`. Write `<x-role name="contact">` once in the layout. The assembly repeats the role for each record in list order.
- Each part occupies the role `contact[<record-id>]`. Its `bind` entries can read `entry.<field>`.
- When the list changes, the assembly matches parts by record ID. A record that remains keeps its element, user input, and identifiers. Removing a record removes its part and ends that part’s scope.
- Rules listen for `contact.<event>` from any record. A read such as `{"entry": "<field>"}` accesses the record whose part emitted the event.
- Use `append` and `remove` steps to modify a rule-owned list. A part that owns a list can write it directly.
- A per-record slot repeats page-supplied content. A per-record role repeats parts owned by the assembly.

### Inside a container panel

When a role with `each` places its `<x-role>` inside a container panel, the assembly repeats the whole panel in record order. This works with a `role="tabpanel"` element, a `<details>` element, or an `sf-accordion` section. Each panel gets `data-entry="<record-id>"`. The container uses the same list for its items and displays the selected record’s panel.

```html
<x-role name="tabs">
  <div role="tabpanel"><x-role name="section"></x-role></div>
</x-role>
```

```json
"tabs":    {"part": "sf-tabs", "bind": {"settings.items": "sections", "values.selected": "current"}},
"section": {"part": "sf-field-group", "each": "sections", "start": "opened", "bind": {"settings.group": "entry.id"}}
```

- Write the panel once in the layout. Check 4 verifies that its container takes the role’s list through `"settings.items": "<key from each>"`.
- A container marks a closed panel `hidden`. A part with `start: "opened"` inside it starts when the user opens its tab.
- The record panel in the test environment uses this pattern for host-supplied sections, with one tab and one part per section.

## Layouts

A layout is an assembly’s HTML template. It places roles using `<x-role>` and can display key values. Changing layouts moves the parts and preserves their state. For a role with `each`, the assembly repeats `<x-role>` for each record.

```html
<section class="flex flex-column gap-1">
  <header class="flex items-cross-center gap-1">
    <x-role name="search"></x-role>
    <span class="text-on-surface-variant">{{total}}</span>
  </header>
  <x-role name="list"></x-role>
  <x-role name="source"></x-role>
</section>
```

## Assembly interface

An assembly exposes the same four interface members as a part.

| Member | Declaration | Inside the assembly |
|:---|:---|:---|
| `settings` | Declare a key owned by `parent`. | Rules can react to changes through `outside.<setting>`. |
| `values` | Set `"value": "<key>"` on the value. | The value exposes that key, which retains its single owner. |
| `events` | Use an `emit` step in a rule. | — |
| `actions` | Declare the action. | Rules respond to `outside.<action>`. |

The parent can bind settings and values, listen to events, and request actions just as it would with an ordinary part. It does not need access to the assembly’s internals.

The page passes the host port to the top-level assembly once. The runtime delivers it to nested parts. See [Ports inside assemblies](/en/guide/smart-components/data/#ports-inside-assemblies).

## Assembly boundary

- Part interface events stop at the assembly boundary. An `emit` step explicitly sends an assembly event out.
- Ordinary DOM events such as `change`, `input`, and `click` from a form field inside the assembly can cross the boundary. An interface event declared with `"carries": "native"` can also cross.
- An action unhandled by any rule is logged. It does not propagate to the parent.
- The page sees only the assembly’s own events as its public event interface.

## Instance IDs

An instance’s ID is its **role path**.

| Location | ID |
|:---|:---|
| On the page | `page/<host id or data-sf-role>` |
| Inside an assembly | `<parent ID>/<role>` |
| Per-record part | `<parent ID>/<role>[<record ID>]` |

- Templates derive IDs for `for`, `aria-controls`, and `aria-labelledby` from the path. Replace each sequence of nonletter characters with `-`, then append `--<local name>`. A counter would change when instances are reordered, and server-rendered markup could not reproduce it.
- A top-level instance without `id` or `data-sf-role` produces a warning and receives `<tag>[<n>]` according to document order.
- Duplicate paths produce a log error. The second instance does not start.
- An instance finds its parent through the nearest assembly host in the DOM, even before that host is defined. Its turns wait for the parent to start.

## Screen reader announcements

Like any component, an assembly declares its role and accessible name in `accessibility`. List values to announce in `accessibility.announces`. The `heading-level` setting supplies the heading level. See [Accessibility](/en/guide/smart-components/accessibility/).

## Instance scope

Every instance, including a part, an assembly, or a per-record part, has one **scope**. The runtime supplies this abort signal to the instance’s behavior and assembly.

- Everything the instance starts belongs to its scope, including event listeners on the page and other nodes, timers, requests, streams, observers, and any layer it registers.
- Removing the instance from the page ends its scope unless it is reinserted in the same frame. A scope also ends when a record leaves a per-record role or its containing assembly is removed. All work tied to the scope is canceled immediately.
- A step waiting when the scope ends returns `cancelled`. A mutation already sent to the host is not rolled back. The runtime logs and discards any late response.
- A part detached by `if` or moved during a layout change keeps its scope.
- `behaviour.js` receives the scope and passes it to everything it starts:

```js
// scope is the abort signal the runtime supplies to the instance behavior
window.addEventListener('resize', onResize, { signal: scope });
const answer = await fetch(url, { signal: scope });
```

Check 36 mounts and removes an instance 100 times and counts what remains.

## One composition model

An assembly is the runtime composition model. Recipe and Document, the composition documents used by Docara and Larena, can compile to assemblies with roles, standard key types, bindings, and rules. They can also serve as storage and publication formats. They have no separate runtime scope, bindings, events, or rules.

## History and persistence

In production, the bus stores only current state. Its history is a development log. A key can declare the following flags:

| Flag | Purpose |
|:---|:---|
| `"undoable": true` | Undo and redo history |
| `"persist": "url"` | Deep links and Back button navigation |
| `"persist": "local"` | Remember the user’s preferred view |
| `"persist": "host"` | Store a preference in the application |

- **Only the top-level assembly persists keys.** Nested assembly keys stay in memory, and the log records this.
- **Undo support is deferred in this runtime.** A key can declare `undoable` and still works without undo history. The runtime logs a note when the assembly is defined.
- **Host persistence has no transport yet.** Storage targets other than `url` and `local` fall back to memory and produce a log warning.

## Connection points

A part can declare connection points, which are default bindings to vocabulary keys. They use the same format as `bind`:

```json
"connects": {"settings.items": "items", "settings.state": "state"}
```

- Inserting the part in an assembly connects these bindings automatically.
- A role can override a connection point.
- A connection point names a fixed key that the build can validate. Keys selected at runtime cannot serve as connection points.
- Studio shows the automatic binding in gray with an “Auto” label. The user can open and edit it.

## See also

- [Rules](/en/guide/smart-components/rules/) covers triggers, steps, and execution order.
- [Server data](/en/guide/smart-components/data/) describes the `source` role and data states.
- [Slots](/en/guide/smart-components/slots/) explains how the page supplies a part.
