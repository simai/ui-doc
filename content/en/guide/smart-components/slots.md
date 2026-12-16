---
title: "Slots"
description: "Supply page content to a smart component through a plain slot, override a setting with slot content, or declare interface requirements and per-record slots."
---

# Slots

A slot is a place in a component where the page can insert text, buttons, a whole block, or a part with a particular interface. Both parts and assemblies can declare slots. The page retains ownership of the content it supplies.

## Declaration

```json
"slots": {"content": {"default": true}, "footer": {}, "label": {"replaces": "label"}}
```

```html
<sf-modal id="edit" heading="Edit record">
  <form slot="content">…</form>
  <div slot="footer">
    <button type="button" data-sf-action="edit.close">Cancel</button>
  </div>
</sf-modal>
```

| Field | Meaning |
|:---|:---|
| `default` | Receives content without a `slot` attribute. |
| `replaces` | Gives slot content precedence over the text of the named setting. |
| `accepts` | Specifies the interface a part must implement to fill the slot. |
| `each` | Repeats the slot for each record. |
| `bind` | Declares bindings for the inserted part, just as for a role. |

## Plain slots

- The component **moves the existing nodes** into place. It neither copies them nor rebuilds them from an HTML string. This preserves node identity, state, and event handlers attached by the page.
- Events from slot content belong to the page. They do not trigger the component’s rules.
- To request something from an assembly, plain slot content invokes a public action with `data-sf-action="<host ID>.<action>"`. The assembly’s rules are internal.

## Slots that accept a part

> **Runtime support.** The standard defines these slots. The assembly runtime does not yet bind parts in slots with `accepts` or `each`, or issue the `needs-template` and `unknown-slot` refusals.

```json
"slots": {
  "detail": {"accepts": "record-view@1", "bind": {"settings.record-id": "chosen"}}
}
```

- **Required interface.** Set `accepts` to `<name>@<major version>`. This can identify a shared trait or an interface directory with the same structure.
- **Matching content.** The content’s manifest must list the interface and matching major version in `"implements"`. It must also declare every setting, event, and event payload field the interface requires, with matching types.
- **Event names.** The interface determines the name, `sf-<interface>-<verb>`, regardless of the inserted element’s tag.
- **When validation runs.** The assembly waits for the inserted custom element to be defined before checking it. The default timeout is 1.5 seconds.
- **Bindings.** A slot with `accepts` uses `bind` just like a role. The inserted part takes the role `<slot>`, and rules listen for `<slot>.<event>`.
- **Using the interface on a role.** An assembly role can declare the same requirement with `"accepts": "<name>@<major version>"`. A partner package component can join a SIMAI assembly through a slot or role that accepts its interface. See [Partner and project packages](/en/guide/smart-components/packages/).

## Refused content

The standard defines the following refusal reasons for `accepts` and `each` slots. The runtime does not currently issue them.

Under the standard, content that fails the interface check or targets an undeclared slot is refused:

- The assembly skips placement and binding.
- The content stays hidden in the host with the attribute `data-sf-refused="<reason>"`.
- The log records the slot, tag, and reason.

| Reason | Meaning |
|:---|:---|
| `no-interface` | The manifest has no `implements` declaration. |
| `other-interface` | The part implements a different interface. |
| `major-mismatch` | The interface major version differs. |
| `missing-setting` | A required interface setting is missing. |
| `missing-event` | A required interface event is missing. |
| `carries-mismatch` | An event payload field has the wrong type. |
| `not-defined` | The element was not defined before the timeout. |
| `needs-template` | A per-record slot received something other than a `<template>`. |
| `unknown-slot` | The component does not declare a slot with that name. |

## Per-record slots

> **Runtime support.** The standard defines per-record slots. The assembly runtime does not yet bind parts in slots with `accepts` or `each`, or issue the `needs-template` and `unknown-slot` refusals.

A DOM node can occupy only one row at a time. A per-record slot therefore creates an instance of a template for each record.

```json
"slots": {
  "row-tools": {"accepts": "row-tools@1", "each": "items",
                "bind": {"settings.record-id": "entry.id"}}
}
```

The following example uses `sf-record-list` and `sf-row-tools` as illustrative tags. Neither is included in the distribution.

```html
<sf-record-list id="orders">
  <template slot="row-tools">
    <sf-row-tools></sf-row-tools>
  </template>
</sf-record-list>
```

- A slot with `"each": "<list key>"` accepts a single `<template>`. The standard specifies `needs-template` for other content.
- The assembly creates a template instance for each record and applies the slot’s `bind` mapping to each instance, for example `"settings.record-id": "entry.id"`.
- Instances are keyed by record ID and survive rerenders.
- Only the declared interface is bound. Instances do not inherit event handlers attached by the page.
- The part in each instance takes the role `<slot>[<record ID>]`.
- A slot with `each` and no `accepts` simply repeats the supplied content.

## See also

- [Assemblies](/en/guide/smart-components/assemblies/) describes the roles and bindings that slot bindings follow.
- [Studio](/en/guide/smart-components/studio/) shows slots in the parts tree.
- [Checks](/en/guide/smart-components/quality/) covers slot validation.
