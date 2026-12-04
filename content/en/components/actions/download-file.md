---
title: "File download"
description: "Show the download icon, file name, and size in a single clickable row."
profile: reference
---

# File download

:badge[sf-download-file]{variant=outline scheme=on-surface size=1/2} :badge[1.7.3]{variant=outline scheme=on-surface size=1/2}

Present a file link as a single action with a download icon, name, and size. Use it for attachments, reports, and documents that readers save to their devices.

## Example

:::example {id="components/download-file/overview" label="File link"}
:::

## Markup

The example nests `sf-download-file__body` inside `a.sf-download-file`, then `sf-download-file__main` inside the body. The main area contains the `sf-download-file__icon` icon and `sf-download-file__text`. The text includes the `sf-download-file__name` file name and a `sf-download-file__meta` line with the `sf-download-file__type` and `sf-download-file__size`.

- The file type and size in `sf-download-file__meta` are visible but hidden from screen readers (`aria-hidden="true"`). For screen readers, `sf-download-file__said` inside the name spells them out, as in “, PDF, 2.4 megabytes.”
- Link to a ready file with an `<a>` element and a valid `href`. The `download` attribute sets the name of the saved file.
- If the application must prepare the file and there is no URL yet, use `<button type="button">`. The script emits an event, and the application starts preparing the file (see JavaScript below). Use a link once a URL is available.
- Provide the file size up front. If `sf-download-file__size` is empty, the script sends a `HEAD` request to `href` and reads `content-length`. For an external domain, this depends on its CORS settings.
- Mark the decorative icon with `aria-hidden="true"`.
- The `DownloadFile` class (see JavaScript below) builds the entire row, including the text for screen readers.

## Variants

### Size

Sizes `1/3`, `1/2`, `1`, `2`, and `3` scale padding, text, gaps, and icon together. Each row matches the height of a button of the same size: 28, 32, 40, 48, or 56 px on a wide screen. The default is size `1`. Match the surrounding text. Use `1/2` for a compact attachment list and `1` or `2` for a document card.

:::example {id="components/download-file/sizes" label="Download row sizes"}
:::

### Width

The row fits its text up to the width of its container. Add `sf-download-file--full-width` to fill the container. The file name wraps at spaces without truncation. The type and size move below the name when space runs out. On phones, they always appear below it.

:::example {id="components/download-file/width" label="Row width"}
:::

The [smart component](/en/smart/actions/download-file/) shows file preparation with a progress ring, an error with a Retry button, and a ready file next to the button.

## States

The background and border change color automatically on hover and press.

### Disabled

On a button, use the native `disabled` attribute. On a link, remove `href` and add the `disabled` class and `aria-disabled="true"`. The row appears gray and does nothing when activated. Set this state in the markup so that it works before the script loads. Never leave a working `href` on a disabled link.

:::example {id="components/download-file/disabled" label="Disabled"}
:::

### Focus

Tabbing to the row shows a `:focus-visible` ring. The example uses the `focus-visible` class, which CSS handles the same way as `:focus-visible`.

:::example {id="components/download-file/state-focus" label="Download row with focus"}
:::

## Accessibility

- The visible file name supplies the accessible name. If more detail is needed, use `aria-label` to include the name and format, as in “Download report, PDF, 2.4 MB.”
- Keep links and buttons native. Enter activates a link. Enter or Space activates a button.
- A link without `href` is outside the Tab order. Add explanatory text next to it if users need to know why the file is unavailable.
- If the application prepares the file on demand, announce progress and completion in a status region (`role="status"`).
- Text alignment follows the writing direction.

## JavaScript

On page load, the script binds existing `.sf-download-file` elements. Bind elements inserted later with `SF.DownloadFile.bind(element)`. Use `SF.DownloadFile.unbind(element)` to detach one row or `SF.DownloadFile.initAll(root)` to bind all rows inside `root` (defaults to the whole document). On activation, the row emits a bubbling `sf-download-file:click` event with these `detail` fields.

| Field | Value |
|:---|:---|
| `href` | File URL or an empty string |
| `fileName` | First available value from the `download` attribute, `data-file-name`, or file name text |
| `download` | Whether `download` is present or `data-download="true"` is set |

A link still follows its URL after the event. For a button with a URL in `href`, the script starts the download. A button without a URL only emits the event, leaving file preparation to the application. A disabled row emits no event.

:::example {id="components/download-file/action" label="Button that asks the application to prepare a file"}
:::

```js
document.addEventListener('sf-download-file:click', (event) => {
  console.log('File requested', event.detail.fileName);
});
```

The component registers the `DownloadFile` class, which builds a row from `fileName`, `fileSize`, `fileType` (visible and spoken file type, such as `PDF`), `href`, `download`, `disabled`, `size`, `icon`, `target`, and `fullWidth` (fill the container width). It creates a link when given a URL and a button when disabled or when no URL is available. `SF.Loader` is available when `window` fires `sf-loader-init`. Once the class is registered, `SF.Loader.ready('DownloadFile', callback)` passes it to the callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('DownloadFile', (DownloadFile) => {
  const file = new DownloadFile({
    param: {fileName: 'Q3_report.pdf', fileType: 'PDF', fileSize: '2.4 MB', href: '/files/report-q3.pdf', download: true},
  });
  document.querySelector('#attachments').append(file.render());
}));
```

## Classes

| Category | Classes |
|:---|:---|
| Block | `sf-download-file` |
| Parts | `sf-download-file__body`, `sf-download-file__end`, `sf-download-file__icon`, `sf-download-file__line`, `sf-download-file__live`, `sf-download-file__main`, `sf-download-file__meta`, `sf-download-file__name`, `sf-download-file__reason`, `sf-download-file__ring`, `sf-download-file__said`, `sf-download-file__size`, `sf-download-file__spinner`, `sf-download-file__stack`, `sf-download-file__stack--full-width`, `sf-download-file__status`, `sf-download-file__tab`, `sf-download-file__tab-words`, `sf-download-file__text`, `sf-download-file__tip`, `sf-download-file__type` |
| Modifiers | `sf-download-file--error`, `sf-download-file--full-width`, `sf-download-file--narrow`, `sf-download-file--offer`, `sf-download-file--preparing`, `sf-download-file--ready`, `sf-download-file--retry-icon` |
| Sizes | `sf-download-file--size-1/2`, `sf-download-file--size-1/3`, `sf-download-file--size-2`, `sf-download-file--size-3` |

The classes and variables come from the release CSS and are updated with each release.

The [smart component](/en/smart/actions/download-file/) manages its own preparation and error states, including `--preparing`, `--offer`, `--ready`, `--error`, `--retry-icon`, and `--narrow`, and the parts `__ring`, `__spinner`, `__stack`, `__status`, `__reason`, `__tip`, `__live`, and `__end`. Leave these to the component.

## Variables

### Customization

These public variables have stable names. Renaming or removing one follows the same change journal and advance notice process as an attribute. The Framework leaves them unset, so you can set them on the component (`.sf-download-file`) or an ancestor. They control the resting appearance. Hover, focus, pressed, disabled, and error styles take precedence so each state remains visible.

| Variable | Controls | Default |
|:---|:---|:---|
| `--sf-file-download-background-color` | Resting card fill. Hover, pressed, and disabled states use their own fills. | `transparent` |
| `--sf-file-download-border-color` | Resting card border. Hover and disabled states use their own colors. | `var(--sf-outline-variant)` |
| `--sf-file-download-radius` | Corner radius of the card. | `var(--sf-radius--ui)` |
| `--sf-file-download-padding` | Space between the content and card border. Subtracting the border from the vertical size step and button side padding keeps the card as tall as a button of the same size. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)) calc(var(--sf-ui-1--space-x) - var(--sf-px))`, varies by size |
| `--sf-file-download-gap` | Gap between the icon and name and between the name and size. Matches the label padding on a button of the same size. | `var(--sf-ui-1--text-space-x)`, varies by size |
| `--sf-file-download-icon-size` | Download icon size. Matches the icon on a button of the same size (its text height). | `var(--sf-text-height-1)`, varies by size |
| `--sf-file-download-icon-color` | Download icon color. The disabled state uses its own color. | `var(--sf-primary)` |

```css
.sf-download-file {
  --sf-file-download-radius: 0;
}
```

### Internals

Modifiers set the remaining internal variables and the component’s parts read them. Their names and implementation can change in any release. Avoid setting them in your project. Defaults come from the base rules (`.sf-download-file`). Where no default is shown, only modifiers set the value.

| Variable | Default | Controls |
|:---|:---|:---|
| `--sf-download-file--accent` | `var(--sf-primary)` | `color` |
| `--sf-download-file--background-color` | `var(--sf-file-download-background-color, var(--sf-download-file-background-color, transparent))` | `background-color` |
| `--sf-download-file--border-color` | `var(--sf-file-download-border-color, var(--sf-download-file-border-color, var(--sf-outline-variant)))` | `border-color` |
| `--sf-download-file--border-width` | `var(--sf-px)` | `padding` |
| `--sf-download-file--end-inset` | `var(--sf-ui-1--space-y-tightness-low)` | `margin-top`, `margin-bottom`, `margin-block`, `margin-inline-start` |
| `--sf-download-file--error-gap` | `var(--sf-space-1/2)` | `grid-column-gap`, `-moz-column-gap`, `column-gap` |
| `--sf-download-file--error-padding` | `var(--sf-space-1/2)` | `padding` |
| `--sf-download-file--gap` | `var(--sf-ui-1--text-space-x)` | `gap`, `margin-inline-start` |
| `--sf-download-file--icon-size` | `var(--sf-text-height-1)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size`, `--sf-progress-ring--step-size`, `font-size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `margin-inline-start` |
| `--sf-download-file--note-height` | `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-download-file--note-size` | `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-download-file--padding-block` | `var(--sf-ui-1--space-y-tightness-default)` | `padding`, `margin-inline-start` |
| `--sf-download-file--padding-inline` | `var(--sf-ui-1--space-x)` | `padding`, `margin-inline-start` |
| `--sf-download-file--text-height` | `var(--sf-text-height-1)` | `line-height`, `--sf-download-file--icon-size` |
| `--sf-download-file--text-size` | `var(--sf-text-size-1)` | `font-size` |

## See also

- [File preview](/en/components/content/file-preview/)
- [File download smart component](/en/smart/actions/download-file/)
