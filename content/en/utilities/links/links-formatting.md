---
title: "Links"
description: "How Core colors links in body text, how to inherit the surrounding text color, and how to style an underline."
---

# Links

Core uses the link color role for links in body text and changes their color on hover, on press, and after a visit. Use `link-*` classes to inherit the surrounding text color or style an underline.

## Example

### Default color

A link without a class and a link with a `link-…` class both use the link color role. Hover over each link and press it to see the states.

:::example {id="utilities/links/links-formatting" label="Links with and without a link-… class"}
:::

### Surrounding text color

The class appears below each example. Hover over the links. `link-inherit` uses the surrounding text color only at rest. `link-inherit-link` also uses it on hover.

:::example {id="utilities/links/links-inherit" label="link-inherit and link-inherit-link"}
:::

### Underline style

Use `underline` or `hover:underline` to show an underline. Use `link-dotted` or `link-dashed` to style the line.

:::example {id="utilities/links/links-underline" label="link-dotted and link-dashed"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `link-inherit` | `color: var(--sf-current); text-decoration-color: currentColor` | — |
| `link-inherit-link` | same at rest and on hover | — |
| `link-dotted` | `text-decoration-style: dotted` | — |
| `link-dashed` | `text-decoration-style: dashed` | — |
| `link-underline-none` | `text-decoration-line: none` at rest and on hover | — |

Each class applies to the link itself or to links inside the element that carries the class.

[Conditions](/en/guide/utilities/conditions/). Screen width and state prefixes are unavailable.

## Usage

### Default color

Core applies the link color role to three kinds of links:

- a link without a `class` attribute
- a link with a class name containing `link-`, such as `link-dotted`
- a link preceded by a sibling element with such a class

| State | Text and underline color |
| :--- | :--- |
| at rest | `--sf-link` |
| hover | `--sf-link-hover` |
| active | `--sf-link-active` |
| visited | `--sf-link-visited` |

See [Link](/en/guide/colour/colour-roles/#utility-color-roles) for the role values in light and dark themes. The underline sits `--sf-a3` below the text.

Core sets hover, active, and visited colors for all links except `sf-button` buttons. A link with other classes takes its resting color from its component.

A color utility on the link itself (`color-on-surface` or another `color-*` class) overrides these state colors because the utility layer follows the Core base layer. Give the link another hover cue, such as an underline. See [Cascade layers](/en/guide/colour/cascade-layers/).

The third rule keeps adjacent links the same color. In `<a class="link-dotted" href="/a">First</a> · <a class="font-bold" href="/b">Second</a>`, the second link takes the link color because the preceding link has a `link-` class, even though its own class sets no color.

A link inside an element with the `disabled` class uses the surrounding text color and the default cursor.

### Surrounding text color

A link in a colored block, such as an alert or a caption on a colored background, should match the surrounding text.

- `link-inherit` uses the surrounding text color at rest. On hover and press, the link uses the `--sf-link-hover` and `--sf-link-active` roles as an interactive cue.
- `link-inherit-link` uses the surrounding text color at rest, on hover, and on press. Keep an underline as a visual cue.

```html
<p class="color-error">Could not save. <a href="/help" class="link-inherit">Learn more</a></p>
<div class="color-on-surface-variant link-inherit-link">
  <a href="/terms" class="underline link-dotted">Terms</a>
</div>
```

### Underline

Links have no underline by default. Use the [text decoration classes](/en/utilities/text-formatting/text-decoration/) to add one. `underline` always shows the line. `hover:underline` shows it on hover. The line follows the link color in each state.

`link-dotted` and `link-dashed` style an existing line. Pair them with `underline` or `hover:underline` to see the effect.

```html
<a href="/docs" class="underline link-dotted">Documentation</a>
<a href="/faq" class="hover:underline link-dashed">Questions</a>
```

`link-underline-none` removes underlines from the link and from links inside the block, both at rest and on hover.

## Limitations

- Adding `underline` or `hover:underline` gives a link a class. To keep the link color, pair it with a `link-…` class such as `link-dotted`. The `link-*` classes have no solid underline option. To give classless links in an article a solid underline, style them in your project CSS.
- At rest, a visited link with `link-inherit` or `link-inherit-link` uses `--sf-link-visited`.
- The `link-*` classes belong to the Core base layer. Utilities, components, and project CSS can override them. For example, `link-underline-none` cannot remove `underline` on the same link.
- These classes have no screen width or state prefixes.
- Readers recognize underlined text as a link. A link without an underline needs a distinct color.

## See also

- [Text formatting](/en/utilities/text-formatting/text-decoration/)
- [Text decoration style](/en/utilities/text-formatting/text-decoration-style/)
- [Link](/en/guide/colour/colour-roles/#utility-color-roles)
- [Link](/en/components/navigation/link/)
