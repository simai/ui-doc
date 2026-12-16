---
title: "Document"
description: "Style documentation surfaces for examples, source code, lead paragraphs, and backgrounds."
profile: reference
---

# Document

:badge[sf-doc]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

This component styles documentation surfaces: an example area, its source code, a lead paragraph, and backgrounds that reveal transparency. Use it on documentation pages and in component galleries. Use standard surfaces and action components for document cards in application interfaces.

## Example

:::example {id="components/doc/overview" label="Example area"}
:::

## Markup

The example above shows the minimal markup: a `sf-doc-example` block containing the example. Each class works independently on its own element.

- `sf-doc-example` defines an example area with a fill, border, surface radius, and padding. When it follows other content it also gets a top margin.
- `sf-doc-pair` wraps an example and its source, keeping both within the column width.
- `sf-doc-source` displays scrollable source code on its own surface.
- `sf-doc-lead` styles a lead paragraph.
- `sf-doc-checkerboard` and `sf-doc-stripes` provide utility backgrounds.
- `sf-doc-code` applies a monospace font to inline code without the background, padding, or reduced size of `code`.
- The release stylesheet still supports `.example`, `.source`, `.t-lead`, `.t-source`, `.bg-stripes`, `.bg-stripes-white`, `.bg-stripes-blue`, and `.bg-checkered`. Use `sf-doc-*` classes for new markup.

This component has no JavaScript of its own. [Highlight](/en/components/content/highlight/) provides syntax highlighting and [Clipboard](/en/components/actions/clipboard/) handles copying.

## Variants

### Lead text

`sf-doc-lead` uses larger text in a secondary color to introduce a section before its detailed content.

:::example {id="components/doc/lead" label="Lead paragraph"}
:::

### Result and source

Place `<pre class="sf-doc-source">` after `sf-doc-example` inside `sf-doc-pair`. The example loses its bottom corner radii and the source loses its top corner radii so the two appear as a single block.

:::example {id="components/doc/source-pair" label="Example and source"}
:::

### Utility background

`sf-doc-checkerboard` uses a checkerboard to show transparency in an image or color. `sf-doc-stripes` uses stripes to mark a utility or empty area. Both patterns use surface tones that remain legible in either theme.

:::example {id="components/doc/patterns" label="Checkerboard and striped backgrounds"}
:::

## Accessibility

- The component handles presentation only. Use page markup to define headings, labels, and reading order.
- Long source listings scroll inside the block. Provide a visible label or heading when a page contains several examples.
- A utility background is decorative. Convey any information users need to read in text.
- In high-contrast mode, areas and backgrounds have a border in the system text color and the pattern becomes a solid system background.

## Classes

| Item | Classes |
|:---|:---|

These classes and variables come from the release CSS and are updated with each release.

## Variables

The component reads these internal variables and its modifiers set them. The table shows how they affect its appearance. Their names and structure may change. Use shared tokens to style a project and a smart component’s template to customize its internal presentation (see [Component variables](/en/guide/components/what-is/#component-variables)). Defaults come from the base block rule (`.sf-doc`). Only modifiers set variables with no base value.

| Variable | Default | Controls |
|:---|:---|:---|
| `--sf-doc-pattern-color` | Unset. Set by modifiers, for example `.sf-doc-stripes`: `var(--sf-surface-area)` | `background-image` |

## See also

- [Syntax highlighting](/en/components/content/highlight/)
- [Copy to clipboard](/en/components/actions/clipboard/)
