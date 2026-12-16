---
title: "Accessibility"
description: "Declare a smart component’s role, accessible name, and keyboard actions. Specify what an assembly announces to screen readers and what browser checks verify for each example."
---

# Accessibility

The manifest describes a component’s accessibility features in a form that automated checks can verify. It declares the role, the source of the accessible name, what each key does, and what a screen reader should announce. This page covers the `accessibility` section for parts and assemblies and the checks that run in the browser.

## The `accessibility` section

```json
"accessibility": {
  "role": "spinbutton",
  "name": {"from": ["label", "slot:label", "aria-label"]},
  "keys": {"Tab": "reach", "ArrowUp": "step:+1", "ArrowDown": "step:-1",
           "PageUp": "step:+page", "PageDown": "step:-page",
           "Home": "to:min", "End": "to:max", "Enter": "commit"}
}
```

## Match the accessible name to its source

- `name.from` lists name sources in priority order, such as a setting, a slot, and `aria-label`. Every example must supply a name source.
- **The name must match exactly.** The computed accessible name equals the first nonempty source in `from`, with no additional words.
- Put help text, descriptions, and hints in the accessible description via `aria-describedby`. For example, placing a switch’s description inside its `<label>` makes a screen reader announce the description as part of the name.

## Keys and their effects

`accessibility.keys` maps each key to one of the supported effects:

| Effect | What the key does |
|:---|:---|
| `reach` | Moves focus to the element so the user can reach it by keyboard. |
| `toggle:<state>` | Toggles a state, for example `toggle:checked`. |
| `step:<±n or ±page>` | Changes the value by a step or a page. |
| `to:<min, max, first, or last>` | Moves to the specified endpoint. |
| `focus:<next, prev, first, or last>` | Moves focus to the specified item. |
| `open`, `close` | Opens or closes the component. |
| `commit`, `revert` | Commits or reverts the input. |
| `select` | Selects an item. |
| `activate` | Activates a part that acts like a button, such as a row, card, tile, or step. |
| `remove` | Removes the last selected value from a multivalue field, for example when the user presses Backspace in an empty search field. |

If a key is active only with certain settings, declare the condition with `when`:

```json
"Escape": {"effect": "close", "when": {"orientation": "horizontal"}}
```

The top-level `keyboard` field can also declare shortcuts for specific elements, including the host, `row`, `cell`, `header`, and `panel`:

```json
"keyboard": {"row": {"ArrowDown": "focus:next", "Enter": "open"}}
```

The name `keyboard` allows both declarations to coexist in an assembly manifest, where `keys` already describes assembly data.

At least one example must exercise each declared key. Documenting a key that the component does not support is an error.

## Assembly announcements

- An assembly declares its role and accessible name just like any other component.
- `accessibility.announces` lists the values the assembly announces, for example `{"total": "polite"}`. The assembly renders one live region and updates its text when a listed value changes.

```json
"accessibility": {"role": "region", "name": {"from": ["runtime.title"]},
                  "announces": {"total": "polite"}}
```

- Use localized messages from the language file for data states such as `loading` and `ready`. For example, announce “Loading the list” or “Found 25 records.”
- An assembly that renders a heading takes its level from `heading-level`. Without that setting, it renders a group label. The following example uses `sf-record-list` as an illustrative tag. The distribution does not include it.

```html
<sf-record-list collection="orders" heading-level="2"></sf-record-list>
```

## Browser checks

For each example, the checks verify that:

- The accessibility tree exposes the expected role and name, and the name exactly matches its source.
- Pressing each key in `accessibility.keys` produces the declared effect.
- The focused element or one of its parts displays a visible focus ring.
- Each value change appears in the accessibility tree (`checked`, `expanded`, `valuenow`, or `selected`) or in the live region.
- axe-core reports no violations rated `serious` or higher. Page-level rules such as `heading-order`, `region`, and `landmark-*` run against the whole example page.

The checks also verify that the manifest declares side effects and specifies a version.

## See also

- [Language](/en/guide/smart-components/language/) explains where screen reader messages come from.
- [Windows and panels](/en/guide/smart-components/layers/) covers focus in layers.
- [Checks](/en/guide/smart-components/quality/) describes the full set of component checks.
