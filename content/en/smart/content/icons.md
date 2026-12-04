---
title: "Icons"
description: "Display a Material Symbols icon. The Framework Loader downloads only the glyphs the page needs."
---

# Icons

:badge[sf-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.4.5]{variant=outline scheme=on-surface size=1/2}

Display a single Material Symbols glyph by name and load only the required font subset. Set size, family, fill, and weight with attributes on the SIMAI Framework scale. For an actionable icon, use [icon buttons](/en/smart/actions/icon-buttons/).

This element uses the [class-based icon](/en/components/content/icons/) classes, which also work in static markup without JavaScript.

## Example

:::example {id="smart-components/icons/overview" label="Icon variants"}
:::

## Markup

Only the symbol name is required:

```html
<sf-icon icon="home"></sf-icon>
```

Set `icon` to a Material Symbols name, such as `home` or `settings`. For a standalone icon that conveys meaning, set `label` (see [Accessibility](#accessibility)).

## Variants

### Weight

`weight` • default `400` • [reference](#attributes)

`weight` sets the stroke weight from `100` to `700` in steps of 100. The default is `400`.

:::example {id="smart-components/icons/weights" label="Stroke weights from 100 to 700"}
:::

### Fill

`filled` • [reference](#attributes)

Set `filled` to fill the icon, for example to indicate selection.

```html
<sf-icon icon="star" filled weight="600" size="2"></sf-icon>
```

:::example {id="smart-components/icons/fill" label="Outlined and filled icons"}
:::

### Color

`class="color-*"` • [Three icon color roles](/en/guide/colour/colour-roles/#three-icon-color-roles)

Icons inherit the surrounding text color. Set a `color-*` utility on the icon or an ancestor to choose a different color. Match its visual weight to the surrounding text:

- `color-on-surface` for an icon with the same importance as the text, as in a heading or menu item.
- `color-on-surface-variant` for a supporting icon such as a drag handle, close control, or hint.
- `color-on-surface-disabled` for a disabled element.

Inside a colored button or field, the icon inherits the control’s text color.

:::example {id="smart-components/icons/colour" label="Three icon color roles"}
:::

### Size

`size` • [reference](#attributes)

`size` selects an icon size: `1/4`, `1/3`, `1/2`, or `1` through `7`. Omitting `size` selects `3`. Next to a label, choose the size that matches its line height.

:::example {id="smart-components/icons/sizes" label="Sizes from 1/4 to 7"}
:::

### Font axes

`grade`, `optical-size` • [reference](#attributes)

Use `grade` (`-50` to `200`) and `optical-size` (`20` to `48`) to fine-tune the font axes. Values outside the range are clamped to the nearest limit.

:::example {id="smart-components/icons/axes" label="Font axes"}
:::

### Counter and dot

`badge-count`, `badge-dot`, `badge-cap` • [reference](#attributes)

- `badge-count` shows a positive integer count. `0` or an empty value hides the badge.
- `badge-dot` shows a dot without a number to indicate something new.
- `badge-cap` sets the threshold, which defaults to `99`. Higher counts appear as `99+` by default.
- `badge-label` replaces “unread” or “new items.” Separate plural forms with `|` and use `{count}` for the number.

An icon with a badge sits in an `sf-badge-anchor` wrapper of the same size. At sizes `1/4` through `2`, the badge appears as a dot. Size `3` or an omitted `size` gives a small counter, `4` and `5` a medium counter, and `6` and `7` a large one. With `label`, the wrapper becomes a named image such as “Mail, 3 unread.” Without `label`, visually hidden text supplies the announcement. See [Anchored badge](/en/components/feedback/badges/#anchored-badge).

:::example {id="smart-components/icons/badge" label="Counter and dot"}
:::

## Behavior

### Loading glyphs

The Framework Loader watches each `<sf-icon>` and loads the font glyphs the page needs, including after `icon` changes. Until the glyph loads, the icon collapses to zero size so the symbol name does not flash as text. The component sets `loaded` when ready. Omit it from your markup.

## Accessibility

- Without `label`, the icon is decorative and hidden from screen readers (`aria-hidden="true"`). Use this when adjacent text or the containing button already names the action. Omit `label` on icons inside named buttons.
- Give a meaningful standalone icon a `label`. It receives `role="img"` and that accessible name.
- The icon does not take focus or handle keyboard input. Use a button for actions.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `icon` | string | empty | — | The Material Symbols name of the glyph (home, mail, star); only that glyph's subset of the icon font is requested. |
| `filled` | boolean | no | — | Draws the filled form of the glyph (the font's FILL axis at 1); off, the outline. |
| `weight` | integer | `400` | 100 to 700 | The stroke weight on the font's wght axis, 100 to 700 in steps of 100. Unset, the glyph takes the weight of the text around it -- regular beside running text, medium beside a medium label (a button's, a tab's) -- and the regular and medium faces come in one request; any other value draws 400. |
| `size` | string | empty | empty, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7` | The glyph's step. In a region (or on the icon) with data-sf-icon-scale="ladder" a size is the UI ladder step of its host: 1/3, 1/2, 1, 2, 3 draw 16, 20, 24, 28, 36 on a desktop and one step down on a phone and in a compact region, like the button, field or row of that size; 4 to 7 are the large glyphs of empty states (28, 32, 36, 40, one step down on a phone). Elsewhere the old icon scale answers until 2027-01-01: 1/4, 1/3, 1/2, 1, 2, 3 draw 12, 12, 14, 16, 20, 24 (noted in SF.deprecations with the ladder name; journal value-icon-size-ladder). Empty: the size the component around it gives (--sf-icon--font-size), otherwise 24 (phone 20), the size-1 step. |
| `mirror` | string | `auto` | `auto`, `on`, `off` | Turning over in a right-to-left part (dir="rtl"): auto turns the glyphs that point along the line (arrows, chevrons, send, reply, undo and redo, lists and indents, open in new, log in and out), on turns any glyph, off none. Clocks, checks, media and logos stay as drawn under auto. |
| `type` | string | empty | empty, `outlined` | The icon font's style: outlined, the one family the Framework ships. rounded and sharp are former values until 2027-01-01 and draw outlined (their fonts were never shipped: they fell back to the old Material Icons font with a console warning). |
| `grade` | integer | `0` | -50 to 200 | The font's GRAD axis, -50 to 200: a finer weight that does not change the glyph's width. Unset, 0 on a light theme and -25 on a dark one (light ink on dark reads heavier). |
| `optical-size` | number | `24` | 20 to 48 | The font's opsz axis, 20 to 48: the drawing tuned for that size in px. Unset, it follows the glyph's size (20 up to 20 px, then the size, 48 at most). |
| `label` | string | empty | — | The accessible name. Set: the icon is an image with this name (role img). Empty: the icon is decorative and hidden from assistive technology. |
| `badge-count` | string | empty | — | A positive integer displays a count badge. Zero or empty hides it. Counts above badge-cap display as the threshold plus a plus sign, such as “99+.” The icon name and badge tooltip include the exact count, for example “Mail, 3 unread.” A size 1/3 or 1/2 anchor displays a dot. |
| `badge-dot` | boolean | no | — | Indicates new activity with a dot. Without badge-count, it has no number. With a count, the count appears as a dot. The accessible name includes its text equivalent (“new” by default), which badge-label can override. |
| `badge-cap` | integer | `99` | 1 or greater | The largest count drawn as a number; a larger one reads “&lt;cap>+”. |
| `badge-label` | string | empty | — | Text for screen readers and the tooltip. For a dot, supply a phrase such as “new items.” For counts, separate plural forms with “\|” and include `{count}`, for example `{count} new item\|{count} new items`. |
| `loaded` | boolean | no | — | The exact font subset for this glyph is available. The Loader synchronizes this flag automatically. |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Name of the rendering template. `default` selects the built-in template. |
| `root-class` | string | empty | — | Custom CSS classes for the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a corresponding element property in camelCase. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

The component exposes no public methods.

### Events

The component defines no events of its own. See [Component model](/en/guide/smart-components/model/#base-interface) for events inherited from the base element.

### About this component

| | |
|:---|:---|
| Tag | `<sf-icon>`, contract `smart.icon`, version `1.4.5` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Documented and tested in its own scenario. Product verification is pending, and future releases may change the component. |
| Before the code loads | No skeleton. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as an image. Provide a label or `aria-label`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/icon` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-icon` |

## See also

- [Class-based icons](/en/components/content/icons/) — icons in static markup.
- [Icon buttons](/en/smart/actions/icon-buttons/) — buttons displaying a single icon.
