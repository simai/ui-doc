---
title: "Appearance"
description: "Choose a setting, a template, or a new component. Use public CSS variables to style component states at the theme, assembly, or part level."
---

# Appearance

How you customize a smart component depends on what you want to change. This page explains how to choose an approach, which CSS variables a page can set, how states appear on the host element, and how variables reach parts inside an assembly.

## Settings, templates, and new components

| What changes | What to use |
|:---|:---|
| Color, size, density, corner radius, or icon | A **setting** on the existing template |
| The arrangement of the same parts or the components that render them, with the same interface | A **template** |
| The interface or the host port | A **new component** named for its purpose |

Name templates for their layout, such as `rows`, `cards`, or `rail`. Keep product names out of template names. The example uses `sf-record-list` as an illustrative tag. The distribution does not include it.

```html
<sf-record-list collection="orders" template="cards" size="1/2"></sf-record-list>
```

## What the page can style

The component declares which aspects of its appearance a page can customize:

- `css-variables` is **required**. Declare 5–10 public variables, each with its type and the state it styles.
- `parts` is optional. It lists the CSS classes the page can target. Components render in the light DOM, so pages target these parts with class selectors rather than `::part`.

The built-in `sf-switch` component declares:

```json
"css-variables": {
  "--sf-switch-color": {"type": "color", "state": "default"},
  "--sf-switch-background-color": {"type": "color", "state": "default"},
  "--sf-switch-border-color": {"type": "color", "state": "default"},
  "--sf-switch-border-width": {"type": "length", "state": "default"},
  "--sf-switch-radius": {"type": "length", "state": "default"},
  "--sf-switch-gap": {"type": "length", "state": "default"},
  "--sf-switch-checked-background-color": {"type": "color", "state": "checked"},
  "--sf-switch-checked-thumb-color": {"type": "color", "state": "checked"}
},
"host-states": {"data-inherited": "boolean"}
```

Other classes are internal to the component. A template change can break page styles that target them.

## A variable for each state

- Give each visible state the page can recolor its own public variable, such as `--sf-switch-checked-background-color`.
- In the state’s style rule, read the public variable and use the role token as its fallback:

  ```css
  .sf-switch:has(input:checked):not(:has(input:disabled)) .sf-switch-toggler {
    --sf-switch-toggler--background-color: var(--sf-switch-checked-background-color, var(--sf-primary));
  }
  ```

- Reflect any state that determines appearance on the host element and declare it in `host-states`. See [Markup and templates](/en/guide/smart-components/markup/).
- When code reads a `--sf-<tag>-<name>` variable with a fallback, declare the variable in `css-variables`. Validation rejects undeclared variables used this way.

## Variable precedence

You can set a variable at four levels: theme, outer assembly, nested assembly, and individual part. The nearest value takes precedence. A value set on one part does not affect a sibling with the same tag.

```css
/* entire theme */
:root { --sf-switch-checked-background-color: var(--sf-success); }
/* one assembly */
#checkout { --sf-switch-checked-background-color: var(--sf-primary); }
/* one part of the assembly by role */
#checkout [data-sf-role=gift] { --sf-switch-checked-background-color: var(--sf-warning); }
```

## Exposing variables through an assembly

An assembly declares which variables from its parts are available to the page. Set them on the assembly’s host element or target a part by its role, for example `[data-sf-role=gift]`. A layer rendered through a portal carries the computed values of the host’s declared variables with it.

## See also

- [Markup and templates](/en/guide/smart-components/markup/) describes how markup exposes state.
- [Names and shared vocabulary](/en/guide/smart-components/names/) explains why a tag name omits appearance.
- [Windows and panels](/en/guide/smart-components/layers/) covers layers rendered through portals.
