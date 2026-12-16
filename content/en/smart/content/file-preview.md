---
title: "File preview"
description: "Show a selected or attached file in a row with its name, size, preview, and download and remove actions."
---

# File preview

:badge[sf-file-preview]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

A file preview displays a file that has already been selected or attached. It shows an icon or thumbnail, the name and size, and download and remove buttons. Use [file upload](/en/smart/forms/file-upload/) to choose and upload files.

The element uses [file preview classes](/en/components/content/file-preview/), which also work in static markup without JavaScript.

## Example

:::example {id="smart-components/file-preview/overview" label="Files in a list" preview=sandbox log="sf-file-preview-download sf-file-preview-detach" log_console=true log_open=false}
:::

## Markup

Give the row a filename and size:

```html
<sf-file-preview file-name="Quarterly report.pdf" file-size="1.2 MB"></sf-file-preview>
```

`file-name` is the visible name. Supply `file-size` as formatted text (“1.2 MB”). The component does not calculate it. `href` is the download URL. The leading area displays the `icon` (default `description`) or a thumbnail.

## Variants

### Thumbnail

`kind`, `mime-type`, `image-url` • [reference](#attributes)

`kind` selects the leading visual:

- `auto` shows a thumbnail if `mime-type` begins with `image/` or if the source (`image-url`, then `href`, then the filename) ends in an image extension. Otherwise it shows an icon.
- `image` always shows a thumbnail from `image-url`, falling back to `href`.
- `icon` always shows an icon.

For a URL without an extension, such as a `data:` or storage URL, set `kind="image"` explicitly.

:::example {id="smart-components/file-preview/thumbnail" label="Thumbnail"}
:::

### Surface

`surface` • [reference](#attributes)

`surface` adds a background for a standalone file row.

:::example {id="smart-components/file-preview/surface" label="Surface"}
:::

### Actions

`download-action`, `remove-action`, `actions` • [reference](#attributes)

Set `download-action="false"` or `remove-action="false"` to hide one button. `actions="false"` hides both.

:::example {id="smart-components/file-preview/actions" label="Actions"}
:::

### Compact

`compact` • [reference](#attributes)

`compact` shows only the leading visual at the list line height: an image or a tile with the file extension. Use it in a table cell.

:::example {id="smart-components/file-preview/compact" label="Compact preview"}
:::

## States

### Disabled

`disabled` • [reference](#attributes)

`disabled` disables the buttons.

:::example {id="smart-components/file-preview/state-disabled" label="Disabled file"}
:::

## Behavior

### Download and remove

Activating a button dispatches a bubbling, cancelable `sf-file-preview-download` or `sf-file-preview-detach` event. In `event.detail`:

| Field | Contents |
|:---|:---|
| `action` | `download` or `remove` |
| `value` | File data: `fileName`, `fileSize`, `icon`, `href`, `type`, `mimeType`, `imageUrl`, `target` |

If the download event is not canceled and `href` is present, the component follows the URL. With `download` (default), the browser saves the file under `file-name`. With `download="false"`, it opens the file in `target` (default `_blank`). Removal is a request. The application removes the row after confirmation.

```js
const file = document.querySelector('sf-file-preview');
file.onRemove(async (event) => {
  if (await api.deleteAttachment(event.detail.value.href)) file.remove();
});
file.onDownload((event) => {
  event.preventDefault();
  api.downloadAttachment(event.detail.value);
});
```

The example simulates a server confirming removal after half a second. The row disappears only then. The page intercepts the download request and displays the filename.

:::example {id="smart-components/file-preview/remove" label="Remove after server confirmation" preview=sandbox log="sf-file-preview-download sf-file-preview-detach" log_open=true}
:::

### File data

`getValue()` returns the same file data as `event.detail.value`.

## Accessibility

- When a row has buttons, it is a group (`role="group"`) named by the filename. `aria-label` overrides the name.
- The default button names are localized (“Download file” and “Remove file” in English). In a list, set `download-label` and `remove-label` to include each filename, as in the example.
- The icon and thumbnail are decorative. Visible text names the file.
- After removing a row, move focus to a neighboring file or to the file picker. The removed button cannot retain focus.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `file-name` | string | `File` | — | The file's name, shown as the title of the row and used as its accessible name and as the download's file name. |
| `file-size` | string | empty | — | Supply a byte count such as 2457600 for localized formatting with the core file size formatter (“2.3 MB”) and a spoken unit (“2.3 megabytes”). A preformatted string such as “12 KB” displays as supplied. |
| `file-date` | string | empty | — | File date if known to the page. Accepts ISO 8601, a date such as 2026-11-12, or a timestamp. Displays after type and size in the page language, for example “Nov 12,” including the year if different from the current year (C149 (7)). Empty omits the date. |
| `icon` | string | `description` | — | The glyph in the holder when no picture is shown (a Material Symbols name). Unset: the glyph of the file's type -- from mime-type, else from the name's extension (PDF, a sheet, slides, an archive, ... each its own; decision C81), else description. |
| `href` | string | empty | — | The file's address: the name is a link to it (decision C51; it downloads in the same tab, or opens in target when download is false) and the download action fetches it. Empty: the name is text and the download action does nothing. |
| `kind` | string | `auto` | `auto`, `icon`, `image` | What the preview shows: an icon, the image itself, or whichever suits the file. |
| `mime-type` | string | empty | — | The file's MIME type, which helps kind="auto" tell an image from another file. |
| `image-url` | string | empty | — | A picture for the holder, for any file (decision C149 (4)): a photo's thumbnail, a PDF's first page or a video's frame the server made; the component never draws a PDF itself. Over the picture of a file that is not an image the type stands in a corner badge; a video adds the play sign and its duration. Empty: an image shows its own href. |
| `duration` | string | empty | — | A video's length: seconds (84), drawn as 1:24 in the picture's corner badge beside the play sign, or text as written (decision C149 (4)). |
| `surface` | boolean | no | — | Draws the row on a fill, as a block of its own: the size 3 control height around the holder (56 on a desktop, 52 on a phone). |
| `appearance` | string | `row` | `row`, `chip`, `tile` | Appearance (C149 (1)). The standard reserves `view`, so this axis is named `appearance`, as with `inline \| card \| window` in sf-confirm. `row` uses a 48 px preview, a two-line filename, type · size · date beneath it, and trailing actions for records or lists. `chip` is a message attachment 48 px tall, up to `--sf-f8` (288 px) wide, with a 32 px preview, one-line name, type · size, and only a close button. `tile` is a media library tile with a 4:3 image above a one-line filename and details beside the buttons. `compact` remains a table cell tile. |
| `download` | boolean | yes | — | true (the default): the download action saves the file under file-name, in the same tab. false: it opens the file instead, in target -- the same tab unless a target is given (C25). |
| `target` | string | empty | — | Where an opened file goes when download is false and where the name link goes: empty (the default) is the same tab, as C25 asks for a file link; _blank opens a new tab and the action shows the new-tab sign. |
| `actions` | boolean | yes | — | Shows the action buttons at the row's end (download and remove, as download-action and remove-action allow). |
| `download-action` | boolean | yes | — | Shows the download action among the actions. |
| `remove-action` | boolean | yes | — | Show a remove action that requests detachment through `detach`. The close button (“Remove &lt;name>”) immediately removes an attachment from a draft or form field. The page offers Undo in its notification (C25). With `stored`, a trash button (“Delete &lt;name>”) asks for confirmation first (C149 (8)). |
| `stored` | boolean | no | — | For a stored media file, the trash button asks “Delete &lt;name>?” inline using sf-confirm with a destructive confirmation. Only confirmation requests deletion (`detach` with `action` set to `delete`). Otherwise a close button removes the file immediately (C149 (8), C25). |
| `disabled` | boolean | no | — | Makes the row unavailable: the actions do nothing and the row takes the disabled look. |
| `state` | string | `ready` | `ready`, `uploading`, `error` | File state follows the upload core (C81). `ready` displays a linked filename with size below it, download, and remove. `uploading` displays the filename as text, a progress bar with a trailing percentage (`value`, or indeterminate if absent), and `aria-busy`. Remove remains available for host cancellation. Download is hidden. `error` displays the name, “Upload failed” and `error-text` in the error color, remove, and a “Retry” button (`retry` event) sized like adjacent buttons. Below container size g2, retry uses an icon named “Retry &lt;name>” with a “Retry” tooltip (C260). |
| `value` | number | — | 0 to 100 | While uploading: the share sent, per cent (0 to 100, clamped), drawn by the bar and its per cent. Absent: the bar runs without a share. |
| `error-text` | string | empty | — | Reason for failure, shown after “Upload failed:” in an error row. |
| `download-label` | string | — | — | Empty uses a localized label with the filename, such as “Download Report.pdf.” |
| `remove-label` | string | — | — | Empty uses a localized label with the filename: “Remove Report.pdf” for an attachment or “Delete Report.pdf” for a stored file (C51, C149 (8)). |
| `compact` | boolean | no | — | Only the leading visual, as tall as a list row's line: the image, or the file's extension in a tile. For a file in a table cell. |
| `aria-label` | string | empty | — | Empty: the text of the page's language ("File" in English). |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Name of the rendering template. `default` selects the built-in template. |
| `root-class` | string | empty | — | Custom CSS classes for the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a corresponding element property in camelCase. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Behavior |
|:---|:---|:---|
| `getValue()` | object | Return the current file identity and presentation value. |
| `setOpen()` | object | Legacy compatibility toggle; actions remain visible. |
| `toggleOpen()` | object | Legacy compatibility toggle; actions remain visible. |
| `onDownload()` | object | Register a download-event listener. |
| `onRemove()` | object | Register a remove-event listener. |

### Events

Events fire on the element and bubble. Their names use the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for events shared by all components.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-file-preview-download` | `{ id: string, action: string, value: object }` | — |
| `sf-file-preview-detach` | `{ id: string, action: string, value: object }` | — |
| `sf-file-preview-retry` | `{ id: string, action: string, value: object }` | The user activated Retry in a failed row. The application uploads the file again and sets its state. |

### About this component

| | |
|:---|:---|
| Tag | `<sf-file-preview>`, contract `smart.file-preview`, version `1.6.1` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Documented and tested in its own scenario. Product verification is pending, and future releases may change the component. |
| Before the code loads | While the code loads, a block skeleton occupies the component’s space. The server sets `data-sf-skeleton="block"`. See [Layout before the code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a group. Provide a label or `aria-label`. Keyboard: `Tab`, `Enter`, `Space`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/file-preview` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-file-preview` |

## See also

- [Class-based file preview](/en/components/content/file-preview/) — the same row in static markup.
- [File upload](/en/smart/forms/file-upload/) — select and upload files.
