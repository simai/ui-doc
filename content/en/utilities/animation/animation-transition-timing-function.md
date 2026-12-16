---
title: "Transition timing function"
description: "Control the rate of a transition: constant speed, acceleration, deceleration, or both."
---

# Transition timing function

`ease-*` classes set `transition-timing-function`, which controls how a property changes over time. Use them for a gentle start, a gentle stop, or constant speed.

## Example

Hover over a track or focus it with Tab. Each dot moves for 0.5 s (`duration-slow`). The label identifies its easing class.

:::example {id="utilities/animation/animation-transition-timing-function" label="Four transition curves"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `ease-enter` | `transition-timing-function: var(--sf-ease-enter)` | — |
| `ease-exit` | `transition-timing-function: var(--sf-ease-exit)` | — |
| `ease-move` | `transition-timing-function: var(--sf-ease-move)` | — |
| `ease-linear` | `transition-timing-function: linear` | — |

For legacy class names and their replacements, see [Previous class names](/en/guide/connection/updating/#previous-class-names).

[Conditions](/en/guide/utilities/conditions/): viewport width — none; states — none.

The classes and variables come from the release CSS and are updated with each release.

## Variables

These classes use theme tokens. Changing a token affects every class, component, and theme rule that uses it. Set the token in the project theme. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-ease-enter` | `cubic-bezier(.19, 1, .22, 1)` |
| `--sf-ease-exit` | `cubic-bezier(.65, 0, .4, 1)` |
| `--sf-ease-move` | `cubic-bezier(.65, 0, .35, 1)` |

## Usage

### Choose an easing curve

| Class | When to use it |
| :--- | :--- |
| `ease-linear` | Constant speed for progress indicators or rotation |
| `ease-in` | Element leaving: accelerate without slowing down |
| `ease-out` | Element entering: start quickly and ease to a stop |
| `ease-in-out` | Movement within the page: ease in and out |

```html
<div class="duration-normal ease-out hover:shadow-overlay">Card</div>
```

### Theme curves

`transition-*` classes and `animation` use theme curves, `--sf-ease-move` and `--sf-animation`. The theme also provides `--sf-ease-enter` for entrances and `--sf-ease-exit` for exits. Use these tokens in project CSS for custom rules. They have no corresponding utility classes here.

```css
.my-drawer {
  transition: transform var(--sf-duration-normal) var(--sf-ease-enter);
}
```

## Limitations

- `ease-*` and `transition-*` set the same property with equal specificity. Stylesheet order determines the result, so keep them on separate elements.
- The timing function applies only to transitions. It does not change the CSS animation on `animation`.
- This family has no viewport or state prefixes.

## See also

- [Transition duration](/en/utilities/animation/animation-transition-duration/)
- [Transition delay](/en/utilities/animation/animation-transition-delay/)
- [Transition property](/en/utilities/animation/animation-transition-property/)
