---
title: "Default text"
description: "See how Core styles unclassed text, spaces paragraphs and headings, and maps text roles to font sizes and line heights."
---

# Default text

Core styles text before you add any classes. The `body` element reads font family, size, and line height from variables. Paragraphs and lists have a bottom margin, and `h1` through `h6` each have a heading role. To change text throughout a project, override the variables used by these elements.

## When to use it

Use this page to understand the appearance of unclassed text or change a font, heading weight, or paragraph spacing across a site. To choose a role by purpose, see [Typography](/en/guide/size-and-type/typography/).

## Text variables

The `body` element reads six variables: font style, size, line height, weight, family, and letter spacing. Descendants inherit these values unless they set their own.

| Variable | Default | Controls |
| :--- | :--- | :--- |
| `--sf-text--size` | `var(--sf-text--size-1)` | Body font size |
| `--sf-text--height` | `var(--sf-text--height-1)` | Body line height |
| `--sf-text--family` | `"Inter Variable", "Inter Fallback", system-ui, …` | Body font family |
| `--sf-text--weight` | `400` | Body font weight |
| `--sf-text--style` | `inherit` | Font style, such as normal or italic |
| `--sf-text--tracking` | `inherit` | Letter spacing |
| `--sf-heading--family` | Same font stack as body text | Heading font family |
| `--sf-heading--weight` | `700` | Heading font weight |
| `--sf-display--family` | Same font stack as body text | Display font family |
| `--sf-display--weight` | `300` | Display font weight |

Heading and display font families have independent values. Set all three family variables when changing the project font.

Font size and line height are responsive. The values of `--sf-text--size-1` and `--sf-text--height-1` change with viewport width, so unclassed text grows on wide screens without conditional markup.

## Text spacing

Spacing variables separate paragraphs, lists, tables, quotations, and headings. See [Spacing](/en/guide/size-and-type/spacing/) for the step values.

| Elements | Top margin | Bottom margin |
| :--- | :--- | :--- |
| `p`, `table`, `ol`, `ul`, `q`, `blockquote` | — | `--sf-text--space-bottom` |
| `h1`, `.sf-h-1` | `0` | `--sf-heading--space-bottom` |
| `h2`–`h6`, `.sf-h-2` … `.sf-h-6` | `--sf-heading--space-top` | `--sf-heading--space-bottom` |
| `.sf-display-1` … `.sf-display-6` | `0` | `--sf-heading--space-bottom` |
| `.sf-body-large`, `.sf-body-medium`, `.sf-body-small` | `0` | `--sf-text--space-bottom` |

Both `--sf-text--space-bottom` and `--sf-heading--space-bottom` use `--sf-content--space-text`. The top margin for headings, `--sf-heading--space-top`, uses `--sf-content--space-section`, leaving more space before a section heading than between paragraphs.

## Text roles

A role sets font size and line height together. The `h1`–`h6` elements receive their roles automatically. Apply other roles with classes.

| Class or tag | Font size | Line height |
| :--- | :--- | :--- |
| `h1`, `.sf-h-1` | `--sf-heading-1--size` | `--sf-heading-1--height` |
| `h2`–`h6`, `.sf-h-2` … `.sf-h-6` | `--sf-heading-{n}--size` | `--sf-heading-{n}--height` |
| `.sf-display-1` … `.sf-display-6` | `--sf-display-{n}--size` | `--sf-display-{n}--height` |
| `.sf-body-large`, `.text-large` | `--sf-text-large--size` | `--sf-text-large--height` |
| `.sf-body-medium`, `.text`, `.text-medium` | `--sf-text-medium--size` | `--sf-text-medium--height` |
| `.sf-body-small`, `.text-small` | `--sf-text-small--size` | `--sf-text-small--height` |
| `.sf-label-large`, `.label-large` | `--sf-label-large--size` | `--sf-label-large--height` |
| `.sf-label-medium`, `.label`, `.label-medium` | `--sf-label-medium--size` | `--sf-label-medium--height` |
| `.sf-label-small`, `.label-small` | `--sf-label-small--size` | `--sf-label-small--height` |

The full `.sf-…` classes also set font family and weight. Headings and display text use their respective variables. Body text and labels use the body font family and weight `400`. Body text classes also apply paragraph bottom spacing. The short `.text-*` and `.label-*` classes set only font size and line height, inheriting family and weight.

Core also provides short display classes: `.display1` through `.display6` and `.d1` through `.d6` are equivalent to `.sf-display-1` through `.sf-display-6`.

Role variables take their values from the shared scale:

| Role | Font size | Line height |
| :--- | :--- | :--- |
| `heading-1` … `heading-6` | `--sf-text--size-6`, `-5`, `-3`, `-2`, `-1`, `-1` | `--sf-title--height-6`, `-5`, `-3`, `-2`, `-1`, `-1` ([Heading scale](/en/guide/size-and-type/typography/#heading-scale)) |
| `display-1` … `display-6` | `--sf-text--size-12` … `--sf-text--size-7` | `--sf-title--height-12` … `--sf-title--height-7` |
| `text-large` | `--sf-text--size-2` | `--sf-text--height-2` |
| `text-medium` | `--sf-text--size-1` | `--sf-text--height-1` |
| `text-small` | `--sf-text--size-1/2` | `--sf-text--height-1/2` |
| `label-large` | `--sf-b4` | `--sf-c0` |
| `label-medium` | `--sf-text--size-1/3` | `--sf-text--height-1/3` |
| `label-small` | `--sf-text--size-1/4` | `--sf-text--height-1/4` |

Roles have no viewport or state prefix variants. The scale variables already handle viewport changes: headings, display text, and body text grow on wide screens, while labels keep the same size.

## Example

Compare unclassed text and text roles on the same screen:

:::example {id="guide/fundamentals/default-text" label="Unclassed text and text roles"}
:::

To change the font and heading weight throughout a project, set these variables on `:root`:

```css
:root {
    --sf-text--family: "Golos Text", system-ui, sans-serif;
    --sf-heading--family: "Golos Text", system-ui, sans-serif;
    --sf-display--family: "Golos Text", system-ui, sans-serif;
    --sf-heading--weight: var(--sf-weight--semi-bold);
}
```

Apply a heading role to an element that is not a heading:

```html
<p class="sf-h-4">Card subheading</p>
<span class="text-1/4">Updated yesterday</span>
```
