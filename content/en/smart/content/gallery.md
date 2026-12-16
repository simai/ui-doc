---
title: "Gallery"
description: "Display images in a grid or thumbnail gallery and open an item in the full-screen viewer."
---

# Gallery

:badge[sf-gallery]{value=1.6.0 variant=outline scheme=on-surface size=1/2}

A gallery displays images on the page. Select an image to open it in the full-screen viewer. For a scrolling strip, use the [content slider](/en/smart/content/slider/). To display a form or other custom content in a dialog, use the [modal dialog](/en/smart/overlays/modal/).

## Example

:::example {id="components/gallery/overview" label="Project gallery" preview=sandbox log="change sf-gallery-opened sf-gallery-closed" log_console=true log_open=false}
:::

## Markup

Each content element with `slot="slide"` is one gallery item. `heading` names the gallery:

```html
<sf-gallery heading="Project">
  <img slot="slide" src="/photos/1.jpg" alt="Facade">
  <img slot="slide" src="/photos/2.jpg" alt="Lobby">
</sf-gallery>
```

Whitespace and comments between items are ignored. Keep an image, caption, and link for a single card inside a common root, such as `figure`. The gallery does not combine sibling elements into a card.

Supply captions and alternative text with the content. The component does not derive them from filenames. Give each image its own `alt` text.

## Variants

### Without a modal

`lightbox`, `inline` • [reference](#attributes)

`lightbox="false"` keeps the gallery inline. Use it when no enlargement is needed or the content already occupies a large area. With the lightbox enabled, `inline="false"` hides the inline gallery so the gallery opens only through a script in a modal.

:::example {id="components/gallery/inline" label="Inline gallery without full-screen view"}
:::

## Behavior

### Data from a source

`data-sf-source` • `data-sf-fields`

With the `data-sf-source` attribute, the gallery reads photos from a source on the server itself: the `image` role field becomes the picture (without roles, the first field of type `file`). While the first batch is on its way, a row with a spinner and “Loading photos” is shown. If the read fails, it shows “Couldn't load photos” with “Retry”, “No access”, or the server's message. With `inline="false"` the gallery renders nothing on the page, so neither loading nor the error is visible. Without a source, the `loading` setting and the `loadFailed()` method turn on the same states. See [Page data](/en/guide/smart-components/data/#page-data-data-sf-source) for details.

```html
<sf-gallery data-sf-source="product-photos" data-sf-endpoint="/data"></sf-gallery>
```

### Gallery from links

To reuse a thumbnail grid, give its links the same `data-sf-gallery` value. Activating any link opens a modal gallery of the group starting at that item, without a separate `<sf-gallery>` element. The source comes from `data-sf-src`, `href`, or a nested image. The caption comes from `data-caption`, `title`, or the image’s `alt`.

:::example {id="components/gallery/delegated" label="Grid of links"}
:::

On a link, set `data-sf-gallery-title` to name the viewer and `data-sf-gallery-loop` to control whether navigation wraps at the ends.

### Slider and modal dialog

Set `layout` to `grid`, `thumbnails`, or `masonry` to arrange images on the page. Set `heading` to name the viewer and `loop` to control navigation at the first and last items.

### Current position and events

Positions start at one. `current` sets the initial item. `goTo(n)`, `next()`, and `prev()` navigate. `open(n)` opens the modal at an item, `close()` closes it, and `toggle()` switches its open state. Clicking an inline item opens that same item in the modal.

An item change dispatches `change`. Opening or closing the modal dispatches `sf-gallery-opened` or `sf-gallery-closed`. All three bubble and include `current` and `total` in `event.detail`. `change` also supplies `previous` and the source in `from`: `inline`, `lightbox`, or `api`.

:::example {id="components/gallery/counter" label="Item counter" preview=sandbox log="change sf-gallery-opened sf-gallery-closed" log_open=false}
:::

Read `gallery.current` for the one-based position or listen for `change` to read both `current` and `total` from `event.detail`. The legacy methods `getInlineSlider()`, `getLightboxSlider()`, and `getModal()` return `null`.

### Viewer without a gallery element

The gallery’s full-screen viewer is available through `SF.Gallery` once the gallery script loads. Use it without an `<sf-gallery>` element to open a collection of images, videos, or PDFs:

```js
await SF.Loader.ensure(['sf-gallery']);
const viewer = SF.Gallery.view([
  {src: '/upload/plan.jpg', alt: 'Floor plan', caption: 'Floor 2'},
  {src: '/upload/tour.mp4', name: 'tour.mp4'},
  {src: '/upload/contract.pdf', name: 'Contract.pdf', download: true, open: true},
], {start: 1, opener: document.activeElement});
viewer.next();
```

In the example, each file link opens the viewer at the corresponding item. Focus returns to the link when the viewer closes.

:::example {id="components/gallery/viewer" label="View a file list" preview=sandbox}
:::

`SF.Gallery.view(items, options)` opens the viewer or replaces items in an open viewer. It returns `{close(), goTo(n), next(), prev(), current, total, open}`. `SF.Gallery.close()` closes it. Use `SF.Gallery.current` and `SF.Gallery.open` to read its state. Each item is a URL or `{src, type, alt, caption, name, meta, download, open}`. Set `type` to `image`, `video`, or `pdf`, or let the URL determine it. Videos and PDFs use the browser’s native viewers. Options include `start` (one-based position), `opener` (focus return target), `label` (viewer name), `counter` (`slash` for “3 / 12” or `words` for “3 of 12”), `loop`, `zoom`, `onChange`, and `onClose`. [File preview](/en/smart/content/file-preview/) uses the same viewer.

## Accessibility

- Set `heading` for the modal title and accessible dialog name. It defaults to “Gallery.”
- Inline items that open the modal have a button role and a `Tab` stop. `Enter` and Space open the item. Its content supplies its name, so give images meaningful `alt` text and cards a label.
- Focus stays inside the modal. `Escape` closes it when it is open. The viewer arrows have accessible names and navigate between items.
- When building a gallery from links, mark the links themselves so users can activate them with a keyboard.
- Slides change without animation when the user prefers reduced motion.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `layout` | string | `grid` | `grid`, `thumbnails`, `masonry` | How the pictures stand (owner decision C150 (1), (11)). grid, the default: a grid of picture tiles. thumbnails: the main picture, whole in its frame, with a row of thumbnails under it and the place “3 / 12” -- a product card. masonry: the grid's columns and gap, never fewer than two, every picture in its own shape, uncropped (ratio does not apply), each tile in order into the shortest column, so reading and Tab go by rows, left to right and only down; the browser's display: grid-lanes lays it out where it has one, elsewhere the gallery's script from each picture's width and height -- give them, or a picture holds a square until it arrives. A row that scrolls is sf-slider (C143), not a gallery look. |
| `loading` | boolean | false | — | First read on its way: instead of an empty gallery, sf-empty-state processing inline with a spinner and “Loading photos” (`loading-text`), with `aria-busy`. Images in the `slide` slot and `load-failed` end it; an sf.data source (`data-sf-source`) sets it itself. With `inline false` the gallery renders nothing on the page, so neither loading nor the error is visible. |
| `tile-size` | string | `m` | `s`, `m`, `l` | The grid's tile minimum (C150 (2)): s 6rem (96), m 10rem (160, the default), l 15rem (240). As many columns as fit at that minimum, never fewer than three (s), two (m) or one (l; two in the masonry look), so a phone keeps a grid. The gap is one group's, --sf-space-1/3 (8; 4 in compact density, C150 (3)). |
| `ratio` | string | `1/1` | `1/1`, `4/3`, `16/9`, `auto` | One shape for every tile (C150 (4)): 1/1 (the default), 4/3 or 16/9, the picture covering the tile around its focus point -- the picture's object-position, which the image field writes from its focus {x, y} (C94 (3)); auto keeps each picture's own shape, uncropped. With layout thumbnails a written ratio is the main frame's (4/3 without one), the picture whole in it. |
| `caption` | string | `viewer` | `viewer`, `under` | Where a picture's caption shows (C150 (5)). viewer, the default: only in the viewer, under the picture. under: also under each tile, small and muted, whole lines (C92 view 8) -- news, a portfolio. The caption is the figure's figcaption, else the child's data-caption or title. |
| `selection` | string | `none` | `none`, `many` | Image selection for a media library (C150 (9)). `many` shows a checkbox on a raised surface in each tile’s leading corner on hover or focus. Once an item is selected, all checkboxes appear. Clicking a tile then selects it and Shift selects a range. A toolbar above the grid shows “N selected,” page actions in the `actions` slot, and “Clear selection.” A long press selects on phones. Escape clears the selection. Read `selected` and listen for `select`. |
| `heading` | string | — | — | Accessible name for the grid, thumbnails, and viewer. Empty uses the localized default, “Gallery” in English. |
| `inline` | boolean | yes | — | Shows the pictures on the page (true, the default). false draws nothing on the page: the pictures show only in the viewer, opened by open(). |
| `lightbox` | boolean | yes | — | A press on a picture opens the full-screen viewer (true, the default; C150 (7)). false: the tiles are pictures only. |
| `loop` | boolean | no | — | In the viewer and with next() / prev(), the last picture is followed by the first. |
| `open` | boolean | no | — | The viewer is open: setting it opens the full-screen viewer at the current picture, removing it closes it. |
| `current` | integer | `1` | 1 or greater | The one-based picture the thumbnails look shows and the viewer opens at; the gallery writes it back as the person pages, kept within 1 and the number of pictures. |
| `selected` | list | `[]` | — | With selection many, the chosen pictures' one-based numbers in order. A page may write it (a list, or numbers separated by commas or spaces in the attribute) to choose. |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Name of the rendering template. `default` selects the built-in template. |
| `root-style` | string | empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a corresponding element property in camelCase. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Behavior |
|:---|:---|:---|
| `open(args?: object\|number)` | object | Moves to the given one-based picture when an index is passed, sets open and opens the full-screen viewer there. Answers an outcome. |
| `close()` | object | Closes the viewer and removes open; the focus goes back to the tile of the picture shown last. Answers an outcome. |
| `toggle(args?: object\|number)` | object | close() when the viewer is open, open(index) otherwise. Answers an outcome. |
| `goTo(args: object\|number)` | object | Moves to a one-based picture, clamped to the count, reflects it to current, moves the open viewer there and sends change when it moved. Answers an outcome. |
| `next()` | object | goTo(current + 1); stops at the last picture unless loop. Answers an outcome. |
| `prev()` | object | goTo(current - 1); stops at the first picture unless loop. Answers an outcome. |
| `clearSelection()` | object | Clears the choice (selection many) and sends select. Answers an outcome. |
| `loadFailed(args: object)` | object | The first read failed and there is nothing to show: instead of an empty gallery, an error like in sf-list (sf-empty-state). `error`: the source is unavailable, “Couldn't load photos” and “Retry”, which sends `retry`; `no-access`: no access; `refused`: the host's message (`text`), nothing to press. Images in the `slide` slot clear it. An sf.data source (`data-sf-source`) calls it itself. |

### Events

Events fire on the element and bubble. Their names use the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for events shared by all components.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `change` | `{ previous: number, current: number, total: number, from: "api" \| "inline" \| "lightbox" }` | — |
| `sf-gallery-opened` | `{ current: number, total: number }` | — |
| `sf-gallery-closed` | `{ current: number, total: number }` | — |
| `sf-gallery-select` | `{ selected: array, count: number, total: number }` | — |
| `sf-gallery-retry` | empty object | “Retry” in the error (`load-failed error`; vocabulary §5, `retry`): the component shows a loading indicator, and the host repeats the same request (an sf.data source does this itself). Canceling the event keeps the error. |

### About this component

| | |
|:---|:---|
| Tag | `<sf-gallery>`, contract `smart.gallery`, version `1.6.0` |
| Distribution | Framework release `ui-87018fb0417e` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Documented and tested in its own scenario. Product verification is pending, and future releases may change the component. |
| Before the code loads | While the code loads, a block skeleton occupies the component’s space. The server sets `data-sf-skeleton="block"`. See [Layout before the code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a list. Provide a label or `aria-label`. Keyboard: `Tab`, `Enter`, `Space`, `←`, `→`, `Home`, `End`, `Esc`. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/gallery` |
| Class rule | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-gallery` |

## See also

- [Content slider](/en/smart/content/slider/) — browse items without a modal.
- [Modal dialog](/en/smart/overlays/modal/) — display custom dialog content.
