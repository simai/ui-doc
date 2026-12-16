---
title: "Spacing"
description: "Choose gaps between related elements and set padding inside containers and controls."
---

# Spacing

Spacing serves two purposes. A **gap** shows how closely neighboring elements are related. **Padding** separates content from the edge of its container. This page explains how to choose both from the shared scale.

## Spacing scale

All gaps use the responsive `--sf-space-*` scale. Its steps, `0`, `1/4`, `1/3`, `1/2`, and `1` through `8`, use the same notation as the [proportional steps](/en/guide/size-and-type/scales/#proportional-steps). Step `1` provides a standard gap close to the body font size.

| Step | Mobile | Desktop |
|:---|---:|---:|
| `--sf-space-1/4` | 4 px | 4 px |
| `--sf-space-1/2` | 8 px | 12 px |
| `--sf-space-1` | 12 px | 16 px |
| `--sf-space-2` | 16 px | 20 px |
| `--sf-space-3` | 16 px | 24 px |
| `--sf-space-4` | 24 px | 32 px |
| `--sf-space-8` | 48 px | 80 px |

For the full table, see the [Spacing reference](/en/guide/size-and-type/spacing-scale/). Padding, margin, and gap utilities (`p-*`, `m-*`, `gap-*`, and `space-y-*`) use this scale. For example, `gap-2` sets `gap: var(--sf-space-2)`. See [Utility names](/en/guide/utilities/naming/) and [Values](/en/guide/utilities/values/) for the syntax.

- Use the shared `--sf-space-*` scale. Adding another numeric scale leaves two sets of intervals to maintain.

## Let the parent set the gap

By default, a component **does not set its own outer margin**. A gap describes the relationship between two neighbors. The same card can sit closer to its neighbors in a sidebar than in a feed. The parent controls that spacing.

Choose the spacing role according to how neighboring elements relate:

| Token | Role | Relationship | Below `lg` | At or above `lg` |
|:---|:---|:---|---:|---:|
| `--sf-content--space-text` | `text` | Normal text flow | 12px | 16px |
| `--sf-content--space-related` | `related` | Closely related items within a block | 16px | 20px |
| `--sf-content--space-block` | `block` | Independent blocks in one section | 16px | 24px |
| `--sf-content--space-section` | `section` | Start of a new section | 24px | 32px |

Choose a gap as follows:

- Between adjacent passages of text, use `--sf-content--space-text`.
- Between a label, a control, or a note within a block, use `--sf-content--space-related`.
- Between independent blocks such as tables, notices, examples, or cards, use `--sf-content--space-block`.
- Before a new section, use `--sf-content--space-section`.

Each role draws from a step on the `--sf-space-*` scale. By default, the corresponding utility gives the same gap:

| Role | Scale step | Gap utility |
|:---|:---|:---|
| `text` | `--sf-space-1` | `gap-1` |
| `related` | `--sf-space-2` | `gap-2` |
| `block` | `--sf-space-3` | `gap-3` |
| `section` | `--sf-space-4` | `gap-4` |

For example, use `flex flex-col gap-3` to stack independent blocks within a section. If your project overrides a role, the utility still reads the original scale step. In that case, reference the role in CSS as shown below.

Set the gap **once between neighbors**. Avoid adding the bottom margin of the first block to the top margin of the next.

In this article layout, only the next sibling's top margin sets the gap:

```css
.article-flow > :where(p, ul, ol) + :where(p, ul, ol) {
    margin-top: var(--sf-content--space-text);
}

.article-flow > [data-content-block] + [data-content-block] {
    margin-top: var(--sf-content--space-block);
}

.article-flow > :where(p, ul, ol, [data-content-block]) + :where(h2, h3, h4, h5, h6) {
    margin-top: var(--sf-content--space-section);
}
```

These selectors belong to the example project. The framework does not require a specific wrapper class.

## Text flow

The framework applies spacing to ordinary HTML:

- Paragraphs, lists, tables, and quotations receive a bottom margin of `--sf-text--space-bottom`, the text gap.
- Headings `h2` through `h6` receive a top margin of `--sf-heading--space-top`, the section gap, and a bottom margin of `--sf-heading--space-bottom`, the text gap.
- An `h1` has no top margin because it usually starts the page.

The larger gap before a heading marks a new section. The smaller gap after it keeps the heading grouped with its text.

These variables reference the [parent spacing roles](#let-the-parent-set-the-gap). Changing a role also changes text flow:

- `--sf-text--space-bottom` references `--sf-content--space-text`.
- `--sf-heading--space-top` references `--sf-content--space-section`.
- `--sf-heading--space-bottom` references `--sf-content--space-text`.
- `--sf-heading--margin` is a compatibility alias for `--sf-heading--space-top`.

Use `--sf-content--space-*` roles for gaps between independent blocks. For Core's default styles on unclassed text, see [Default text](/en/guide/size-and-type/default-text/).

## Common mistakes

- Applying the same `margin-bottom` to every component.
- Using heading spacing between every pair of block elements.
- Changing spacing inside a child component to adjust the gap between that component and its neighbor.

## Block padding

Choose a card or panel's padding and corner radius from the same step. Move down one step at each nested level. See [Nesting: match padding and corner radius](/en/guide/size-and-type/borders-and-radii/#nesting-match-padding-and-corner-radius).

## Control padding and shared alignment axes

The [size scale](/en/guide/size-and-type/size-ladder/#component-parts-use-the-same-step) sets control padding. Use `--sf-ui-S--space-x` for horizontal padding and `--sf-ui-S--text-space-x` for the gap between an image and its label. Vertical padding depends on density.

Vertical padding **allows room for the border**. Subtract the border width from half the difference between control height (H) and line height (L):

```text
vertical padding = (H − L) / 2 − border
```

A 40 px control therefore consists of `1 + 7 + 24 + 7 + 1` pixels: border, padding, line, padding, border. Reducing the content to `L − 2` instead would make each image 2 px smaller than the same image elsewhere.

**Align related parts on shared axes.** Align a field with its open list, a label with its control, and a row with its heading. If an enclosing panel adds padding or a border, compensate inside the list: take the neighboring element's padding plus its border width, then subtract the container's inset.

```text
inner padding = neighbor padding + neighbor border − container padding
```

A dropdown item's image should start on the same axis as the field's image, its label should line up with the field value, and its checkmark should line up with the field arrow. Measure the glyph itself, excluding the surrounding button.

## See also

- [Component parts use the same step](/en/guide/size-and-type/size-ladder/#component-parts-use-the-same-step) — dimensions within a control.
- [Nesting: match padding and corner radius](/en/guide/size-and-type/borders-and-radii/#nesting-match-padding-and-corner-radius) — padding and corners in nested containers.
- [Utility names](/en/guide/utilities/naming/) and [Values](/en/guide/utilities/values/) — padding, margin, and gap utilities.
- [Spacing reference](/en/guide/size-and-type/spacing-scale/) — all `--sf-space-*` steps on narrow and wide screens.
- [Gap](/en/utilities/grid-and-flexbox-utilities/gap/) — the `gap-*` utility reference.
