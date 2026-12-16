---
title: "Tags"
description: "Display a category, selected value, filter, or status in a compact label."
profile: reference
---

# Tags

:badge[sf-tag]{variant=outline scheme=on-surface size=1/2} :badge[1.10.1]{variant=outline scheme=on-surface size=1/2}

A tag is a compact label for a category, selected value, filter, or status. Use a button for a selectable tag, and give a removable value a separate remove button. For a count or status in the corner of another element, use a [badge](/en/components/feedback/badges/).

## Example

:::example {id="components/tags/overview" label="Category tags"}
:::

## Markup

The example above shows the minimal markup: an element with the block class `sf-tag`, a content class (`sf-tag--default`), and a size class (`sf-tag--size-1`), containing a `<span class="sf-tag-container">` label.

- Use `inline-flex flex-row flex-nowrap items-center` utilities for the layout.
- Use `<div>` or `<span>` for a static tag, with no role or Tab stop.
- Use a native `<button type="button">` with `sf-tag--interactive` and `aria-pressed` for a selectable filter.
- Use a static tag with `sf-tag--removable` and a single remove button inside for a removable value. Keep selection and removal on separate tags.
- Hide icons, color markers, avatars, and check marks (`aria-hidden="true"`) when the label conveys their meaning.
- The component has no JavaScript of its own. The application handles selection and removal.

## Variants

### Content

`sf-tag--default`, `sf-tag--checkbox`, `sf-tag--icon` • [Reference](#classes)

A content modifier determines what appears before the label. Use `sf-tag--default` for text only. Use `sf-tag--checkbox` for a selectable filter: no marker when unselected, and a `sf-tag-check` check mark when selected. Use `sf-tag--icon` for a `sf-icon` icon, `sf-tag--color` for a `sf-tag-color-icon` color marker (set the color with a background utility), and `sf-tag--avatar` for a size `1/4` avatar.

:::example {id="components/tags/types" label="Tag content"}
:::

### Status

`sf-tag--info`, `sf-tag--success`, `sf-tag--warning`, `sf-tag--error` • [Reference](#classes)

Use `sf-tag--info`, `sf-tag--success`, `sf-tag--warning`, or `sf-tag--error` for a status color. The [`sf-dot`](/en/components/feedback/dot/) dot before the label repeats that color. Use `sf-tag--default` for neutral status. Name the status in the label so users can identify it without color.

Use tags for items users select, add, or remove. For a read-only status that cannot be changed by clicking, use a tonal [badge](/en/components/feedback/badges/).

:::example {id="components/tags/statuses" label="Tag statuses"}
:::

### Appearance

`sf-tag--appearance-outline`, `sf-tag--appearance-ghost` • [Reference](#classes)

Appearance is independent of content. The default is a neutral fill. Use `sf-tag--appearance-outline` for a subtle fill and an outline one step stronger on the [neutral scale](/en/guide/colour/palettes/), useful over an image or colored background. Use `sf-tag--appearance-ghost` for a transparent tag. Selectable transparent tags gain a background on hover. Appearance variants apply to neutral tags (`default`, `icon`, `color`, `avatar`, and `checkbox`). Status tags retain their status colors. The `outline` outline uses an inset shadow, keeping the tag the same height as its neighbors.

:::example {id="components/tags/appearance" label="Tag appearances"}
:::

### Size

Sizes `1/3`, `1/2`, `1`, `2`, and `3` align tag typography and padding with the text scale. All use the same control radius `--sf-radius--ui`. Outside a field, a size N tag matches a size N button in height (28, 32, 40, 48, or 56 px), so use the same size for adjacent buttons and tags. Inside a field, a tag follows the field’s line height. Groups leave 4 px between tags and rows (`gap-1/4`).

:::example {id="components/tags/sizes" label="Tag sizes"}
:::

### Height

`sf-tag--height-low`, `sf-tag--height-high`, `sf-tag--height-highest` • [Reference](#classes)

Height changes only the top and bottom padding, as on buttons. Use `sf-tag--height-low` for a shorter tag, no class for the standard height, and `sf-tag--height-high` or `sf-tag--height-highest` for a taller tag. Text and radius follow the size.

:::example {id="components/tags/spacing" label="Tag heights"}
:::

### Links and color dots

`sf-tag--link`, `sf-tag-color-icon--hue` • [Reference](#classes)

For a tag that navigates, use a `<a>` link with `sf-tag--link`. It has no check mark or remove button. Its label is underlined on hover. Show a color from data as a dot before the label and keep the tag neutral. `<span class="sf-tag-color-icon sf-tag-color-icon--hue sf-hue-teal">` uses a saturated palette tone in either theme. Dot sizes follow the tag size: 6 px for 1/3, 8 px for 1/2, 12 px for 1 and 2, and 16 px for 3.

:::example {id="components/tags/link-and-dot" label="Link tags and tags with color dots"}
:::

### Count and removal

`sf-tag--removable` • [Reference](#classes)

Use `sf-tag-count` after the label for a secondary number, such as a task count. Use `sf-tag--removable` for a removable tag. Inside it, add a [close button](/en/components/actions/close/) at size `1/3` with an accessible name identifying the value to remove.

:::example {id="components/tags/actions" label="Tag with a count and removable tag"}
:::

### Inline

`sf-tag--inline`, `sf-tag--line-1/2` • [Reference](#classes)

Use `sf-tag--inline` to fit a tag into another element’s line, such as text, a table cell, or a dropdown field. It removes vertical padding and matches the remove button to the line height. An inline tag is usually one text size smaller than its surroundings. Set the line height with `sf-tag--line-1/2`, `--line-1`, or `--line-2`, or set `--sf-tag--line` on the element. With `sf-tag--height-low`, the inline tag becomes a compact chip at its own size, as used for selected values in a dropdown field.

:::example {id="components/tags/inline" label="Tags in a line of text"}
:::

### Long text

Tag width is limited to 20rem and the available space. A long label ends in an ellipsis without adding horizontal scrolling. A tag does not shrink to accommodate its neighbors. Use container utilities for wrapping and gaps within a group.

:::example {id="components/tags/wrapping" label="Long text"}
:::

## States

Selectable tags handle hover and pressed states automatically.

### Selected

Use `active` together with `aria-pressed="true"` for a selected filter. A `sf-icon sf-tag-icon sf-tag-check` check mark appears before the label. An unselected filter shows no check mark and reserves no space for it. `aria-pressed` exposes the state to assistive technology.

:::example {id="components/tags/state-active" label="Selected"}
:::

### Disabled

`disabled` gives the tag a gray fill and mutes the label. On a filter button, also set the native `disabled` attribute to prevent focus and activation.

:::example {id="components/tags/state-disabled" label="Disabled tags"}
:::

### Focus

When users tab to a selectable tag or remove button, it gets a `:focus-visible` focus ring that stays visible in high-contrast mode. The example uses `focus-visible`, which the CSS handles like `:focus-visible`.

:::example {id="components/tags/state-focus" label="Focused tags"}
:::

## Accessibility

- A static tag has no role or Tab stop.
- Use `<button>` with `aria-pressed` for a selectable filter. Wrap related filters in an element with `role="group"` and a shared accessible name.
- Name the value in the remove button’s accessible name, for example “Remove Important tag.” After removal, move focus to an adjacent tag or the input field.
- State the status in the label alongside the status color.
- Markers before the label and the remove button use logical positioning and mirror in right-to-left layouts.

## Classes

| Item | Classes |
|:---|:---|
| Block | `sf-tag` |
| Parts | `sf-tag-action`, `sf-tag-check`, `sf-tag-color-icon`, `sf-tag-color-icon--hue`, `sf-tag-container`, `sf-tag-count` |
| Modifiers | `sf-tag--appearance-ghost`, `sf-tag--appearance-outline`, `sf-tag--appearance-surface`, `sf-tag--avatar`, `sf-tag--checkbox`, `sf-tag--color`, `sf-tag--default`, `sf-tag--error`, `sf-tag--icon`, `sf-tag--info`, `sf-tag--inline`, `sf-tag--interactive`, `sf-tag--line-1`, `sf-tag--line-1/2`, `sf-tag--line-2`, `sf-tag--link`, `sf-tag--removable`, `sf-tag--success`, `sf-tag--warning` |
| Sizes | `sf-tag--size-1`, `sf-tag--size-1/2`, `sf-tag--size-1/3`, `sf-tag--size-2`, `sf-tag--size-3` |

These classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

These variables are the component’s public styling interface. Renames and removals require advance notice in the change log, just like attribute changes. The Framework leaves them unset, so you can define them on the component (`.sf-tag`) or any ancestor. They style the resting state. Hover, focus, pressed, disabled, and error styles take precedence to keep those states visible.

| Variable | Description | Default |
|:---|:---|:---|
| `--sf-tag-background-color` | Resting tag fill. Hover, pressed, selected, and disabled states have their own fills. | `var(--sf-surface-container)`, depending on appearance and status |
| `--sf-tag-color` | Resting label and count color. Disabled tags have their own color. | `var(--sf-on-surface)`, depending on status |
| `--sf-tag-radius` | Corner radius. | `var(--sf-radius--ui)` |
| `--sf-tag-padding-inline` | Padding before and after the content. Inline tags retain their host’s padding. | `var(--sf-ui-1--space-x)`, depending on the size |
| `--sf-tag-padding-block` | Padding above and below the content. Inline tags retain their host’s padding. | `var(--sf-ui-1--space-y-tightness-default)`, depending on size and spacing |
| `--sf-tag-gap` | Gap between tag parts. Each size sets this to 0 because the label supplies its own spacing. | `0`, depending on the size |

```css
.sf-tag {
  --sf-tag-radius: 0;
}
```

### Internals

The remaining variables are internal. Modifiers set them and component parts read them. Their names and implementation may change with any release, so leave them unset in project code. Defaults come from the base block rule (`.sf-tag`). Only modifiers set variables that have no default.

| Variable | Default | Controls |
|:---|:---|:---|
| `--sf-tag--background-color` | Unset. Set by modifiers, for example `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color`: `var(--sf-tag-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-tag--block` | Unset. Set by modifiers, for example `.sf-tag.sf-tag--size-1/3`: `var(--sf-tag-padding-block, var(--sf-ui-1/3--space-y-tightness-default))` | `padding-top`, `padding-bottom`, `--sf-tag--picture-pad` |
| `--sf-tag--box-shadow` | Unset. Set by modifiers, for example `.sf-tag:is(.sf-tag--appearance-outline, .sf-tag--appearance-surface):is(.sf-tag--color, .sf-tag--icon, .sf-tag--default, .sf-tag--avatar, .sf-tag--checkbox)`: `inset 0 0 0 var(--sf-px) var(--sf-surface-state-select)` | `box-shadow` |
| `--sf-tag--close-size` | Unset. Set by modifiers, for example `.sf-tag.sf-tag--size-1/3`: `var(--sf-micro--cross-1/3)` | `--sf-close-icon--height`, `--sf-close-icon--width` |
| `--sf-tag--dot` | Unset. Set by modifiers, for example `.sf-tag.sf-tag--size-1/3`: `var(--sf-micro--point-1/3)` | `--sf-tag-color-icon--height`, `--sf-tag-color-icon--width` |
| `--sf-tag--edge` | Unset. Set by modifiers, for example `.sf-tag.sf-tag--size-1/3`: `var(--sf-a8)` | `--sf-tag--inline-start`, `--sf-tag--inline-end` |
| `--sf-tag--font-size` | Unset. Set by modifiers, for example `.sf-tag.sf-tag--size-1/3`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-tag--gap` | Unset. Set by modifiers, for example `.sf-tag.sf-tag--size-1/3`: `var(--sf-tag-gap, 0)` | `gap` |
| `--sf-tag--inline-end` | Unset. Set by modifiers, for example `.sf-tag.sf-tag--size-1/3`: `var(--sf-tag-padding-inline, var(--sf-tag--edge))` | `padding-inline-end` |
| `--sf-tag--inline-line` | Unset. Set by modifiers, for example `.sf-tag.sf-tag--inline.sf-tag--inline`: `var(--sf-tag--line)` | `line-height` |
| `--sf-tag--inline-start` | Unset. Set by modifiers, for example `.sf-tag.sf-tag--size-1/3`: `var(--sf-tag-padding-inline, var(--sf-tag--edge))` | `padding-inline-start` |
| `--sf-tag--label-end` | Unset. Set by modifiers, for example `.sf-tag.sf-tag--inline.sf-tag--inline`: `0` | `padding-inline-end` |
| `--sf-tag--label-start` | Unset. Set by modifiers, for example `.sf-tag.sf-tag--inline.sf-tag--inline`: `0` | `padding-inline-start` |
| `--sf-tag--line` | Unset. Set by modifiers, for example `.sf-tag.sf-tag--line-1/2`: `var(--sf-text-height-1/2)` | `--sf-tag--picture`, `line-height`, `--sf-tag--inline-line`, `min-height`, `min-block-size`, `height`, `block-size`, `width`, `inline-size`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--font-size`, `--sf-avatar--line-height` |
| `--sf-tag--line-height` | Unset. Set by modifiers, for example `.sf-tag.sf-tag--size-1/3`: `var(--sf-text-height-1/3)` | `--sf-tag--picture`, `line-height`, `min-height`, `min-block-size`, `height`, `block-size`, `width`, `inline-size`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--font-size`, `--sf-avatar--line-height` |
| `--sf-tag--padding-bottom` | Unset. Set by modifiers, for example `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-bottom` |
| `--sf-tag--padding-inline-end` | Unset. Set by modifiers, for example `:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3)`: `var(--sf-ui-1--space-x)` | `padding-inline-end` |
| `--sf-tag--padding-inline-start` | Unset. Set by modifiers, for example `:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3)`: `var(--sf-ui-1--space-x)` | `padding-inline-start`, `--sf-tag-container--padding-inline-start` |
| `--sf-tag--padding-top` | Unset. Set by modifiers, for example `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-top`, `--sf-tag--picture-pad` |
| `--sf-tag--picture` | `calc(var(--sf-tag--line-height) + 2 * var(--sf-tag--picture-pad) - 2 * var(--sf-space-1/4))` | `--sf-tag--picture`, `--sf-tag--picture-pull`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--line-height`, `--sf-tag-color-icon--height`, `--sf-tag-color-icon--width`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `margin-top`, `margin-bottom`, `margin-block` |
| `--sf-tag--picture-pad` | `var(--sf-tag--block, var(--sf-tag-padding-block, var(--sf-tag--padding-top)))` | `--sf-tag--picture`, `--sf-tag--picture-pull` |
| `--sf-tag--picture-pull` | `calc(var(--sf-space-1/4) - var(--sf-tag--picture-pad))` | `margin-top`, `margin-bottom`, `margin-block` |
| `--sf-tag-color-icon--border-radius` | Unset. Set by modifiers, for example `.sf-tag.sf-tag--color .sf-tag-color-icon`: `var(--sf-radius-circle)` | `border-radius` |
| `--sf-tag-color-icon--height` | Unset. Set by modifiers, for example `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3) .sf-tag-color-icon`: `var(--sf-text-height-1)` | `height` |
| `--sf-tag-color-icon--opacity` | Unset. Set by modifiers, for example `.sf-tag.sf-tag--color.disabled .sf-tag-color-icon`: `var(--sf-opacity-30)` | `opacity` |
| `--sf-tag-color-icon--width` | Unset. Set by modifiers, for example `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3) .sf-tag-color-icon`: `var(--sf-text-height-1)` | `width`, `margin-inline-start` |
| `--sf-tag-container--background-color` | Unset. Set by modifiers, for example `.sf-tag .sf-tag-container`: `transparent` | `background-color` |
| `--sf-tag-container--color` | Unset. Set by modifiers, for example `.sf-tag.sf-tag--color .sf-tag-container`: `var(--sf-tag-color, var(--sf-on-surface))` | `color` |
| `--sf-tag-container--font-family` | Unset. Set by modifiers, for example `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-text--family)` | `font-family` |
| `--sf-tag-container--font-size` | Unset. Set by modifiers, for example `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-tag-container--font-weight` | Unset. Set by modifiers, for example `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tag-container--line-height` | Unset. Set by modifiers, for example `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-tag-container--padding-inline-end` | Unset. Set by modifiers, for example `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-ui-1--space-x)` | `padding-inline-end` |
| `--sf-tag-container--padding-inline-start` | Unset. Set by modifiers, for example `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-ui-1--space-x)` | `padding-inline-start` |
| `--sf-tag-count--background-color` | Unset. Set by modifiers, for example `.sf-tag.sf-tag--default .sf-tag-count`: `transparent` | `background-color` |
| `--sf-tag-count--color` | Unset. Set by modifiers, for example `.sf-tag.sf-tag--default .sf-tag-count`: `var(--sf-tag-color, var(--sf-on-surface))` | `color` |
| `--sf-tag-count--font-family` | Unset. Set by modifiers, for example `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`: `var(--sf-text--family)` | `font-family` |
| `--sf-tag-count--font-size` | Unset. Set by modifiers, for example `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-tag-count--font-weight` | Unset. Set by modifiers, for example `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tag-count--line-height` | Unset. Set by modifiers, for example `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-tag-count--padding-inline-end` | Unset. Set by modifiers, for example `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3) .sf-tag-count`: `var(--sf-space-1/3)` | `padding-inline-end` |

## See also

- [Badges](/en/components/feedback/badges/)
- [Avatars](/en/components/content/avatars/)
- [Tags smart component](/en/smart/content/tags/)
