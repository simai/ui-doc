---
title: "Outline offset"
description: "Move the outline 1 to 4 pixels away from an element’s border."
---

# Outline offset

The `outline-offset-{n}` classes set `outline-offset`, the gap between an element’s border and its outline. Use a gap to distinguish the outline from the fill or border, such as on a focused button.

## Example

Compare an `outline-2 outline-primary` outline with no offset and with offsets `1` through `4`.

:::example {id="utilities/outline/outline-offset" label="outline-offset-1 … outline-offset-4"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `outline-offset-1` | `outline-offset: var(--sf-a1)` | — |
| `outline-offset-2` | `outline-offset: var(--sf-a2)` | — |
| `outline-offset-3` | `outline-offset: var(--sf-a3)` | — |
| `outline-offset-4` | `outline-offset: var(--sf-a4)` | — |

Conditions ([how conditions work](/en/guide/utilities/conditions/)): viewport width: none; states: none.

The class and variable lists come from the release CSS and are updated with each release.

## Variables

These classes read the following theme tokens. Changing a token affects every class, component, and theme that uses it. Set it in the project theme for consistent results. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |

## Usage

| Class | Offset at `1rem = 16px` |
| :--- | :--- |
| `outline-offset-1` | 1px |
| `outline-offset-2` | 2px |
| `outline-offset-3` | 3px |
| `outline-offset-4` | 4px |

The default offset is 0, so the outline touches the border.

```html
<a class="outline outline-2 outline-offset-2 outline-primary radius-ui" href="…">Link</a>
```

## Limitations

- This family has no classes for zero or negative offsets.
- There are no viewport or state prefixes. Set the offset on the element and change the outline width or color in a state.

## See also

- [Outline width](/en/utilities/outline/outline-width/)
- [Outline color](/en/utilities/outline/outline-color/)
- [Selection ring](/en/utilities/outline/ring/)
