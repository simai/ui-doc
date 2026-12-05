---
title: "File upload"
description: "Select or drop files and display their upload progress and errors in a list."
---

# File upload

:badge[sf-file-upload]{variant=outline scheme=on-surface size=1/2} :badge[1.6.5]{variant=outline scheme=on-surface size=1/2}

The file upload control accepts files from the system picker or by drag and drop. It lists the selected files with their progress and transfer state. The application uploads and validates the files.

For the class-based equivalent, see [File upload](/en/components/forms/file-upload/). The `<sf-file-upload>` element builds its markup from attributes.

## Example

:::example {id="smart-components/file-upload/overview" label="Result" preview=sandbox log="change sf-file-upload-attach sf-file-upload-attached sf-file-upload-detach sf-file-upload-rejected sf-file-upload-retry sf-file-upload-completed sf-file-upload-failed sf-file-upload-cancelled sf-file-upload-finished" log_console=true log_open=false}
:::

## Markup

Give the zone an accessible name that describes the action.

```html
<sf-file-upload aria-label="Choose documents"></sf-file-upload>
```

The prompt alone does not provide an accessible name. Always supply `aria-label`. If text attributes are omitted, the component displays the prompt in the page language.

## Variants

### Size

`size` • default `1` • [Reference](#attributes)

Set `size` to `1/2`, `1`, or `2`. The zone and its file rows scale together.

:::example {id="components/file-upload/smart-sizes" label="Sizes 1/2, 1, and 2"}
:::

### Drop zone contents

`link-text`, `text`, `supporting-text` • [Reference](#attributes)

`link-text` supplies the link text, such as “Choose a file.” `text` supplies the words **after** the link, such as “or drag it here.” `text` alone does not replace `link-text`: a full sentence there would appear alongside the link text. `supporting-text` is the line below the prompt. When omitted, the component displays `formats`. Without `formats`, it builds a list from `accept`. With neither, it omits the formats line because it cannot infer acceptable files. `icon` changes the zone’s icon. The neutral default is `upload_file`.

:::example {id="smart-components/file-upload/composition" label="Drop zone contents"}
:::

### Single or multiple files

`accept`, `multiple` • [Reference](#attributes)

The system picker uses `accept` to filter file types. The field applies the same filter to dropped files and reports rejected files through `sf-file-upload-rejected`. Validate file size and content in the application and on the server. With `multiple`, subsequent selections add files to the list and skip duplicates. In single-file mode, an accepted file replaces the previous one.

:::example {id="components/file-upload/smart-selection" label="PDF and Word"}
:::

### Limits

`max-files`, `max-size`, `max-total-size`, `required` • [Reference](#attributes)

`max-files` sets the maximum file count, `max-size` the maximum individual size, and `max-total-size` the maximum total size. Sizes are in bytes, with `0` meaning unlimited. Rejected files are omitted and the reason appears below the field. `required` prevents submission without a file, with a message such as “Add a file” or, with `multiple`, “Add at least one file.” State the limits in the field text before users choose files.

:::example {id="smart-components/file-upload/limits" label="Up to three files, 5 MB each" log="sf-file-upload-rejected" log_open=false}
:::

### Styling

`root-class` adds SIMAI Framework surface, spacing, and radius utilities to the zone without custom styles.

:::example {id="components/file-upload/smart-customization" label="Styling"}
:::

## States

The application sets each list item’s `state` through `setItems()`.

### Uploading

`state: 'process'` shows a progress bar. `progress` from 0 to 100 displays as supplied.

:::example {id="smart-components/file-upload/state-process" label="File uploading"}
:::

### Uploaded

`state: 'done'` shows a completion check mark.

:::example {id="smart-components/file-upload/state-done" label="Uploaded file"}
:::

### Error

`state: 'error'` shows the reason on its own error-colored line, using “Upload failed” and `errorMessage`. The Retry button’s name includes the file name.

:::example {id="smart-components/file-upload/state-error" label="Upload error"}
:::

### Disabled

`disabled` • [Reference](#attributes)

`disabled` disables the picker and drag and drop, removes the zone from the `Tab` order, and disables row buttons while preserving the list.

:::example {id="components/file-upload/smart-disabled" label="Disabled drop zone"}
:::

## Behavior

### Transfer and file states

A user selection dispatches `sf-file-upload-attach` with `event.detail.files`, the array of list items, and `event.detail.source`, which is `input` for the picker or `drop` for a drop. Each item contains the selected `File` object in `file`, row text in `name` and `fileSize`, `progress` from 0 to 100, and `state` (`process`, `done`, or `error`). `getItems()` returns the current list. The native `change` event bubbles only for the system picker. Listen for `sf-file-upload-attach` to cover both selection paths.

The application updates transfer progress with `setItems()`. For an error, set `state: 'error'` and supply the reason in `errorMessage`. A transition to `done` dispatches `sf-file-upload-completed`, and a transition to `error` dispatches `sf-file-upload-failed`. When all files reach `done`, `sf-file-upload-finished` fires. Events are derived by comparing with the previous list, so pass new objects to `setItems()` rather than mutating the previous objects.

:::example {id="components/file-upload/smart-states" label="Three uploads in progress"}
:::

### List item

Each list item is a plain object. `getItems()` returns these objects, `setItems()` accepts them, and each event includes the item in `event.detail.item`, its `index`, and the full list in `items`. The component builds items in this shape from user selections and keeps the `File` object on each.

| Key | Value |
| :--- | :--- |
| `id` | Stable item identifier across `setItems()` calls. It lets the component detect transitions and dispatch `sf-file-upload-failed`, `sf-file-upload-completed`, and `sf-file-upload-finished`. For a selected file this is `<name>-<size>-<lastModified>`. Without `id`, the component identifies the item by its file or by name and position. |
| `name` (or `fileName`) | File name in the row. If neither name is supplied, the row displays `File`. |
| `fileSize` (or `sizeText`) | Formatted size such as “348 KB” for an item with neither `File` nor a byte size in `size`. The row formats byte values from `File` or `size` using the page language and units. |
| `progress` | From 0 to 100. Fractions are retained and out-of-range values are clamped. `null` means the fraction is unknown, so the bar runs without a number. Reaching 100 does not move the item to `done`. |
| `state` (or `status`) | `ready` means selected but not uploaded, with no bar. `process` shows a progress bar, `done` a completion mark, and `error` an error reason and retry button. Selected or dropped files start in `ready`. The application or `uploader` moves them to `process`. |
| `errorMessage` (or `error`) | Reason an item in `error` failed. Shown on its own error-colored line after “Upload failed.” |
| `retryText` | Retry button label for a class-based row. The smart row uses “Retry” and the file name. |
| `icon` | Icon for a class-based row. A smart row obtains the file type icon from `sf-file-preview`. |
| `imageUrl` | Preview for any file, such as a thumbnail, video frame, or PDF page. Selected photos provide their own previews even without this field. |
| `stored` | `true` means the file has already been saved. Removing it deletes the saved file, so the Delete button, named for the file, asks for confirmation. |
| `href` | URL of the uploaded file (`done`). The name becomes a link and the row offers a download. |
| `file` | The `File` object for the application to upload. The component does not read its contents. |

Set `state` and `progress` explicitly on every item passed to `setItems()`. The application handles the transfer, progress, and server-side validation and updates `progress` and `state` through `setItems()` during its own request.

### Remove and retry

File row buttons remove an item from the list or retry a failed transfer. The component dispatches `sf-file-upload-detach` and `sf-file-upload-retry` with `detail.item`, `detail.index`, and `detail.items`. Retrying returns the file to `process` with zero progress. The application cancels or retries the actual request. `removeItem({index})` and `clear()` remove files programmatically without dispatching events.

### Subscribe before registration

`onFileAdd()` and other `on…()` methods are available after the Loader registers the element. Calling them on an unregistered `<sf-file-upload>` throws `… is not a function`. Either of the following approaches works:

```js
// 1. The event bubbles from the element without a method call.
upload.addEventListener('sf-file-upload-attached', (event) => add(event.detail.item));

// 2. Wait for registration before calling methods.
await customElements.whenDefined('sf-file-upload');
upload.onFileAdd((event) => add(event.detail.item));
```

`sf-file-upload-attached` fires for each added file and `sf-file-upload-attach` fires once for the entire selection. The corresponding method events are `sf-file-upload-attached`, `sf-file-upload-failed`, `sf-file-upload-completed`, `sf-file-upload-detach`, `sf-file-upload-retry`, and `sf-file-upload-finished`.

### Upload files

A field with a `name` contributes one entry per file to the form’s `FormData` under that name: a `File` for a local selection or an identifier for a stored file. Disabled and unnamed fields contribute no entries. To upload immediately after selection, provide an `uploader` function. This example expects a JSON response with an `id` field.

```js
const upload = document.querySelector('sf-file-upload');
await customElements.whenDefined('sf-file-upload');
upload.uploader = async (file, {signal}) => {
  const body = new FormData();
  body.append('file', file);
  const response = await fetch('/api/files', {method: 'POST', body, signal});
  if (!response.ok) throw new Error('The server rejected the file');
  const {id} = await response.json();
  return {value: id};
};
```

### Browser import without a server

Files are saved in IndexedDB. The component shows selection, validation, saving, and retry after an error for each file.

```js
const upload = document.querySelector('sf-file-upload');
const items = new Map(); // id → item

upload.addEventListener('sf-file-upload-attached', async (event) => {
  const item = {...event.detail.item};
  items.set(item.id, item);
  await store(item);
});

upload.addEventListener('sf-file-upload-retry', (event) => {
  const item = items.get(event.detail.item.id);
  if (item) store({...item, state: 'process', progress: 0});
});

async function store(item) {
  const next = {...item, state: 'process', progress: 10};
  items.set(item.id, next);
  upload.setItems([...items.values()]); // the progress bar updates
  try {
    if (item.file.size > 5 * 1024 * 1024) throw new Error('File exceeds 5 MB');
    await put(item.id, item.file); // write to IndexedDB
    items.set(item.id, {...next, state: 'done', progress: 100});
  } catch (error) {
    items.set(item.id, {...next, state: 'error', errorMessage: error.message});
  }
  upload.setItems([...items.values()]);
}
```

The reason in `errorMessage` appears below the file name, and the retry button names the file. Users can read what went wrong and choose Retry to upload the same file again.

The documentation frame has no IndexedDB access, so `put()` keeps files in memory. The rest works like the code above. Turn on “Storage full,” select a file, turn the switch off, and choose Retry.

:::example {id="smart-components/file-upload/browser-import" label="Import without a server" preview=sandbox log="sf-file-upload-attached sf-file-upload-retry sf-file-upload-detach" log_open=true}
:::

## Accessibility

- The zone is a button with one `Tab` stop. `Enter` or `Space` opens the system picker. Supply an `aria-label` describing the action, such as “Choose documents.” The prompt alone does not name the zone.
- Remove and Retry are native buttons with individual accessible names. They are disabled when the component is disabled.
- The system picker offers the same selection by keyboard as drag and drop.
- Announce completion in text, for example in a region with `aria-live`. Changing the row icon is not announced.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `name` | string | empty | — | The form name the files are submitted under: one entry per file -- the File of a chosen one, the stored id (value) of a sent one. |
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | The step of the field ladder, as sf-input's (1/3, 1/2, 1, 2, 3): the words of the area on the size's text, its padding and gap from the space ladder, the label, the help mark and the line of files left out a step below. A file's row keeps the file family's three sizes (1/2 under 1/3, 2 under 3). |
| `label` | string | empty | — | Visible label above the zone, one text size below the zone text. It names the zone unless the page supplies `aria-label`. With `required`, the label shows an asterisk in its own color. Empty omits the label row. |
| `help` | string | empty | — | Optional help text shown by an sf-help-mark after the label. Its size matches the label, one step below the zone text, and the label row keeps its height. The mark is named for its subject, such as “More about &lt;label>.” Omitted without help text or a label. |
| `icon` | string | `upload_file` | — | — |
| `link-text` | string | — | — | Empty: the text of the page's language ("Click to upload" in English). |
| `text` | string | — | — | — |
| `formats` | string | empty | — | Formats line shown under the action. When not set it is derived from accept, and is empty when neither is given: the component names no formats it cannot know. |
| `supporting-text` | string | empty | — | Supporting line; falls back to formats. |
| `accept` | string | empty | — | — |
| `multiple` | boolean | false | — | — |
| `max-size` | number | `0` | — | The largest file in bytes; 0 for none. A larger file is not added and is said under the area (reason size). |
| `min-size` | number | `0` | — | The smallest file in bytes; 0 for none (reason min-size). An empty file is never added (reason empty). |
| `max-files` | number | `0` | — | How many files a multiple area lists at most; 0 for none (reason count). A single area keeps one and replaces it. |
| `max-total-size` | number | `0` | — | The listed files together in bytes; 0 for none (reason total). |
| `disabled` | boolean | false | — | — |
| `required` | boolean | false | — | Require a file before submission. The browser points to the zone with the value-missing message “Add a file,” or “Add at least one file” for multiple selection. |
| `invalid` | boolean | false | — | The shown invalid state: the drop zone's dashed edge in the error role. |
| `error-message` | string | empty | — | The text shown under the control while it is invalid, in the error color: what is wrong, as every field of the family says it (sf-input, sf-input-choice); the native control is described by it. Nothing is drawn without invalid. |
| `aria-label` | string | empty | — | — |
| `items` | list | `[]` | — | The files and their uploads: a choice or a drop lists each file ready (chosen, not sent); the host, or the uploader, moves it to process with progress 0-100, then done or error. Each entry in process is a stream |
| `uploader` | object | `null` | — | The page's transfer, a property: async function (file, {signal, onProgress, item}) answering the stored value ({value, href} or an id). With it the component sends each listed file (ready, or retried) and moves the row itself: process with the share onProgress(done, total) reports, done with the value, error with the thrown error's message and reason. Remove aborts it through signal. Without it the host drives the rows through items and answers retry. |
| `value` | list | `[]` | — | The files the form gets, in the sf-input-image shape: {label, mime, size, file} for a chosen file sent with the form, {value, label, mime, size, href} for a stored one. Written, it lists stored files as done rows; the attribute takes the list as JSON or addresses separated by commas. |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `template` | string | `default` | — | Template variant name. |
| `root-class` | string | empty | — | Classes added to the root element the component draws. |
| `root-style` | string | empty | — | Inline style declarations set on the root element the component draws, custom properties included. |

Each attribute has a corresponding camelCase property on the element. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Behavior |
| :--- | :--- | :--- |
| `removeItem(args: object)` | object | Remove the item at this index from the list; an index outside the list does nothing. Returns the element. |
| `clear()` | object | Empty the list. Returns the element. |
| `getItems()` | array of objects | The listed files as item objects. |
| `setItems(items: array)` | object | Replace the list with these items (name, fileSize, state, progress, errorMessage). Returns the element. |
| `setState(state: object)` | object | Apply several inputs at once (size, icon, linkText, text, formats, supportingText, accept, multiple, disabled, items). Returns the element. |
| `onFileAdd(handler: function, options?: object)` | object | Listen for sf-file-upload-attached; handler receives the event. Returns the element. |
| `onFileError(handler: function, options?: object)` | object | Listen for sf-file-upload-failed; handler receives the event. Returns the element. |
| `onFileComplete(handler: function, options?: object)` | object | Listen for sf-file-upload-completed; handler receives the event. Returns the element. |
| `onFileRemove(handler: function, options?: object)` | object | Listen for sf-file-upload-detach; handler receives the event. Returns the element. |
| `onFileRetry(handler: function, options?: object)` | object | Listen for sf-file-upload-retry; handler receives the event. Returns the element. |
| `onComplete(handler: function, options?: object)` | object | Listen for sf-file-upload-finished; handler receives the event. Returns the element. |

### Events

Events fire on the element and bubble. The verbs in their names follow the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for events common to all base elements.

| Event | `detail` | When it fires |
| :--- | :--- | :--- |
| `change` | `{ files: array, source: "input" \| "drop" }` | Files were chosen: the native event from the inner file input for a pick, and a CustomEvent from the area for a drop (detail files and source 'drop'), so a form hears of both. |
| `sf-file-upload-attach` | `{ files: array, source: "input" \| "drop", multiple: boolean }` | Files were selected for upload. |
| `sf-file-upload-attached` | `{ id: any, item: object, index: number, items: array, source: string, multiple: boolean }` | A file entered the list. |
| `sf-file-upload-detach` | `{ id: any, item: object, index: number, items: array, action: "remove" \| "delete" }` | A file was removed from the list. |
| `sf-file-upload-rejected` | `{ files: array, rejected: array, accept: string, source: string }` | Files a choice or a drop left out, each with its reason and message: a type the accept list does not name (on a pick as on a drop), a second file on a single area, a file already listed. The same words show under the area. The legacy `sf-file-upload:reject` event carries the same detail until 2026-12-01. |
| `sf-file-upload-retry` | `{ id: any, item: object, index: number, items: array }` | A failed file was retried: the row is back in process with progress null (the bar runs without a number) until the transfer reports its share; the uploader sends the file again, a page without one answers this event. The legacy `sf-file-upload:retry` event carries the same detail until 2026-12-01. |
| `sf-file-upload-begun` | `{ id: any, item: object }` | An entry entered process -- chosen, dropped or retried: its upload stream began. |
| `sf-file-upload-chunk` | `{ id: any, done: number, total: number, item: object }` | The host moved an entry's progress while it is in process: {id, done, total} with total 100. |
| `sf-file-upload-completed` | `{ id: any, item: object, index: number, items: array }` | A file finished uploading. |
| `sf-file-upload-failed` | `{ id: any, item: object, index: number, items: array, reason: string, message: string }` | A file failed. |
| `sf-file-upload-cancelled` | `{ id: any, item: object }` | An entry left while in process -- removed by the person or by the host: its stream ended without completing. |
| `sf-file-upload-finished` | `{ items: array }` | Every file finished. |

### Component details

|  |  |
| :--- | :--- |
| Tag | `<sf-file-upload>`, contract `smart.file-upload` version `1.6.5` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Documented and tested in its own scenario. Product use has yet to be verified, and future releases may change its behavior. |
| Before code loads | A block skeleton reserves the component’s space while its code loads. The server writes `data-sf-skeleton="block"`. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a button. Provide a label or `aria-label`. Keyboard support: `Tab`, `Enter`, and `Space`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/file-upload` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-file-upload` |

## See also

- [Image field](/en/smart/forms/image-field/) for one image with a thumbnail.
- [Class-based file upload](/en/components/forms/file-upload/) for the same zone in static markup.
- Recipe: [File upload with progress](/en/recipes/progress/file-upload-progress/)
