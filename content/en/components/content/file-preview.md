---
title: "File preview"
description: "Show an attached file’s type or thumbnail, name, size, and actions."
profile: reference
---

# File preview

:badge[sf-file-preview]{variant=outline scheme=on-surface size=1/2} :badge[1.5.0]{variant=outline scheme=on-surface size=1/2}

A file preview shows a selected or attached file on one row with its type icon or thumbnail, name, size, and actions. Use it in attachment lists or before a form submission. Use [File upload](/en/components/forms/file-upload/) for upload progress and retries.

## Example

:::example {id="components/file-preview/overview" label="File preview"}
:::

## Markup

The example above shows the minimal markup. Arrange the parts of `sf-file-preview` in one row: a `sf-file-preview-holder` container with a `sf-icon` icon, a `sf-file-preview-main` section with the `sf-file-preview-name` name and `sf-file-preview-size` size, then `sf-file-preview-actions` for actions.

- Display the file name as text. The class-based markup wraps a long name to two lines and truncates the end with an ellipsis. The smart component truncates the middle to keep the extension visible.
- Choose an icon for the file type, such as `picture_as_pdf` for a PDF, `table_chart` for a spreadsheet, or `image` for an image. Below the name, separate the type, size, and date with “ · ”.
- For a file selected before form submission, use an X labeled “Remove.” For a saved file, use a “Delete” button and ask for confirmation.
- Use native [icon buttons](/en/components/actions/icon-buttons/) for actions and include the file name in each button’s accessible name.
- The actions block is optional. Without it, the preview shows the icon container and name.
- The component has no JavaScript of its own. The application handles deletion and downloads.
- The Loader detects `sf-file-preview` markup and loads the component styles.

## Variants

### Appearance

`sf-file-preview--chip`, `sf-file-preview--tile` • [Reference](#classes)

By default the preview is a row in a file list. Use `sf-file-preview--chip` for a message attachment: a bordered chip 48 px high (44 on phones) and up to 18rem wide, with a 32 px icon container, single-line name, type and size below it, and a size 1/2 remove button. Use `sf-file-preview--tile` for a media library tile: a 4:3 image above a single-line name and a row with the type and size 1/2 buttons.

:::example {id="components/file-preview/looks" label="Attachment and tile"}
:::

### Thumbnail

Use a file type icon or, for images, a `<img class="sf-file-preview-thumbnail">` thumbnail that fills the container and crops at the edges.

:::example {id="components/file-preview/thumbnail" label="Type icon and thumbnail"}
:::

### Surface

`sf-file-preview--surface` • [Reference](#classes)

The default row is transparent so it can sit inside a list or field. Use `sf-file-preview--surface` to add a fill and padding for a standalone file on a page.

:::example {id="components/file-preview/surface" label="Surface"}
:::

### Compact view

`sf-file-preview--compact` • [Reference](#classes)

The compact view shows only the file type container `sf-file-preview-extension`, suitable for a dense attachment grid or input field. The name is hidden visually, so give the container `role="img"` and set `aria-label` to the file name.

:::example {id="components/file-preview/compact" label="Compact previews of three files"}
:::

## States

### Disabled

Use `disabled` or `aria-disabled="true"` to mute the entire row. Also add the native `disabled` attribute to each action button. The row class alone leaves buttons active.

:::example {id="components/file-preview/disabled" label="Disabled file"}
:::

### Uploading

During upload, put a [progress indicator](/en/components/feedback/progress-bar/) (`sf-file-preview-progress`) with the percentage below the name. Add `aria-busy="true"` to the row and leave only the cancel action available.

:::example {id="components/file-preview/uploading" label="File upload in progress"}
:::

### Error

`sf-file-preview--error` • [Reference](#classes)

If an upload fails, give the row `sf-file-preview--error`, explain the cause in `sf-file-preview-error` beneath the name, and offer Retry (`sf-file-preview-retry`) and Delete. Use words to explain the error alongside the color.

:::example {id="components/file-preview/error" label="Failed file upload"}
:::

## Accessibility

- Include the action and file name in each button’s accessible name, for example “Delete Report.pdf.”
- Hide the type icon (`aria-hidden="true"`) and give a thumbnail next to a visible name `alt=""`.
- Mark up a list of files with `<ul>` and `<li>` items.
- After removing a file, move focus to an adjacent file or the file picker button. Announce the result in a status region.
- In high-contrast mode the icon container and surface have a border in the text color.

## Classes

| Item | Classes |
|:---|:---|
| Block | `sf-file-preview` |
| Parts | `sf-file-preview-actions`, `sf-file-preview-badge`, `sf-file-preview-error`, `sf-file-preview-extension`, `sf-file-preview-fit`, `sf-file-preview-full`, `sf-file-preview-holder`, `sf-file-preview-holder--picture`, `sf-file-preview-list`, `sf-file-preview-list-add`, `sf-file-preview-list-hint`, `sf-file-preview-list-input`, `sf-file-preview-list-message`, `sf-file-preview-main`, `sf-file-preview-name`, `sf-file-preview-play`, `sf-file-preview-progress`, `sf-file-preview-question`, `sf-file-preview-retry`, `sf-file-preview-retry-icon`, `sf-file-preview-said`, `sf-file-preview-size`, `sf-file-preview-thumbnail` |
| Modifiers | `sf-file-preview--chip`, `sf-file-preview--compact`, `sf-file-preview--error`, `sf-file-preview--surface`, `sf-file-preview--tile` |

These classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

These variables are the component’s public styling interface. Renames and removals require advance notice in the change log, just like attribute changes. The Framework leaves them unset, so you can define them on the component (`.sf-file-preview`) or any ancestor. They style the resting state. Hover, focus, pressed, disabled, and error styles take precedence to keep those states visible.

| Variable | Description | Default |
|:---|:---|:---|
| `--sf-file-preview-background-color` | Row fill. Transparent at rest, or the container color with `surface`. | `transparent`, depending on the surface variant |
| `--sf-file-preview-padding` | Row padding. None at rest, or one spacing step with `surface`. | `var(--sf-space-0)`, depending on the surface variant |
| `--sf-file-preview-radius` | Row corner radius. | `var(--sf-radius--ui)` |
| `--sf-file-preview-gap` | Gap between thumbnail, name, and actions. | `var(--sf-space-1/2)` |
| `--sf-file-preview-holder-size` | Thumbnail square size. | `var(--sf-ui-2--control-height)` |
| `--sf-file-preview-holder-background-color` | Thumbnail fill behind the icon. | `var(--sf-surface-container)` |
| `--sf-file-preview-holder-color` | File icon in the thumbnail. | `var(--sf-on-surface-variant)` |

```css
.sf-file-preview {
  --sf-file-preview-radius: 0;
}
```

### Internals

The remaining variables are internal. Modifiers set them and component parts read them. Their names and implementation may change with any release, so leave them unset in project code. Defaults come from the base block rule (`.sf-file-preview`). Only modifiers set variables that have no default.

| Variable | Default | Controls |
|:---|:---|:---|
| `--sf-file-preview--background-color` | `var(--sf-file-preview-background-color, transparent)` | `background-color` |
| `--sf-file-preview--gap` | `var(--sf-file-preview-gap, var(--sf-space-1/2))` | `grid-gap`, `gap` |
| `--sf-file-preview--inset` | Unset. Set by modifiers, for example `.sf-file-preview.sf-file-preview--chip`: `calc((var(--sf-ui-2--control-height) - var(--sf-ui-1/2--control-height)) / 2)` | `--sf-file-preview--gap`, `--sf-file-preview--padding` |
| `--sf-file-preview--padding` | `var(--sf-file-preview-padding, var(--sf-space-0))` | `--sf-file-preview--padding-block`, `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `padding-inline-start`, `padding-inline-end` |
| `--sf-file-preview--padding-block` | `var(--sf-file-preview--padding)` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end` |
| `--sf-file-preview--radius` | `var(--sf-file-preview-radius, var(--sf-radius--ui))` | `border-start-start-radius`, `border-start-end-radius`, `border-end-start-radius`, `border-end-end-radius` |
| `--sf-file-preview-holder--background-color` | Unset. Set by modifiers, for example `.sf-file-preview .sf-file-preview-holder`: `var(--sf-file-preview-holder-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-file-preview-holder--color` | Unset. Set by modifiers, for example `.sf-file-preview .sf-file-preview-holder`: `var(--sf-file-preview-holder-color, var(--sf-on-surface-variant))` | `color` |
| `--sf-file-preview-holder--radius` | Unset. Set by modifiers, for example `.sf-file-preview .sf-file-preview-holder`: `var(--sf-radius--ui)` | `border-radius` |
| `--sf-file-preview-holder--size` | Unset. Set by modifiers, for example `.sf-file-preview .sf-file-preview-holder`: `var(--sf-file-preview-holder-size, var(--sf-ui-2--control-height))` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-file-preview-list--inset` | Unset. Set by modifiers, for example `.sf-file-preview-list`: `calc((var(--sf-file-preview-list--rung) - var(--sf-file-preview-list--tile)) / 2)` | `--sf-file-preview--gap`, `--sf-file-preview--padding`, `gap`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-file-preview-list--rung` | Unset. Set by modifiers, for example `.sf-file-preview-list`: `var(--sf-ui-3--control-height)` | `--sf-file-preview-list--inset`, `height`, `block-size`, `min-height`, `min-block-size` |
| `--sf-file-preview-list--tile` | Unset. Set by modifiers, for example `.sf-file-preview-list`: `var(--sf-ui-1--control-height)` | `--sf-file-preview-list--inset`, `--sf-file-preview-holder--size`, `margin-inline-start` |
| `--sf-file-preview-name--color` | Unset. Set by modifiers, for example `.sf-file-preview .sf-file-preview-name`: `var(--sf-on-surface)` | `color` |
| `--sf-file-preview-name--font-family` | Unset. Set by modifiers, for example `.sf-file-preview .sf-file-preview-name`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-preview-name--font-size` | Unset. Set by modifiers, for example `.sf-file-preview .sf-file-preview-name`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-preview-name--font-weight` | Unset. Set by modifiers, for example `.sf-file-preview .sf-file-preview-name`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-preview-name--line-height` | Unset. Set by modifiers, for example `.sf-file-preview .sf-file-preview-name`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-file-preview-size--color` | Unset. Set by modifiers, for example `.sf-file-preview .sf-file-preview-size`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-file-preview-size--font-family` | Unset. Set by modifiers, for example `.sf-file-preview .sf-file-preview-size`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-preview-size--font-size` | Unset. Set by modifiers, for example `.sf-file-preview .sf-file-preview-size`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-file-preview-size--font-weight` | Unset. Set by modifiers, for example `.sf-file-preview .sf-file-preview-size`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-preview-size--line-height` | Unset. Set by modifiers, for example `.sf-file-preview .sf-file-preview-size`: `var(--sf-text-height-1/2)` | `line-height` |

## See also

- [File download](/en/components/actions/download-file/)
- [File upload](/en/components/forms/file-upload/)
- [File preview smart component](/en/smart/content/file-preview/)
