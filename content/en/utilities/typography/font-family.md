---
title: "Font family"
description: "Switches text to a sans-serif, serif, or monospace font stack."
---

# Font family

`sans`, `serif`, and `mono` select font families through theme tokens. Use `mono` for code, identifiers, and numbers compared digit by digit. Use `serif` for a book-like appearance.

## Example

The label above each example shows its class.

:::example {id="utilities/typography/font-family" label="sans, serif, mono"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `sans` | `font-family: var(--sf-sans)` | — |
| `serif` | `font-family: var(--sf-serif)` | — |
| `mono` | `font-family: var(--sf-mono)` | — |

[Conditions](/en/guide/utilities/conditions/). Screen width and state prefixes are unavailable.

The classes and variables come from the release CSS and update with each release.

## Variables

These classes read theme tokens. Changing a token affects every class, component, and theme style that uses it. Set it in the project theme. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-sans` | `ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif, BlinkMacSystemFont, "Segoe UI",
    Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"` |
| `--sf-serif` | `ui-serif, Georgia, Cambria, "Times New Roman", Times, serif` |
| `--sf-mono` | `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono",
    "Courier New", monospace` |

## Usage

Each class reads its own token: `--sf-sans`, `--sf-serif`, or `--sf-mono`. Each token lists fonts in order. The browser uses the first available font.

```html
<p>Build command: <code class="mono">npm run build</code></p>
<blockquote class="serif italic">Quotation in a book typeface.</blockquote>
```

To use a brand font everywhere the token is used, override it in the project theme:

```css
:root {
  --sf-serif: "PT Serif", ui-serif, Georgia, serif;
}
```

## Limitations

- The theme sets the page font with `--sf-text--family`. The `sans` class uses the system stack, which may differ from the body font.
- This family has no screen width or state prefixes.

## See also

- [Typography](/en/guide/size-and-type/typography/)
- [All tokens](/en/guide/colour/all-tokens/)
