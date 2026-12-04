---
title: "Image field"
description: "Select a single image with a thumbnail, file name, size, replacement, removal, and drag and drop."
---

# Image field

:badge[sf-input-image]{variant=outline scheme=on-surface size=1/2} :badge[1.10.7]{variant=outline scheme=on-surface size=1/2}

Use an image field for one logo, cover, product photo, or employee photo. It displays a thumbnail, file name, size, Replace and Remove buttons, and accepts files dropped or pasted into the field. Users can crop the displayed image, set a focal point, and supply a description. For multiple files, use [File upload](/en/smart/forms/file-upload/).

## Example

:::example {id="smart-components/image-field/overview" label="Logo with a thumbnail" preview=sandbox log="change sf-input-image-attach sf-input-image-detach sf-input-image-rejected" log_console=true log_open=false}
:::

## Markup

For minimal markup, supply `label`, `name`, and, for an existing image, `value`.

```html
<sf-input-image label="Logo" name="logo" value="/media/logo.svg"></sf-input-image>
```

- `value` describes an image as a `{value, label, mime, size, href}` file record. `value` is the application identifier, `label` is the file name (also the thumbnail’s `alt`), `mime` is the type, `size` is a size in bytes or formatted text, and `href` is the image URL. In an attribute, pass the object as JSON or supply the URL alone.
- A selected file is submitted with the form under `name` through the native file input.
- `accept` limits which files the picker offers and which the field accepts by drag and drop. The default is `image/*`.

## Variants

### Row or image preview

`layout` • default `row` • [Reference](#attributes)

`row` places the thumbnail, name, size, and buttons in one row for forms, settings, and narrow panels. `preview` shows a framed image with the same row below it, matching its width. Use this for a cover, avatar, logo, or product photo. The buttons stay outside the picture.

:::example {id="smart-components/image-field/layout" label="Row and framed image"}
:::

### Shape and frame

`shape`, `aspect`, `fit` • [Reference](#attributes)

`shape="circle"` makes the frame round for portraits. Use a square frame for objects. `aspect` sets its aspect ratio to `16/9`, `1/1`, or `1.91/1`. `fit="cover"` fills the frame. `fit="contain"` fits the entire image, useful for logos and products on white backgrounds. The image retains its proportions.

:::example {id="smart-components/image-field/shape" label="Round portrait and square product image"}
:::

### Size

`size` • default `1` • [Reference](#attributes)

Set `size` to a form field size: `1/2`, `1`, or `2`.

:::example {id="smart-components/image-field/sizes" label="Sizes 1/2, 1, and 2"}
:::

## States

### Empty

`empty-text` • [Reference](#attributes)

When there is no image, the field displays `empty-text` (“No image selected” by default) and a Choose button.

:::example {id="smart-components/image-field/empty" label="Empty cover field"}
:::

### Error

`invalid`, `error-message`, `required` • [Reference](#attributes)

`invalid` and `error-message` replace the hint with an error. `required` prevents submission without an image.

:::example {id="smart-components/image-field/state-error" label="Required field with an error"}
:::

### Disabled

`disabled` • [Reference](#attributes)

`disabled` displays the image with disabled buttons and rejects drops.

:::example {id="smart-components/image-field/state-disabled" label="Disabled field"}
:::

### Read-only

`readonly` • [Reference](#attributes)

`readonly` displays the image without buttons and rejects drops.

:::example {id="smart-components/image-field/state-readonly" label="Read-only field"}
:::

## Behavior

### Image sources

`sources`, `library-label` • default `device` • [Reference](#attributes)

`sources` lists the available sources: `device` for a device file, `library` for the page’s library, and `url` for an image URL. With one source, Choose and Replace go directly to it. With several, Replace opens a menu. Choosing the library dispatches `sf-input-image-library`. The page opens its library and supplies the selected image via `setValue()`. Customize the menu label with `library-label`.

Open the Replace menu and choose From site files. The log shows the event and the page supplies an image from its library.

:::example {id="smart-components/image-field/sources" label="Device, library, and URL" preview=sandbox log="change sf-input-image-library" log_console=true log_open=false}
:::

### Crop and focal point

`edit` • [Reference](#attributes)

`edit="crop,focus"` adds an Edit button. It opens a dialog above the page, full-screen on phones. Users can move and resize the crop frame and place a focal point on the part that should remain visible in any crop. Done writes `crop` and `focus` into the value. Cancel, `Escape`, and Close discard edits. The original is untouched. The consumer displaying the image applies the crop.

:::example {id="smart-components/image-field/edit" label="16:9 crop and focal point" preview=sandbox log="change" log_console=true log_open=false}
:::

### Image description

`alt` • default `none` • [Reference](#attributes)

`alt="field"` adds an Image description field and a Decorative checkbox for images that convey no information. With `alt="required"`, the form requires either a description or a decorative designation. The value includes `alt` and `decorative`.

:::example {id="smart-components/image-field/alt" label="Required description" preview=sandbox log="change" log_console=true log_open=false}
:::

### File validation

`accept`, `max-size`, `min-width`, `min-height` • [Reference](#attributes)

The field rejects unsupported types, files larger than `max-size` bytes, and images narrower than `min-width` or shorter than `min-height` pixels. It displays the reason below the field. `sf-input-image-rejected` lists rejected files with reasons: `type`, `size`, `min-width`, `min-height`, `empty`, `unreadable`, or `count` for extra files in a multi-file drop.

Drop a small image or document on the field. The log shows the rejection reason.

:::example {id="smart-components/image-field/checks" label="File type, size, and width" preview=sandbox log="sf-input-image-rejected" log_console=true log_open=false}
:::

### Upload and events

Without an uploader, the field reports the file via `sf-input-image-attach` with `file`. The application uploads it and sets the saved value with `setValue()`. Remove dispatches `sf-input-image-detach` with the previous value. Each change dispatches `input` and `change` with `value`, `file`, `source`, and `name`.

```js
const logo = document.querySelector('sf-input-image[name="logo"]');
logo.addEventListener('sf-input-image-attach', async (event) => {
  try {
    const stored = await upload(event.detail.file);
    logo.setValue(stored);
  } catch {
    logo.setError({message: 'Could not upload file'});
  }
});
```

### Uploader

`uploader` • [Reference](#attributes)

Set `uploader` to have the field manage the transfer. The function follows the [file upload](/en/smart/forms/file-upload/) contract: it receives the file, `signal`, and `onProgress`, and returns the saved value. During upload, the image shows a progress ring and Cancel, and the form cannot submit. On error, the field displays a message and Retry. Completion dispatches `change` with `source: "upload"`. Cancellation uses `source: "cancel"`.

Choose an image in the example. The simulated upload takes two seconds.

:::example {id="smart-components/image-field/upload" label="Upload with a progress ring" preview=sandbox log="change" log_console=true log_open=false}
:::

## Accessibility

- The field is a group named by `label`, defaulting to “Image.” Its hint or error provides the accessible description.
- Replace, Remove, and Choose are native buttons with accessible names that include the file name, such as “Replace image logo.png.”
- The crop editor is a dialog. Focus moves inside when opened and returns to Edit when closed. Arrow keys move the frame and focal point. `+` and `−` change the zoom. `Enter` applies the crop, and `Escape` cancels.
- The drop region is outside the focus order. Removing an image moves focus to Choose. A polite announcement reports selections, removals, and rejected files.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `name` | string | empty | — | The form name the chosen file is submitted under, by the platform file input inside. |
| `label` | string | empty | — | Label above the image and accessible name of the group. Defaults to “Image” when omitted. |
| `hint` | string | empty | — | Help text under the field; slot `hint` takes markup instead. |
| `help` | string | empty | — | Optional help text shown by an sf-help-mark after the label. Its size matches the label, one step below the value, without changing row height. The accessible name includes the subject, such as “More about &lt;label>.” Omitted without help text or a label. |
| `accept` | string | `image/*` | — | What the file dialog offers and a drop accepts: `.ext`, `type/*` or `type/sub`, comma separated. |
| `max-size` | number | `0` | — | The largest file in bytes; 0 for none. A larger file is not taken and is said under the field (reason size) -- the name sf-file-upload has. |
| `min-width` | number | `0` | — | The narrowest picture in pixels; 0 for none. The picture is read before it is taken, and a narrower one is said under the field (reason min-width). |
| `min-height` | number | `0` | — | The lowest picture in pixels; 0 for none (reason min-height). |
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | The step of the field ladder, as sf-input's (1/3, 1/2, 1, 2, 3): the row's inset the step's padding, the name on the step's text, the label, help mark, size line and message a step below, the thumbnail the control height one rung up (the size-3 control height at 2 and 3), the buttons a rung below the field. |
| `layout` | string | `row` | `row`, `preview` | row shows the thumbnail, name, size, and buttons on one line for forms, settings, and narrow panels. preview displays a framed image with the same row below, as wide as the image but wide enough for its name and buttons. Use for covers, avatars, logos, or product photos. Buttons stay outside the image. |
| `shape` | string | `square` | `square`, `circle` | The thumbnail's and the frame's shape: circle for a person, square for a thing. |
| `aspect` | string | empty | — | The preview frame's proportion and the editor's frame, “16/9”, “1/1”, “1.91/1”. Empty: a circle is 1/1, else the picture's own proportion (16/9 until it loads). |
| `fit` | string | `cover` | `cover`, `contain` | cover: the picture fills its box and the focal point stays in it (a photo, a cover); contain: the whole picture is fitted (a logo). Never stretched. |
| `sources` | string | `device` | — | Image sources separated by commas or spaces. device opens a file picker, library dispatches a library event for the page to handle with setValue(), and url accepts a typed address. With one source, Choose and Replace go directly to it. With several, Replace opens a menu. |
| `library-label` | string | empty | — | Library menu item label, such as “From this email.” Defaults to “From the library.” |
| `edit` | string | empty | — | Editable image properties separated by commas or spaces: crop (frame in `aspect`, zoom, and position) and focus (focal point). Edit opens an sf-modal, full-screen below md. Done writes crop {aspect, zoom, x, y} and focus {x, y} into the value. Cancel, Escape, backdrop, and Close keep the original value and return focus to Edit. The original image is never cropped. |
| `alt` | string | `none` | `none`, `field`, `required` | Image description controls. field shows Image description and Decorative. required also prevents submission unless a description is entered or the image is marked decorative. The value includes alt and decorative. |
| `meta` | string | empty | — | Line below the name. Defaults to image dimensions after loading and file size, for example “450×300 · 2 KB.” |
| `empty-text` | string | empty | — | Empty field text, default “No image chosen.” |
| `required` | boolean | false | — | Require an image. An empty required field blocks submission and shows “Choose an image” on blur or validation. Required fields omit the remove button. |
| `disabled` | boolean | false | — | Shown and not changed: no fill, the disabled line and ink, as sf-input; the buttons are disabled and a drop or paste is refused. |
| `readonly` | boolean | false | — | Shown without buttons, with the line of a region for its edge, as sf-input read-only; a drop or paste is refused. |
| `invalid` | boolean | false | — | The error state: the edge and the message take the error color and the group carries aria-invalid. |
| `error-message` | string | empty | — | The error shown in place of the hint while the field is invalid; slot `error` takes markup instead. |
| `aria-label` | string | empty | — | The group's accessible name when no label is drawn inside the field: a form that prints the label beside it (the Framework's field renderers) names the field without a second, visible label. |
| `uploader` | object | `null` | — | Page upload handler, supplied as a property and following sf-file-upload’s uploader contract. The async function (file, {signal, onProgress, value}) returns the saved value ({value, href} or an ID). The field uploads each accepted file and shows progress on the image as a ring updated by onProgress(done, total), with a Cancel button. A thrown error displays its message below the field with Retry. Submission is blocked during upload. Without this handler, the application uploads the File received in events and calls setValue(). |
| `value` | object | `null` | — | The image in the file shape {value, label, mime, size, href, file?}, plus what the field knows of the picture: width, height, alt, decorative, focus {x, y} and crop {aspect, zoom, x, y}, each only when there. null when empty; the attribute takes an address or the shape as JSON |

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
| `clear()` | object | Empty the field from code; the same as setValue(null). Returns the element. |
| `choose()` | boolean | Open the native file picker, like Choose or Replace with the device source. Returns false when disabled or read-only. |
| `removeImage()` | boolean | Remove the image like the remove button. Dispatches input, change, and sf-input-image-detach and focuses Choose. A required field then reports that it is empty. Returns whether an image was present. |
| `takeFile(args: object)` | boolean | Take a File as the person would by choosing it (source input, drop, paste or another the host names): the checks run (accept, max-size, min-width, min-height), the thumbnail shows it from an object URL and input, change and sf-input-image-attach fire; a refused file is said under the field and in rejected instead. With min-width or min-height the picture is read first, and the answer is a promise of the outcome. |
| `setError(args: object)` | object | Show an error message and the invalid state, or clear both with an empty message. Writes error-message and invalid. Returns the element. |
| `setValue(value: object\|string\|null)` | object | Set the image from code, in the file shape or as an address; null empties the field. Fires nothing, as a value set from code is not a change. Returns the element. |

### Events

Events fire on the element and bubble. The verbs in their names follow the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for events common to all base elements.

| Event | `detail` | When it fires |
| :--- | :--- | :--- |
| `change` | `{ value: object\|null, file: object\|null, source: "input" \| "drop" \| "paste" \| "url" \| "alt" \| "edit" \| "remove" \| "upload" \| "cancel", name: string }` | The image was chosen, dropped, pasted, taken by address, described, edited or removed: once per change the person made, a CustomEvent on the host carrying the value, the File and the form name (source names which). With an uploader, change (source upload) also follows a finished transfer, the value then carrying the stored id; a canceled one sends source cancel. The platform input's own change and the inner fields' do not leave the host. |
| `input` | `{ value: object\|null, file: object\|null, source: "input" \| "drop" \| "paste" \| "url" \| "alt" \| "edit" \| "remove" \| "upload" \| "cancel", name: string }` | Sent with every change the person made, before it, with the same detail, as a native file input sends input and change together; while the description is typed, on each key. |
| `sf-input-image-attach` | `{ files: array, file: object, source: "input" \| "drop" \| "paste", value: object, name: string }` | A file was chosen or dropped: the File to upload. The host uploads it and sets the stored value. Standard simai.smart-component 1.3.8 name (vocabulary 1.1.5 §9.1); sf-image-field:select follows it with the same detail until 2026-12-01 (aliases.json). |
| `sf-input-image-detach` | `{ value: object, name: string }` | The person removed the image; detail carries the value it held. Standard simai.smart-component 1.3.8 name (vocabulary 1.1.5 §9.1); sf-image-field:remove follows it with the same detail until 2026-12-01 (aliases.json). |
| `sf-input-image-rejected` | `{ files: array, rejected: array, accept: string, source: string }` | Rejected files and their reasons and messages: rejected [{file, name, reason, message}], where reason is type \| empty \| size \| min-width \| min-height \| unreadable \| count (files after the first in a drop). The legacy sf-image-field:reject event carries the same detail until 2026-12-01. |
| `sf-input-image-library` | `{ value: object\|null, name: string }` | The user chose From the library (library source). The page opens its own library, such as Larena Files or email images, then calls setValue() with the chosen image. |

### Component details

|  |  |
| :--- | :--- |
| Tag | `<sf-input-image>`, contract `smart.input-image` version `1.10.7` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Works in Studio. Product use has yet to be verified, and future releases may change its behavior. |
| Before code loads | A block skeleton reserves the component’s space while its code loads. The server writes `data-sf-skeleton="block"`. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a group. Provide a label or `aria-label`. Keyboard support: `Tab`, `Enter`, and `Space`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-image` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-image` |

## See also

- [File upload](/en/smart/forms/file-upload/) for several files with a list and per-file progress.
