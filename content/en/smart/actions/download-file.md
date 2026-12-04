---
title: "File download"
description: "Show a downloadable file’s name and size and announce when the user requests it."
---

# File download

:badge[sf-file-download]{variant=outline scheme=on-surface size=1/2} :badge[1.6.3]{variant=outline scheme=on-surface size=1/2}

The component shows a download icon and the file’s name, type, and size. With a URL, it acts as a link to the file. Without a URL, it acts as a button that asks the application to prepare the file.

For static markup without JavaScript, see the [class-based file download](/en/components/actions/download-file/).

## Example

Click the estimate CSV or logo SVG to download it in the browser. Clicking the reconciliation CSV asks the application to generate it and pass it to the browser when ready. The log below the example shows the events.

:::example {id="smart-components/download-file/overview" label="Attachments" preview=sandbox log_console=true log_open=false}
:::

For an existing file, provide a link with a URL, name, and size:

```html
<sf-file-download href="/files/smeta.csv"
  file-name="Estimate.csv" file-type="CSV" file-size="112 B"></sf-file-download>
```

## When to use it

- **The file already has a URL.** Set `href` to let the browser download it directly.
- **The application generates the file.** Omit `href`. Clicking emits a request for the file. See [Application-generated files](#application-generated-files).

## When to use another component

- **Action without a file:** use a regular [button](/en/smart/actions/buttons/).
- **Preview or manage a file:** use [File preview](/en/smart/content/file-preview/) for a thumbnail, removal, or replacement.
- **Choose and upload files:** use [File upload](/en/smart/forms/file-upload/).

## Common tasks

### File link

`href`, `target` • [reference](#attributes)

The link downloads the file in the same tab under the name in `file-name`. Set `target="_blank"` to open the file for viewing in a new tab. The link then shows a new-tab icon and screen readers announce “opens in a new tab.”

:::example {id="smart-components/download-file/link" label="Links" preview=sandbox}
:::

Always set `file-name` to the visible filename. Set `file-type` to a label such as “PDF” or “XLSX.” It appears before the size, as in “PDF · 2.4 MB.” Use `file-size` for the human-readable size alone, such as “2.4 MB.” If the size is missing, the component can request it once from the file URL. Supply a known size to avoid the request.

### Application-generated files

`sf-file-download-request`, `state` • [reference](#events)

Without `href`, a click emits an event and the application generates the requested report, export, or archive. Set `state="preparing"` to replace the icon with a spinner, display “Preparing file…,” and block repeated clicks. When the file is ready, set `file-size` and `href`, then restore `state="ready"` to download the requested file once.

:::example {id="smart-components/download-file/prepare" label="Export" preview=sandbox log_console=true log_open=false}
:::

```js
file.addEventListener('sf-file-download-request', async (event) => {
  if (file.getAttribute('href')) return;
  event.preventDefault();
  file.setAttribute('state', 'preparing');
  try {
    const {url, size} = await buildReport();
    file.setAttribute('file-size', size);
    file.setAttribute('href', url);
    file.setAttribute('state', 'ready');
  } catch {
    file.setAttribute('state', 'error');
  }
});
```

| `detail` field | Contents |
|:---|:---|
| `href` | File URL, or an empty string for a button without a URL |
| `fileName` | Filename |

#### Long-running preparation

`value`, `cancelable`, `sf-file-download-cancel` • [reference](#attributes)

For a long-running operation, report the percentage complete using `value` from 0 to 100. A progress ring replaces the icon and the text reads “Preparing… 45%.” Without `value`, the component displays a spinner and “Preparing file…”.

Set `cancelable` to show Cancel next to the row during preparation. Clicking it emits `sf-file-download-cancel`. The application stops the operation and the row immediately becomes ready again. If the application cancels the event, it must set `state="ready"` itself.

:::example {id="smart-components/download-file/progress" label="Long-running preparation" preview=sandbox log_console=true log_open=false}
:::

## Appearance

### Size

`size` • default `1` • [reference](#attributes)

Match the row to adjacent text and buttons. Each size has the same height as its corresponding button: 28, 32, 40, 48, or 56 px on wide screens. The example pairs each file with an icon button of the same size.

:::example {id="smart-components/download-file/sizes" label="Sizes" preview=inline}
:::

### Full width

`full-width` • [reference](#attributes)

By default the row fits its text up to the container width. Set `full-width` to fill the container so attachment rows form a column of equal width.

:::example {id="smart-components/download-file/full-width" label="Full width" preview=sandbox}
:::

### File type

`file-type` • [reference](#attributes)

Show a type label before the size to identify the format while keeping the download icon in place.

:::example {id="smart-components/download-file/icons" label="File type" preview=inline}
:::

## States

### Preparation and errors

`state`, `error-text` • default `state="ready"` • [reference](#attributes)

Show the preparing state while the application generates the file. If generation fails, the component displays “Couldn’t prepare the file” and a Retry button. Clicking Retry emits `sf-file-download-retry` so the application can try again. Use `error-text` to explain what happened and what to do next.

:::example {id="smart-components/download-file/states" label="States" preview=sandbox log_console=true log_open=false}
:::

### Disabled

`disabled` • [reference](#attributes)

A disabled file renders as a button without a URL, even when `href` is set. It emits no events.

:::example {id="smart-components/download-file/state-disabled" label="Disabled"}
:::

## Accessibility

The accessible name of the link or button includes the filename and size. An `aria-label` replaces the entire name, so include the filename, for example “Download quarterly report, PDF, 2.4 MB.”

The link or button takes one Tab stop. Enter activates a link. Enter or Space activates a button. Screen readers skip the icons.

A link with `target="_blank"` announces that it opens a new tab. The component sets `aria-busy` during preparation and shows errors below the file. Clicking alone produces no announcement.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Control size. Larger numbers produce larger controls. |
| `full-width` | boolean | false | — | Fill the container width. By default, the row fits its text up to the container width, as with full-width on sf-button. |
| `file-name` | string | empty | — | Visible filename and suggested download name. Defaults to the final URL segment or, if unavailable, “File” in the page language. |
| `file-size` | string | empty | — | Human-readable size in the page’s units, for example “2.4 MB.” Screen readers announce the full unit (“2.4 megabytes”). With a same-origin href and an omitted size, the component makes one HEAD request and formats the result in the page language. Supply the size for other origins, data: URLs, or blob: URLs, which are never queried. |
| `file-type` | string | empty | — | File type label such as PDF or XLSX, shown before the size (“PDF · 2.4 MB”). Keep the type out of file-size. |
| `href` | string | empty | — | File URL. |
| `download` | boolean | false | — | Retained for compatibility. Downloads use the same tab whether or not this attribute is present. Only target="_blank" opens a new tab. |
| `disabled` | boolean | false | — | Disable the button or link. |
| `state` | string | `ready` | `ready`, `preparing`, `error` | ready: the file is available. preparing: the application is generating the file. A spinner or a progress ring (with value) replaces the icon, aria-busy is set, activation is blocked, and “Preparing file…” or “Preparing… 45%” appears. Cancel appears while cancellation is available. Preparation start and completion are announced. When the application restores ready with href, the requested file downloads automatically if it is ready within 10 seconds and the page is visible. Otherwise the row shows “Ready” and offers Download. error: show an error icon, text, and Retry in one grid. Align the icon with the first line of the filename, which wraps to at most two lines. The tooltip and accessible name include the full filename. Inside the border below the name, show “Couldn’t prepare” and error-text one size step smaller. Retry sits at the end of the first line, moves below the text in columns narrower than 360 px or when the name would have room for fewer than 16 characters, and becomes an icon with an accessible name and tooltip if the label still does not fit. Errors are announced immediately. |
| `error-text` | string | empty | — | Explain why preparation failed and what happens next. This is the final line inside the error row, one size step smaller than the filename, for example “The server did not respond. The file will be generated again.” |
| `target` | string | empty | — | Where the link opens. The empty default downloads in the same tab. _blank opens a preview in a new tab, shows a new-tab icon, and announces “opens in a new tab.” |
| `value` | number | — | 0 to 100 | Percentage complete during preparation, bounded to 0–100. Replaces the icon with a ring and displays progress such as “Preparing… 45%.” Without a value, shows a spinner and “Preparing file…”. |
| `cancelable` | boolean | false | — | Show Cancel beside the row during preparation. Activation emits a cancelable cancel event. Unless the handler cancels the event, the row returns to ready, as with cancellation in sf-progress-run. |
| `aria-label` | string | empty | — | Accessible name of the link or button, replacing the filename and size. Include the filename. |

#### Common to all components

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Name of the rendering template. `default` selects the built-in template. |
| `root-class` | string | empty | — | Custom CSS classes for the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a matching camelCase property on the element. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

No public methods.

### Events

Events fire on the element and bubble. Event names use verbs from the [shared vocabulary](/en/guide/smart-components/names/). See the [base interface](/en/guide/smart-components/model/#base-interface) for inherited events.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-file-download-request` | `{ href: string, fileName: string, download: boolean }` | The user requested the file (sf-file-download-request). Cancel the event to take over the download. Set state="preparing" during generation, update value as work progresses, then set ready with href or set error. The previous event name sf-file-download-download works until 2027-01-01. |
| `sf-file-download-retry` | `{ href: string, fileName: string }` | The user clicked Retry after preparation failed. Generate the file again and set the state. Once ready, the file downloads as it would after the initial click. |
| `sf-file-download-cancel` | `{ href: string, fileName: string }` | The user clicked Cancel during preparation. Stop the operation. The event is cancelable. Unless the handler cancels it, the row immediately returns to ready. A handler that cancels it must set ready itself. Cancellation is announced in either case. |

### Variables

Public variable names are stable. Set their values on the element or any ancestor.

| Variable | Purpose |
|:---|:---|
| `--sf-file-download-background-color` | Default fill. Hover, pressed, and disabled states use their own fills. |
| `--sf-file-download-border-color` | Default border color. |
| `--sf-file-download-radius` | Corner radius. |
| `--sf-file-download-padding` | Padding. |
| `--sf-file-download-gap` | Gap between the icon, filename, and size. |
| `--sf-file-download-icon-size` | Icon size. |
| `--sf-file-download-icon-color` | Icon color. |

### About the component

| | |
|:---|:---|
| Tag | `<sf-file-download>`, contract `smart.file-download` version `1.6.3` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. The component may change in future releases. Its behavior is documented and tested in its own scenario. Product integration has yet to be verified. |
| Before the code loads | No placeholder. See [Layout before the code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a link. Provide a label or `aria-label` where possible. Keyboard controls: `Tab`, `Enter`, and `Space`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/file-download` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-file-download` |

## See also

- [Buttons](/en/smart/actions/buttons/) for an action without a file.
- [Class-based file download](/en/components/actions/download-file/) for the same control in static markup.