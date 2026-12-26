---
title: "Component model"
description: "Learn the standard terminology, four-part interface, event verbs, types, default and current values, controlled values, action outcomes and cancellation, side effects, and interface versioning."
---

# Component model

The page, parent assembly, and Studio all interact with a component through its interface. A part and an assembly expose the same kind of interface.

## Terms

| Term | Studio label | Meaning |
|:---|:---|:---|
| Component | Component | One `sf-…` tag with an interface, markup, behavior, appearance, examples, and localized strings |
| Part | Part | A component with no parts of its own |
| Assembly | Assembly | A component built from parts, with a separate bus for each instance |
| Assembly part | Part | A component assigned to a role in an assembly |
| Role | — | A named position in an assembly that defines what its part must be able to do |
| Interface | Interface | The component’s settings, values, events, and actions |
| Setting | Setting | An input supplied through an attribute or property |
| Value | Value | State the component holds and exposes, such as `checked` or `selected` |
| Event | Event | Something the component reports, such as `open` or `saved` |
| Action | Action | An operation the component performs on request, such as `refresh` or `open {id}` |
| Bus | Bus | The data and rules belonging to one assembly instance |
| Data key | Data | A named value on the bus with a type and one owner |
| Binding | Binding | A connection between a part’s setting or value and a data key |
| Connector | Connector | A binding offered by the part itself |
| Rule | Rule | Steps to run when an event occurs and a condition holds |
| Turn | Turn | One event and all the rules it triggers |
| Template | Template | A markup file. A component can have several templates. |
| Layout | Layout | An assembly template that positions its parts |
| Manifest | Description | The machine-readable component contract in `component.json` |
| Example | Example | A named set of settings and an expected result |
| Derived key | — | A key computed from other keys, with no writer |
| Instance scope | — | Everything started by one instance, with a lifetime bounded by that instance |
| Contract fingerprint | — | A hash of the component interface, compared at load time |
| Package | — | Components released together under a shared prefix |

## The four parts of the interface

| Part | Direction | Purpose | On the element |
|:---|:---|:---|:---|
| `settings` | In | Values supplied from outside | Attributes and properties |
| `values` | Out | State the component holds and exposes | Read-only properties and the `change` event |
| `events` | Out | Occurrences the component reports | DOM events declared as verbs in the manifest |
| `actions` | In | Operations performed on request | Generated methods that assembly rules can call |

For example, the `sf-switch` interface includes:

| Part | What the switch provides |
|:---|:---|
| Settings | `size`, `label`, `description`, `help`, `disabled`, `name`, `value` |
| Values | `checked` and `effective-checked`, the state the user sees after inheritance is resolved |
| Events | `change` |
| Actions | No component-specific actions. External code can write `checked` as a setting. |
| Family, name, keyboard, and CSS variable | `family: switch`. The accessible name comes from `label` or `aria-label`. `Space` toggles `checked`. The CSS variable is `--sf-switch-checked-background-color`. |

- Pass `list` and `object` settings as properties only. Other settings have an attribute and a corresponding camelCase property.
- A user-editable value such as `checked` or `value` can also be written from outside as a setting of the same name. Declare it once in `values`.
- **Declare events as verbs**, such as `open`, `saved`, or `change`. The build derives the DOM name `<tag>-<verb>`. See [Event names](/en/guide/smart-components/page/#event-names).
- An assembly (`"kind": "assembly"`) adds `keys`, `roles`, `layouts`, and `rules`. See [Assemblies](/en/guide/smart-components/assemblies/).

## Base interface

Every element shares a base interface. The standard declares it once, so component manifests can omit it:

| Part | Names |
|:---|:---|
| Settings | `template` selects the rendering template. Other settings are `root-class` and `root-style`. |
| Actions | `focus`, `blur`, `connect-port {port}` (alias `setHostPort`) |
| Values | `shown` indicates that the element is visible in an open container. `started` indicates that the assembly has started it. |
| Events | `sf-props-change`, `sf-updated`, `sf-after-render`, `sf-component-error` |

The base interface owns render lifecycle events. A component does not duplicate them with names such as `modal:ready` or `modal:update`. Component names must be distinct from base interface names to avoid collisions with generated actions.

## Types

| Type | What it stores |
|:---|:---|
| `string` | A string |
| `enum` | One of the declared `values` |
| `boolean` | True or false |
| `number` | A number. May declare `"integer": true`, `min`, `max`, and `step`. |
| `list` | A list. May describe record fields with `"of": {"<field>": "<type>"}`. |
| `object` | An object |
| `state` | One of the [seven data states](/en/guide/smart-components/data/) |
| `id` | A string or integer. Compared as a string and returned in its original type. |
| `icon` | An icon name checked against the icon font |
| `date` | An ISO 8601 date string |

Two flags apply to any type:

- `"optional": true` treats **unset** as a distinct state, different from an empty string or `false`. A Boolean attribute has three forms: absent, present, or explicitly set to `"false"`.
- `"nullable": true` allows `null`, for example to represent an absent number or an unbounded limit.

An event payload field or an action parameter can also use `enum` with a list of `values`.

## Default, current, and effective values

A user-editable value has two states:

- The **default** comes from an attribute. Resetting the form restores it.
- The **current value** is a property.

The manifest declares `"default-from": "<attribute>"`. The attribute mirrors the current value only when `"reflect": true` is set.

When an optional value is unset, the displayed state may differ from the stored state. The component then declares an `effective-<name>` value for the displayed state. For example, `effective-checked` on a switch exposes the inherited position until its own value is set.

## Controlled values

A value can declare `"controlled": true`. When a user tries to change it, the component sends a `change` request with the desired value. It displays the new value only after the setting is written back. Table sorting works this way: the user clicks a column header, and the host changes the sort order.

## Actions and outcomes

- Pass `with` parameters in **one object**, in their declared order. They can also be passed positionally.
- An action returns an **outcome**: `applied` or `refused {reason}`. An action that waits for the host returns the host’s answer: `applied`, `conflict`, `refused`, or `unavailable`. The generated method returns the outcome. The interface does not support method chaining.
- An action can declare `"emits": "<event>"`. It then represents a programmatic equivalent of a user request and dispatches the event exactly once.
- The page reads values through properties. Reader methods such as `getModalRoot`, `getSlotHtml`, and `getInputElement` are outside the interface.
- For a value writable as a setting, omit the `set-<name>` action. The component build generates it if a rule needs it.
- **The `cancelled` outcome.** A pending action can return `cancelled` if the user stops it, a newer run supersedes it, or its instance is removed from the page. Cancellation skips the fallback branch because the user or page ended the operation.
- An action can declare how overlapping calls are handled with `concurrency`, `timeout`, and `retry`. Rules use the same fields. See [Concurrent runs](/en/guide/smart-components/rules/#concurrent-runs).

```json
"actions": {"refresh": {"concurrency": "latest", "timeout": 10000, "retry": {"times": 2, "delay": 500}}}
```

```js
const outcome = await document.querySelector('#orders').refresh();
if (outcome.answer !== 'applied') {
  console.warn(outcome.reason);
}
```

## Side effects

In `side-effects`, declare every effect the component has outside its own element, for example `"side-effects": ["locks-page", "portal"]`.

| Effect | Meaning |
|:---|:---|
| `locks-page` | Prevents the page from scrolling |
| `portal` | Moves rendered content to the end of `body` |
| `network` | Makes its own network requests |

Validation rejects undeclared effects. A component without `network` receives content through a source part or the host port.

## Interface version

The required `version` field uses semantic versioning for the component interface, independently of the SIMAI Framework release. The tag name stays the same across versions.

| Interface change | Version impact |
|:---|:---|
| Remove, change, or rename a setting, value, event, payload field, action, or parameter | Major version |
| Add a member | Minor version |
| Change localized strings, examples, or default values | Excluded from the interface fingerprint |

The build computes the interface fingerprint and compares it with the previous release. See [Contract fingerprint](/en/guide/smart-components/folder/#contract-fingerprint).

## See also

- [On the page](/en/guide/smart-components/page/) shows the interface in HTML and JavaScript.
- [Component directory and manifest](/en/guide/smart-components/folder/) shows where to declare the interface.
- [Comparison with the previous model](/en/guide/smart-components/comparison/) maps previous component properties and methods to the current interface.
