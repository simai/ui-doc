---
title: "File upload"
description: "Select files in the system file picker or drag them onto a drop zone and track their upload progress."
profile: reference
---

# File upload

:badge[sf-file-upload]{variant=outline scheme=on-surface size=1/2} :badge[1.8.1]{variant=outline scheme=on-surface size=1/2}

The file upload control accepts one or more files through the system file picker or drag and drop. It lists selected files and displays their upload progress. The application sends the files in its own request.

## Example

:::example {id="components/file-upload/overview" label="Image upload zone" preview=sandbox log="sf-file-upload:select sf-file-upload:file-add sf-file-upload:remove sf-file-upload:retry sf-file-upload:file-error sf-file-upload:file-complete sf-file-upload:complete" log_console=true log_open=false}
:::

## Markup

The example above shows the minimum markup. Inside `sf-file-upload`, place the `sf-featured-icon` icon and `sf-file-upload-bottom`. Inside `sf-file-upload-bottom`, place `sf-file-upload-block`, then `sf-file-upload-block-text` with the `sf-file-upload-link` link, and the `sf-file-upload-text` hint. An empty `sf-file-upload-files` list follows the zone.

- Use `<div class="sf-file-upload">` with a size class for the drop zone. The script finds zones using `.sf-file-upload`, sets `role="button"` and `tabindex="0"`, and adds a hidden `<input type="file">`. Activating the zone opens the system file picker.
- The zone passes `accept` and `multiple` (or `data-accept` and `data-multiple`) to the system picker. The script checks `accept` for files selected or dropped. It rejects unsupported file types.
- Use zone attributes to set limits. `data-max-size` and `data-min-size` specify individual file size bounds in bytes. `data-max-files` limits the file count in the list (with `multiple`), and `data-max-total-size` limits the combined size in bytes. On validation failure, the script excludes the file, displays the reason below the zone in `sf-file-upload-message` (`role="status"`), and dispatches `sf-file-upload:reject`. Validate files on the server as well.
- The zone’s text becomes its accessible name. Give a zone without text an `aria-label`.
- The script fills the `sf-file-upload-files` list with `sf-upload-progress` items containing a file type icon, name, size or status line, and buttons. Supply the items using `SF.FileUpload.setItems` (see “JavaScript”). Place the list immediately after the zone or inside it. For a list elsewhere on the page, specify its selector in `data-target`.

## Variants

### Size

`sf-file-upload--size-1/2`, `sf-file-upload--size-1`, `sf-file-upload--size-2` • [Class reference](#classes)

The three sizes are `sf-file-upload--size-1/2`, `sf-file-upload--size-1`, and `sf-file-upload--size-2`. List items inherit the zone’s size using `sf-upload-progress--size-*`. Match the other fields in the form.

:::example {id="components/file-upload/sizes" label="Drop zone and list item sizes"}
:::

### Drop zone contents

For the form’s primary action, use a full zone with an icon, a link followed by “or drag them here,” and a hint listing accepted files. In a compact form, the `sf-file-upload-link` link alone is sufficient. Users can still drop files on the zone.

:::example {id="components/file-upload/composition" label="Full and compact drop zones"}
:::

### Single or multiple files

Without `multiple`, the picker accepts one file. Dropping several selects the first and displays a message about the others below the zone. With `multiple`, new selections append to the list and files already listed are rejected as duplicates. Canceling the system picker leaves the list intact.

:::example {id="components/file-upload/selection" label="Single and multiple selection"}
:::

## States

The application sets list item state with `state` (see “JavaScript”). A native `disabled` attribute or a class controls the zone state. The component handles hover automatically.

### Selected

`sf-upload-progress--ready` • [Class reference](#classes)

A newly selected file shows its name, size, and a remove button, with no progress bar. It stays in this state until the application starts uploading and sets `process`.

:::example {id="components/file-upload/state-ready" label="Selected file"}
:::

### Uploading

`sf-upload-progress--process` • [Class reference](#classes)

`sf-upload-progress--process` indicates an upload in progress. A progress bar appears below the name, with a remove button on the right.

:::example {id="components/file-upload/state-process" label="File uploading"}
:::

### Uploaded

`sf-upload-progress--done` • [Class reference](#classes)

`sf-upload-progress--done` indicates a completed upload. The item shows “84 KB · uploaded” below the name, a success-colored check mark, and a remove button. The progress bar disappears. Reaching 100 alone does not establish success. The application sets `done` after receiving the server response.

:::example {id="components/file-upload/state-done" label="Uploaded file"}
:::

### Error

`sf-upload-progress--error` • [Class reference](#classes)

`sf-upload-progress--error` indicates a failed upload. An error icon replaces the file type icon. Below the file name, the item shows “Upload failed” and the reason. It also shows a remove button and a `sf-upload-progress-repeat` retry button. Set the reason in `errorMessage` and the retry label in `retryText` (default “Retry”).

:::example {id="components/file-upload/state-error" label="Upload error"}
:::

### Disabled

The `disabled` attribute or `disabled` class dims the zone and prevents selection and drag and drop. The script removes the zone from the focus order and disables list buttons. The application retains files already selected.

:::example {id="components/file-upload/state-disabled" label="Disabled drop zone"}
:::

### Focus

When the user presses Tab to focus the zone, `:focus-visible` gives it a focus ring. The example applies the `focus-visible` class to the zone.

:::example {id="components/file-upload/state-focus" label="Focused drop zone"}
:::

## Accessibility

- The zone is a button. Enter and Space open the system picker. Use zone text to name the action, or set `aria-label` on a zone without text.
- Drag and drop supplements the file picker. All actions remain available through the picker.
- Unless the author provides names, the remove button’s name includes “Remove” and the file name, and the progress bar’s name includes the file name. This lets screen reader users distinguish files.
- State accepted file types and size in the zone’s hint. Describe validation results in text in the list item.
- You can also announce selection or error messages in a region with `aria-live="polite"`, as shown in the examples.

## JavaScript

The component dispatches bubbling events on the zone for file selection and actions.

| Event | When it fires | `detail` |
| :--- | :--- | :--- |
| `sf-file-upload:select` | Files were selected or dropped. | `files` contains the list items, `source` is `input` or `drop`, and `multiple` indicates whether multiple selection is enabled. |
| `sf-file-upload:file-add` | Once for each selected file. | `item`, `index`, `items`, `source`, `multiple` |
| `sf-file-upload:remove` | The user activated the remove button. | `item`, `index`, `items` |
| `sf-file-upload:retry` | The user activated the retry button. | `item`, `index`, `items` |
| `sf-file-upload:file-error` | An item changed to `error`. | `item`, `index`, `items` |
| `sf-file-upload:file-complete` | An item changed to `done`. | `item`, `index`, `items` |
| `sf-file-upload:complete` | All items are in `done`. | `items` |
| `sf-file-upload:reject` | A file failed validation and was excluded. | `files` contains rejected `File` objects. `rejected` contains one record per file (`file`, `name`, `reason` set to `type`, `empty`, `size`, `min-size`, `count`, `total`, or `duplicate`, and `message` containing the text below the zone). The event also includes `accept` and `source`. |

A list item has `name`, `fileSize` (size text), `progress` (0–100), `state` (`ready`, `process`, `done`, or `error`), `errorMessage` (error reason on the item’s second line), `retryText` (retry button label), and `file` (the selected `File`). Removing an item drops it from the list. Retrying returns it to `process` with zero progress. The application cancels or retries the request.

Set `state` and `progress` on every item. Without them, the markup displays the item as uploaded (`done`, progress 100), while events treat it as uploading (`process`), so it never produces `sf-file-upload:file-complete`. Progress outside 0–100 is clamped to that range. Nonnumeric values are treated as 0.

:::example {id="components/file-upload/actions" label="Removal"}
:::

Use `SF.FileUpload` to manage the list. Pass the zone or one of its children as `target`.

| Function | Behavior |
| :--- | :--- |
| `SF.FileUpload.getItems(target)` | Returns the list items. |
| `SF.FileUpload.setItems(target, items)` | Replaces the items and redraws the list. |
| `SF.FileUpload.removeItem(target, index)` | Removes an item and dispatches `sf-file-upload:remove`. |
| `SF.FileUpload.clear(target)` | Clears the list. |

The component does not add selected files to the form’s native `FormData`. It clears its hidden file input after selection, so a standard form submission contains no files. The application reads each `File` from the item’s `file` field, either through `detail` in the `sf-file-upload:select` and `sf-file-upload:file-add` events or via `SF.FileUpload.getItems(target)`. It uploads the files in its own request and updates the items using `setItems`.

```js
const upload = document.querySelector('.sf-file-upload');

upload.addEventListener('sf-file-upload:select', async (event) => {
  const items = event.detail.files;
  for (const [index, item] of items.entries()) {
    const response = await fetch('/upload', {method: 'POST', body: item.file});
    items[index] = {...item, progress: 100, state: response.ok ? 'done' : 'error', errorMessage: 'The server did not respond'};
    SF.FileUpload.setItems(upload, items);
  }
});
```

## Classes

**`sf-file-upload`**

| Role | Classes |
| :--- | :--- |
| Block | `sf-file-upload` |
| Parts | `sf-file-upload-block`, `sf-file-upload-block-text`, `sf-file-upload-bottom`, `sf-file-upload-drag`, `sf-file-upload-error`, `sf-file-upload-error--size-1/2`, `sf-file-upload-error--size-2`, `sf-file-upload-files`, `sf-file-upload-item`, `sf-file-upload-label`, `sf-file-upload-label--size-1`, `sf-file-upload-label--size-1/2`, `sf-file-upload-label--size-1/3`, `sf-file-upload-label--size-2`, `sf-file-upload-label--size-3`, `sf-file-upload-link`, `sf-file-upload-message`, `sf-file-upload-status`, `sf-file-upload-text` |
| Sizes | `sf-file-upload--size-1`, `sf-file-upload--size-1/2`, `sf-file-upload--size-1/3`, `sf-file-upload--size-2`, `sf-file-upload--size-3` |

**`sf-upload-progress`**

| Role | Classes |
| :--- | :--- |
| Block | `sf-upload-progress` |
| Parts | `sf-upload-progress-content`, `sf-upload-progress-left`, `sf-upload-progress-mark`, `sf-upload-progress-name`, `sf-upload-progress-repeat`, `sf-upload-progress-text`, `sf-upload-progress-top` |
| Modifiers | `sf-upload-progress--done`, `sf-upload-progress--error`, `sf-upload-progress--process`, `sf-upload-progress--ready` |
| Sizes | `sf-upload-progress--size-1`, `sf-upload-progress--size-1/2`, `sf-upload-progress--size-2` |

The classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

Use these stable variables to customize the component. As with attributes, renaming or removing one requires advance notice in the change log. The Framework leaves these variables unset. Set them on the component (`.sf-file-upload`) or any ancestor. They affect the resting appearance. Hover, focus, pressed, disabled, and error styles take precedence so each state remains visible.

| Variable | Controls | Default |
| :--- | :--- | :--- |
| `--sf-file-upload-background-color` | Zone fill at rest. Hover, focus, drag-over, and disabled states use their own fills. | `var(--sf-transparent)` |
| `--sf-file-upload-border-color` | Zone border at rest. | `var(--sf-outline)` |
| `--sf-file-upload-radius` | Zone corner radius. Individual corner overrides still take precedence. | `var(--sf-radius--surface)` |
| `--sf-file-upload-link-color` | Color of the text that opens the file picker. | `var(--sf-primary)` |
| `--sf-file-upload-text-color` | Color of the text after the link. | `var(--sf-on-surface-variant)` |
| `--sf-file-upload-dragged-over-background-color` | Zone fill while files are dragged over it. | `var(--sf-primary-state-select)` |
| `--sf-file-upload-dragged-over-border-color` | Zone border while files are dragged over it. | `var(--sf-primary-outline)` |

```css
.sf-file-upload {
  --sf-file-upload-radius: 0;
}
```

### Internals

The remaining variables are internal. Modifiers set them and component parts read them. Their names and behavior can change in any release, so avoid setting them in project code. Defaults come from the base block rules (`.sf-file-upload`, `.sf-upload-progress`). Where no default is listed, only modifiers set the value.

| Variable | Default | Sets |
| :--- | :--- | :--- |
| `--sf-file-upload--background-color` | `var(--sf-file-upload-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-file-upload--border-color` | `var(--sf-file-upload-border-color, var(--sf-outline))` | `border-color` |
| `--sf-file-upload--gap` | unset; modifiers set it, for example `.sf-file-upload--size-1`: `var(--sf-space-1/3)` | `gap` |
| `--sf-file-upload--padding-bottom` | unset; modifiers set it, for example `.sf-file-upload--size-1`: `var(--sf-space-1)` | `padding-bottom` |
| `--sf-file-upload--padding-inline-end` | unset; modifiers set it, for example `.sf-file-upload--size-1`: `var(--sf-space-3)` | `padding-inline-end` |
| `--sf-file-upload--padding-inline-start` | unset; modifiers set it, for example `.sf-file-upload--size-1`: `var(--sf-space-3)` | `padding-inline-start` |
| `--sf-file-upload--padding-top` | unset; modifiers set it, for example `.sf-file-upload--size-1`: `var(--sf-space-1)` | `padding-top` |
| `--sf-file-upload-block--background-color` | unset; modifiers set it, for example `.sf-file-upload .sf-file-upload-block`: `transparent` | `background-color` |
| `--sf-file-upload-block--gap` | unset; modifiers set it, for example `.sf-file-upload .sf-file-upload-block`: `var(--sf-space-1/4)` | `gap` |
| `--sf-file-upload-block-text--color` | unset; modifiers set it, for example `.sf-file-upload .sf-file-upload-block-text`: `var(--sf-file-upload-text-color, var(--sf-on-surface-variant))` | `color` |
| `--sf-file-upload-block-text--font-family` | unset; modifiers set it, for example `.sf-file-upload .sf-file-upload-block-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-upload-block-text--font-size` | unset; modifiers set it, for example `.sf-file-upload--size-1 .sf-file-upload-block-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-upload-block-text--font-weight` | unset; modifiers set it, for example `.sf-file-upload .sf-file-upload-block-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-upload-block-text--line-height` | unset; modifiers set it, for example `.sf-file-upload--size-1 .sf-file-upload-block-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-file-upload-bottom--background-color` | unset; modifiers set it, for example `.sf-file-upload .sf-file-upload-bottom`: `transparent` | `background-color` |
| `--sf-file-upload-bottom--gap` | unset; modifiers set it, for example `.sf-file-upload .sf-file-upload-bottom`: `var(--sf-space-1/4)` | `gap` |
| `--sf-file-upload-label--font-size` | unset; modifiers set it, for example `.sf-file-upload-label--size-1/3`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-file-upload-label--line-height` | unset; modifiers set it, for example `.sf-file-upload-label--size-1/3`: `var(--sf-text-height-1/3)` | `line-height`, `height`, `block-size` |
| `--sf-file-upload-link--color` | unset; modifiers set it, for example `.sf-file-upload .sf-file-upload-link`: `var(--sf-file-upload-link-color, var(--sf-primary))` | `color` |
| `--sf-file-upload-link--font-family` | unset; modifiers set it, for example `.sf-file-upload .sf-file-upload-link`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-upload-link--font-size` | unset; modifiers set it, for example `.sf-file-upload--size-1 .sf-file-upload-link`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-upload-link--font-weight` | unset; modifiers set it, for example `.sf-file-upload .sf-file-upload-link`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-file-upload-link--line-height` | unset; modifiers set it, for example `.sf-file-upload--size-1 .sf-file-upload-link`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-file-upload-link--margin-bottom` | unset; modifiers set it, for example `.sf-file-upload .sf-file-upload-link`: `var(--sf-text--margin)` | `margin-bottom` |
| `--sf-file-upload-message--color` | unset; modifiers set it, for example `.sf-file-upload-message`: `var(--sf-error)` | `color` |
| `--sf-file-upload-message--font-size` | unset; modifiers set it, for example `.sf-file-upload-message`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-file-upload-message--line-height` | unset; modifiers set it, for example `.sf-file-upload-message`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-file-upload-text--color` | unset; modifiers set it, for example `.sf-file-upload .sf-file-upload-text`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-file-upload-text--font-family` | unset; modifiers set it, for example `.sf-file-upload .sf-file-upload-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-upload-text--font-size` | unset; modifiers set it, for example `.sf-file-upload--size-1 .sf-file-upload-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-upload-text--font-weight` | unset; modifiers set it, for example `.sf-file-upload .sf-file-upload-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-upload-text--line-height` | unset; modifiers set it, for example `.sf-file-upload--size-1 .sf-file-upload-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-upload-progress--gap` | unset; modifiers set it, for example `.sf-upload-progress--size-1`: `var(--sf-space-1/2)` | `gap`, `--sf-upload-progress-top--gap` |
| `--sf-upload-progress-content--background-color` | unset; modifiers set it, for example `.sf-upload-progress .sf-upload-progress-content`: `transparent` | `background-color` |
| `--sf-upload-progress-content--gap` | unset; modifiers set it, for example `.sf-upload-progress--size-1 .sf-upload-progress-content`: `var(--sf-space-1/4)` | `gap` |
| `--sf-upload-progress-left--background-color` | unset; modifiers set it, for example `.sf-upload-progress .sf-upload-progress-left`: `transparent` | `background-color` |
| `--sf-upload-progress-name--color` | unset; modifiers set it, for example `.sf-upload-progress .sf-upload-progress-name`: `var(--sf-on-surface)` | `color` |
| `--sf-upload-progress-name--font-family` | unset; modifiers set it, for example `.sf-upload-progress .sf-upload-progress-name`: `var(--sf-text--family)` | `font-family` |
| `--sf-upload-progress-name--font-size` | unset; modifiers set it, for example `.sf-upload-progress--size-1 .sf-upload-progress-name`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-upload-progress-name--font-weight` | unset; modifiers set it, for example `.sf-upload-progress .sf-upload-progress-name`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-upload-progress-name--line-height` | unset; modifiers set it, for example `.sf-upload-progress--size-1 .sf-upload-progress-name`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-upload-progress-repeat--color` | unset; modifiers set it, for example `.sf-upload-progress--error .sf-upload-progress-repeat`: `var(--sf-on-surface)` | `color` |
| `--sf-upload-progress-repeat--font-family` | unset; modifiers set it, for example `.sf-upload-progress--error .sf-upload-progress-repeat`: `var(--sf-text--family)` | `font-family` |
| `--sf-upload-progress-repeat--font-size` | unset; modifiers set it, for example `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-upload-progress-repeat--font-weight` | unset; modifiers set it, for example `.sf-upload-progress--error .sf-upload-progress-repeat`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-upload-progress-repeat--inset` | unset; modifiers set it, for example `.sf-upload-progress .sf-upload-progress-repeat`: `max(var(--sf-upload-progress-repeat--padding-inline), var(--sf-focus--width))` | `max-width`, `max-inline-size`, `margin-left`, `margin-right`, `margin-inline`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-upload-progress-repeat--line-height` | unset; modifiers set it, for example `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-upload-progress-repeat--padding-block` | unset; modifiers set it, for example `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-upload-progress-repeat--padding-inline` | unset; modifiers set it, for example `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`: `var(--sf-ui-1--space-x)` | `--sf-upload-progress-repeat--inset` |
| `--sf-upload-progress-repeat--radius` | unset; modifiers set it, for example `.sf-upload-progress .sf-upload-progress-repeat`: `var(--sf-radius--ui)` | `border-radius` |
| `--sf-upload-progress-text--color` | unset; modifiers set it, for example `.sf-upload-progress--ready .sf-upload-progress-text`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-upload-progress-text--font-family` | unset; modifiers set it, for example `.sf-upload-progress .sf-upload-progress-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-upload-progress-text--font-size` | unset; modifiers set it, for example `.sf-upload-progress.sf-upload-progress--size-1 .sf-upload-progress-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-upload-progress-text--font-weight` | unset; modifiers set it, for example `.sf-upload-progress .sf-upload-progress-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-upload-progress-text--line-height` | unset; modifiers set it, for example `.sf-upload-progress.sf-upload-progress--size-1 .sf-upload-progress-text`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-upload-progress-top--background-color` | unset; modifiers set it, for example `.sf-upload-progress .sf-upload-progress-top`: `transparent` | `background-color` |
| `--sf-upload-progress-top--gap` | unset; modifiers set it, for example `.sf-upload-progress.sf-upload-progress--process.sf-upload-progress--size-1/2 .sf-upload-progress-top`: `var(--sf-space-1/3)` | `gap` |

## See also

- [Progress bar](/en/components/feedback/progress-bar/)
- [File upload smart component](/en/smart/forms/file-upload/)
