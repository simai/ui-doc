---
title: "Outline width"
description: "Set an outline width from 0 to 4 pixels."
---

# Outline width

The `outline-{n}` classes set `outline-width`. Pair one with `outline` or an outline style class. The standard widths are `outline-0`, `outline-1`, and `outline-2`. Use `3` and `4` for wider outlines. The Framework draws keyboard focus automatically (see [Focus](/en/guide/size-and-type/focus/)). Use `focus-visible:` classes only for elements with a custom outline.

## Example

### Scale

Each sample lists its width class underneath. The `outline-primary outline-offset-2` classes set the color and offset.

:::example {id="utilities/outline/outline-width" label="outline-0 … outline-4"}
:::

### Focus

The outline gets thicker on focus. Click the first button, then press Tab to focus the second. The `focus:` prefix responds to both methods, while `focus-visible:` responds to keyboard focus here.

:::example {id="utilities/outline/outline-width-states" label="focus: and focus-visible:"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `outline-1` | `outline-width: var(--sf-line--border); :where(.outline-1) { outline-style: solid }` | — |
| `outline-2` | `outline-width: var(--sf-line--indicator); :where(.outline-2) { outline-style: solid }` | — |
| `outline-3` | `outline-width: var(--sf-a3); :where(.outline-3) { outline-style: solid }` | — |
| `outline-4` | `outline-width: var(--sf-a4); :where(.outline-4) { outline-style: solid }` | — |
| `outline-0` | `outline-width: var(--sf-0); :where(.outline-0) { outline-style: solid }` | — |

Conditions ([how conditions work](/en/guide/utilities/conditions/)): viewport width: none; states: `focus-visible:`, `focus:`. Example: `focus-visible:outline-1`.

The class and variable lists come from the release CSS and are updated with each release.

## Variables

These classes read the following theme tokens. Changing a token affects every class, component, and theme that uses it. Set it in the project theme for consistent results. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-0` | `0` |

## Usage

| Class | Width at `1rem = 16px` |
| :--- | :--- |
| `outline-0` | 0 |
| `outline-1` | 1px |
| `outline-2` | 2px |
| `outline-3` | 3px |
| `outline-4` | 4px |

A width class needs an outline style, since the default is `none`. Add the core `outline` class or an [outline style](/en/utilities/outline/outline-style/) class.

### Core outline and outline-none classes

| Class | CSS |
| :--- | :--- |
| `outline` | `outline: var(--sf-px) var(--sf-outline-variant) solid` |
| `outline-none` | `outline-width: var(--sf-0)` |

`outline` sets the width, color, and style together, creating a solid one-pixel outline in the surface edge color. Width and color classes can then override their respective properties. `outline-none` clears the outline width. These classes have no viewport or state prefixes.

The core draws keyboard focus with a `:focus-visible` rule that reads the focus variables. See [Focus](/en/guide/size-and-type/focus/). On a focusable element, `outline-none` also removes this ring. The `outline` class replaces it with its own thin outline. To keep focus visible, add state classes such as `focus-visible:outline-2 focus-visible:outline-primary`.

```html
<button class="outline outline-1 outline-primary outline-offset-2 focus-visible:outline-4">Send</button>
```

## Limitations

- `outline-0` sets the outline width to zero, removing the visible focus indicator on a focused element.
- This family supports `focus:` and `focus-visible:`. It has no viewport prefixes.

## See also

- [Outline style](/en/utilities/outline/outline-style/)
- [Outline color](/en/utilities/outline/outline-color/)
- [Outline offset](/en/utilities/outline/outline-offset/)
- [Focus](/en/guide/size-and-type/focus/)
