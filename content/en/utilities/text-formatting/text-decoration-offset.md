---
title: "Underline offset"
description: "Moves the underline away from the text to clear letter descenders."
---

# Underline offset

`decoration-offset-*` classes set the distance between the text and its underline. Use them to clear descenders or place the line noticeably farther below the text.

## Example

Compare underline offsets. The label above each example shows its class.

:::example {id="utilities/text-formatting/text-decoration-offset" label="Offset scale"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `decoration-offset-auto` | `text-underline-offset: auto` | — |
| `decoration-offset-0` | `text-underline-offset: var(--sf-a0)` | — |
| `decoration-offset-1` | `text-underline-offset: var(--sf-a1)` | — |
| `decoration-offset-2` | `text-underline-offset: var(--sf-a2)` | — |
| `decoration-offset-3` | `text-underline-offset: var(--sf-a3)` | — |
| `decoration-offset-4` | `text-underline-offset: var(--sf-a4)` | — |

[Conditions](/en/guide/utilities/conditions/). Screen width and state prefixes are unavailable.

The classes and variables come from the release CSS and update with each release.

## Variables

These classes read theme tokens. Changing a token affects every class, component, and theme style that uses it. Set it in the project theme. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-a0` | `0rem` |
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |

## Usage

Offset applies only to underlines. Add the class to an element with `underline` or to a link. `decoration-offset-auto` restores the browser's automatic offset.

```html
<a class="underline decoration-offset-2" href="/en/">Documentation</a>
```

Combine offset with a `decoration-*` thickness to make an underline stand out, for example under the active menu item.

## Limitations

- Offset leaves `overline` and `line-through` in place.
- The scale uses `rem` units and does not grow with the element's font size. The same offset looks smaller on very large text.

## See also

- [Text decoration lines](/en/utilities/text-formatting/text-decoration/)
- [Text decoration thickness](/en/utilities/text-formatting/text-formatting-thickness/)
