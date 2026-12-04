---
title: "Resizer"
description: "Resize a panel by dragging its edge or using the keyboard. Double-click the handle to restore the width."
---

# Resizer

:badge[sf-resizer]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

A resizer is a handle on the edge of a panel. Drag it with a mouse, pen, or finger, resize with the arrow keys, or double-click to restore the width. Use it for a menu column, drawer, or list beside a detail view.

## Example

:::example {id="smart-components/resizer/overview" label="Menu width"}
:::

## Markup

The handle sits at its parent’s `inline-end` edge. To resize a different ancestor, set `target` to a selector matching the nearest such ancestor. If the panel has `position: static`, the handle changes it to `relative`.

```html
<nav style="inline-size: var(--menu-width, 16rem)">
  …
  <sf-resizer min="13rem" max="24rem" property="--menu-width"
              storage-key="menu" label="Menu width"></sf-resizer>
</nav>
```

- Set `min` and `max` to CSS lengths or tokens. Percentages are relative to the panel’s parent. The defaults are `12rem` and `40rem`.
- Set `property` to the CSS variable that should receive the width. Otherwise, the handle writes the width to the panel’s `inline-size`.
- The arrow keys move in increments of `step` pixels, 16 by default. Hold `Shift` to move four steps. The hit area is 24 px wide, centered on the edge, or 44 px wide for touch. At rest, only the panel’s thin border is visible. A 2 px line appears after a short hover and immediately during a drag or on focus. Keyboard focus adds a focus ring around the hit area.

If the panel scrolls or clips its content (`overflow` other than `visible`, as in `.sf-workspace` regions), the handle sits outside the clipping region at the measured edge. It stays in place while rows scroll. It occupies layer seven (`z-index: 70`), above positioned panel content such as the [admin menu](/en/sets/admin/admin-menu/) root on layer six, and below page overlays.

## Variants

### Edge

Set `edge="inline-start"` to place the handle at the panel’s start edge. The default is `inline-end`.

:::example {id="smart-components/resizer/edge" label="Handle at the panel’s start edge"}
:::

### Collapsing

Add `collapsible` to let users collapse the panel. Dragging past the minimum by half the minimum width collapses the panel to its edge, leaving its border, handle, and Show button. Drag back or press Show to restore it. Pressing `Enter` on the handle toggles between collapsed and the previous width. The collapsed panel has `data-folded`, and its content is hidden. The collapsed state is saved with the width. A site that manages its own storage receives `width: 0` and restores it with `value="0"`.

:::example {id="smart-components/resizer/collapsible" label="Collapsible panel"}
:::

## States

### Disabled

With `disabled`, the handle stays visible but cannot change the width.

:::example {id="smart-components/resizer/state-disabled" label="Disabled handle"}
:::

## Behavior

### Language

The handle takes its name and hint from the nearest `[lang]`, then the document language, falling back to English. The distribution includes two languages.

| Language | Name | Hint | Value | Collapsed | Button |
|:---|:---|:---|:---|:---|:---|
| `ru` (English gloss) | Resize | Drag or use the arrow keys; double-click to restore the width. | 27 % | Collapsed | Show |
| `en` | Resize | Drag, or use the arrow keys; a double click restores the width. | 27% | Collapsed | Show |

The translation keys are `label`, `hint`, `value` (`{n}` is the percentage), `folded`, and `show`.

Call `SF.language.use('en')` to switch the language. A handle already on the page updates its name immediately without a reload. Register another language through the shared dictionary:

```js
SF.language.register('sf-resizer', 'de', {
  label: 'Breite ändern',
  hint: 'Ziehen oder Pfeiltasten.',
});
```

A site-defined `label` stays the same when the language changes. See [Interface language](/en/guide/size-and-type/language/).

### Where the width is stored

The component sends nothing to the server itself. There are three ways to retain the width.

1. Without `storage-key` or `value`, the width lasts until the page reloads.
2. With `storage-key`, the width is a [personal presentation preference](/en/guide/smart-components/view-preferences/) under `sf-resizer/<storage-key>`. The browser stores it locally. With host storage (`SF.Preferences.useHost`), it is also saved to the user’s account. Double-clicking clears the saved value.
3. A site with account preferences but without `SF.Preferences.useHost` listens for `sf-resizer-resize`. Save the width to the user’s account on `phase: 'end'` and `'reset'`, then pass it as `value` on the next visit. Because `value` takes priority over browser storage, users get the same width on every computer.

Choose one approach. A site using `SF.Preferences.useHost` sets only `storage-key` on the handle and places `sf-resizer/<storage-key>` in the page’s `data-sf-preferences` block. Supply `null` if the user has no saved value. See [Connect a host store](/en/guide/smart-components/view-preferences/#connect-a-host-store).

The `sf-resizer-resize` event carries `{width, phase}`. The phase is `move` during dragging, `end` after a drag or keystroke, and `reset` after restoring the width. If the viewport narrows, the saved width is clamped to the allowed range.

The handle applies the saved width on the first frame after the loader connects the element. Until then, the panel uses its default CSS width. On a slow connection, its edge may shift. A server that knows the user’s width can include it in the panel markup for the correct first paint:

```html
<nav class="app-menu" style="--menu-width: 352px">…</nav>
```

Without a server, the page can set the variable immediately after `core.js`. At that point `SF.Preferences` is available, and `sf-resizer/<storage-key>` contains `{v: 1, width}`, with the width in pixels:

```html
<script>
  const kept = SF.Preferences.read('sf-resizer/menu');
  if (kept?.width) document.querySelector('.app-menu')?.style.setProperty('--menu-width', `${kept.width}px`);
</script>
```

Place the script after the panel markup.

### When the handle is hidden

The content beside the panel retains at least `min` width. On a narrow screen the panel shrinks to leave that space and returns to its previous width when room becomes available. The handle disappears when the area containing the panel and its siblings is narrower than 40rem (as in `.sf-workspace`), or when an `.sf-workspace` region uses its narrow layout.

The available area is the nearest surrounding block whose width is independent of the panels. The component skips wrappers that merely fit their columns, including `display: contents`, inline blocks, floats, `max-content` or `fit-content` widths, and nonstretching flex row items sized to their content. It measures the enclosing block instead. A block with `container-type` defines its own available area. Two admin menu columns beside the page region therefore retain their handles on wide screens. In a narrow region or on a phone, the layout shows one panel without a handle. The user’s width and collapsed state are retained for wider screens.

### A panel that stacks on phones

A side menu on a narrow screen often takes the full width above the content. In the project CSS, apply the width variable only from `md` upward and hide the handle below `md`. The `hidden` utility on `<sf-resizer>` has no effect because the component’s own `display` declaration is in the component layer, which takes precedence over the utilities layer. See [Utilities and components](/en/guide/utilities/utilities-and-components/).

```css
@layer project {
  @media (width >= 44rem) {
    .app-menu { inline-size: var(--menu-width, 16rem); }
  }
  @media (width < 44rem) {
    .app-menu sf-resizer { display: none; }
  }
}
```

### Resizing other edges with `SF.Resizer.attach`

To resize an edge that cannot be an element inside the panel, use `SF.Resizer.attach(root, {handles, session})`. Table column edges use this API. Set `handles` to a selector for handles inside `root`. The handles can be rerendered. Supply `session(handle)` to describe what changes:

```js
SF.Resizer.attach(table, {
  handles: '.column-edge',
  session: (edge) => ({
    measure: () => edge.closest('th').getBoundingClientRect().width,
    limits: () => ({min: 64, max: 480}),
    apply: (width) => width,
    commit: (width) => saveColumnWidth(edge, width),
    reset: () => resetColumnWidth(edge),
    direction: () => 1,
    step: 16,
  }),
});
```

All edges share the same drag, keyboard, double-click, cursor, and accessible value behavior.

## Accessibility

- The handle is a separator (`role="separator"`) in the `Tab` order. It points to the panel using `aria-controls` and assigns an `id` if the panel has none.
- Its value expresses the position between `min` and `max` as a percentage from 0 to 100. A screen reader announces, for example, “Menu width, 27%,” or “Collapsed” for a collapsed panel.
- Use `label` to set the accessible name. The default is “Resize” in the page language (see [Language](#language)).
- Arrow keys move the edge one step in the direction of the arrow, including in right-to-left layouts. `Home` and `End` select the limits.
- With `collapsible`, press `Enter` to collapse or restore the panel. Otherwise, Enter restores the width set in the page styles. Double-click always restores the CSS width. Space has no effect.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `min` | string | `12rem` | — | Minimum panel width, for example `12rem` or `50%`. |
| `max` | string | `40rem` | — | Maximum panel width as a CSS length. |
| `property` | string | empty | — | Panel CSS variable that receives the width. Without it, the handle sets inline-size. |
| `target` | string | empty | — | Selector for the nearest ancestor that serves as the panel. Defaults to the parent. |
| `edge` | string | `inline-end` | `inline-end`, `inline-start` | — |
| `step` | number | `16` | 1 or greater | Number of pixels per arrow keystroke. Hold Shift to move four steps. |
| `storage-key` | string | empty | — | Save the width and collapsed state in this browser as the `sf-resizer/<key>` presentation preference (`SF.Preferences`). Double-click to clear it. |
| `label` | string | — | — | Accessible name. Defaults to “Resize” in the page language. |
| `disabled` | boolean | false | — | — |
| `collapsible` | boolean | false | — | Allow the user to collapse the panel by dragging past `min` by half of `min`. Enter toggles between collapsed and the previous width. The Show button at the edge restores the panel. Off by default. |
| `value` | number | — | — | Width in pixels from the host’s user preferences. Overrides browser storage. With `collapsible`, `0` means collapsed. |
| `aria-label` | string | empty | — | — |

#### Common to all components

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Rendering template name. The built-in template is `default`. |
| `root-class` | string | empty | — | Custom CSS classes for the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a corresponding camelCase element property. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

No public methods.

### Events

Events fire on the element and bubble. Event names use verbs from the [shared vocabulary](/en/guide/smart-components/names/). See the [component model](/en/guide/smart-components/model/#base-interface) for events shared by all components.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-resizer-resize` | `{ width: number, phase: "move" \| "end" \| "reset" }` | — |

### Personal presentation

The key is `sf-resizer/<storage-key>`, and the format version is `v: 1`. “Yes” in the first-paint column means the server can include the field in the page’s `data-sf-preferences` block.

| Field | Type | Writer | For first paint | Description |
|:---|:---|:---|:---|:---|
| `width` | `integer` | `sf-resizer` | true | Width the user selected, in CSS pixels. Clamped to `min` and `max` when applied. |
| `folded` | `boolean` | `sf-resizer` | false | Whether the panel is collapsed (`collapsible`). `width` holds the width to restore. |

### About the component

| | |
|:---|:---|
| Tag | `<sf-resizer>`, contract `smart.resizer` version `1.5.2` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Used in Studio. Product validation is pending, and the component may change in future releases. |
| Before the code loads | No placeholder. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a separator. Provide a label or `aria-label`. Keyboard controls include `←`, `→`, `Home`, `End`, `PageUp`, `PageDown`, and `Enter`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/resizer` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-resizer` |

## See also

- [Drag and drop](/en/smart/editor/sortable/)
- [Data view](/en/sets/view/table/)
