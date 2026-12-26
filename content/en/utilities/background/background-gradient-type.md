---
title: "Gradient type"
description: "Draw a two- or three-stop background gradient: linear by direction or angle, radial, or conic."
---

# Gradient type

`bg-gradient-to-*` and `gr-*` draw a background gradient from colors set with `from-*`, `via-*`, `to-*` or `gr1-*`, `gr2-*`, `gr3-*`. Use `bg-gradient-to-*` for a directional linear gradient. Use `gr-*` for an angled linear, radial, or conic gradient. `bg-none` removes the background image.

## Example

### Direction

A linear gradient from `from-primary` to `to-tertiary` in eight directions.

:::example {id="utilities/background/background-gradient-type" label="bg-gradient-to-*"}
:::

### Gradient type and stop count

These samples use `gr1-primary gr2-tertiary gr3-warning`. Classes ending in `-2` use the first two stops, and `-3` uses all three.

:::example {id="utilities/background/background-gradient-type-kinds" label="gr-line, gr-radial, and gr-conic"}
:::

### Angle

`gr-line-*` uses the angle in `--sf-gradient--angle`, defaulting to `90deg` from left to right.

:::example {id="utilities/background/background-gradient-type-angle" label="--sf-gradient--angle"}
:::

### Viewport width

Breakpoint classes apply at their width and above. Resize the viewport to see the gradient switch from linear to radial at `md` and to conic at `xl`.

:::example {id="utilities/background/background-gradient-type-responsive" label="Gradient type by viewport width"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `bg-none` | `background-image: none` | — |
| `bg-gradient-to-t` | `background-image: linear-gradient(to top in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-tr` | `background-image: linear-gradient(to top right in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-r` | `background-image: linear-gradient(to right in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-br` | `background-image: linear-gradient(to bottom right in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-b` | `background-image: linear-gradient(to bottom in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-bl` | `background-image: linear-gradient(to bottom left in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-l` | `background-image: linear-gradient(to left in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-tl` | `background-image: linear-gradient(to top left in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |

For legacy class names and their replacements, see [How to update a project](/en/guide/connection/updating/#previous-class-names).

Conditions ([how conditions work](/en/guide/utilities/conditions/)): viewport width: `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; states: none. Example: `sm:gr-line-2`.

The class and variable lists come from the release CSS and are updated with each release.

## Variables

These classes read the following theme tokens. Changing a token affects every class, component, and theme that uses it. Set it in the project theme for consistent results. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-gradient--color-1` | Set by the theme |
| `--sf-gradient--color-2` | Set by the theme |
| `--sf-gradient--color-3` | Set by the theme |
| `--sf-gradient--angle` | `90deg` |

## Usage

### Choosing a utility

| Classes | Gradient |
| :--- | :--- |
| `bg-gradient-to-t`, `-tr`, `-r`, `-br`, `-b`, `-bl`, `-l`, `-tl` | Linear toward a side or corner |
| `gr-line-2`, `gr-line-3` | Linear at the angle set by `--sf-gradient--angle` |
| `gr-radial-2`, `gr-radial-3` | From the center toward the edges |
| `gr-conic-2`, `gr-conic-3` | Around the center |
| `bg-none` | Remove the background image |

`bg-gradient-to-*` fills in missing stops and works with two or three colors. For `gr-*`, the number in the class name gives the stop count.

```html
<div class="bg-gradient-to-br from-primary via-tertiary to-warning h-f0"></div>
<div class="gr-radial-2 gr1-primary-container gr2-surface-page h-f0"></div>
```

### Custom angle

Set the angle for `gr-line-*` with a variable in the project CSS:

```css
.hero {
  --sf-gradient--angle: 135deg;
}
```

## Limitations

- A gradient requires a start color (`from-*` or `gr1-*`).
- Breakpoint prefixes are available for `gr-*` only. The `bg-gradient-to-*` and `bg-none` classes have none.
- Gradient classes set `background-image`, replacing any background image on the same element.

## See also

- [Gradient stops](/en/utilities/background/background-gradient-stops/)
- [Background gradient](/en/utilities/background/background-gradient-background/)
- [Background clip](/en/utilities/background/background-clip/)
