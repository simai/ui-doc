---
title: "Close button"
description: "Dismiss a dialog, panel, or message with a cross icon."
---

# Close button

:badge[sf-button-close]{variant=outline scheme=on-surface size=1/2} :badge[1.4.7]{variant=outline scheme=on-surface size=1/2}

Use the same Close button for dialogs, side panels, alerts, banners, tags, search fields, and photo viewers. `<sf-button-close>` is keyboard focusable and responds to Enter and Space. Its default accessible name is “Close” in the page language. Listen for its `click` event. The cross has a 2 px stroke at every size so it stays legible on small buttons.

For static markup without JavaScript, see the [class-based close button](/en/components/actions/close/).

## Example

:::example {id="smart-components/close/overview" label="Close button" preview=inline}
:::

```html
<!-- window, panel, notification, banner -->
<sf-button-close aria-label="Dismiss notification"></sf-button-close>
<!-- tag, field clearing, inline removal -->
<sf-button-close appearance="plain" scheme="on-surface-variant" aria-label="Clear search"></sf-button-close>
<!-- over photos and videos -->
<sf-button-close appearance="media" size="1" aria-label="Close preview"></sf-button-close>
```

## When to use it

- **Dismiss a dialog, panel, or message, or remove a tag.** Use `<sf-button-close aria-label="…">`. The element supplies both the button and a cross sized to fit.
- **Existing markup with a cross inside a native button** (`<button class="sf-icon-button …"><sf-button-close>`) still works. The inner element supplies only the cross. The outer button owns the name and action. Migrate to the standalone element: `<sf-button-close aria-label="…">`.
- **Deleting data.** Use a button with a trash icon for deletion. The cross dismisses or hides an item.

## Appearance

### Style

`appearance` • default `ghost` • [reference](#attributes)

| Style | Appearance | Use for |
|:---|:---|:---|
| `ghost` | The cross inherits the surrounding color and gains a background on hover. | Dialogs, panels, alerts, cards |
| `plain` | The cross darkens on hover and shows a focus ring, with no background. | Tags, clearing fields, removing an item inline |
| `media` | A white cross on a translucent dark circle in both themes. | Over photos and videos |

`radius="rounded"` gives the `ghost` background a circular shape to match adjacent round icon buttons. Use `backdrop="color"` on a colored bar or banner so the cross inherits its text color.

:::example {id="smart-components/close/appearance" label="ghost, plain, and media" preview=inline}
:::

### Size

`size` • default `1/3` • [reference](#attributes)

The control sizes `1/3`, `1/2`, `1`, `2`, and `3` measure 28, 32, 40, 48, and 56 px on desktop and 24, 28, 36, 44, and 52 px on phones, respectively. These match the dimensions of `sf-button-icon` and the height of `sf-button` at each size. The default is `1/3` (28 px on desktop). Use `size="1"` next to size `1` buttons.

:::example {id="smart-components/close/sizes" label="Sizes" preview=inline}
:::

`height` adjusts height independently of size, using the same `low`, `default`, `high`, and `highest` values as `sf-button`. The button stays square and the cross keeps its size. Without `size`, `<sf-button-close height="low">` measures 32 px, or 28 px in a compact region or on a phone, as on an alert.

## Accessibility

`<sf-button-close>` participates in the `Tab` order and responds to `Enter` and Space. Without `aria-label`, its accessible name is “Close” in the page language. If the screen contains several close buttons, identify the target in each name, for example “Close notification.” Setting `disabled` dims the cross in every style.

Inside a native button, the element supplies only the icon. It is hidden from screen readers and does not receive focus. The outer button supplies the name and handles activation.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `size` | string | `1/3` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7` | Control size. The square button follows the icon button scale: 1/3, 1/2, 1, 2, and 3 correspond to 28, 32, 40, 48, and 56 px on desktop and 24, 28, 36, 44, and 52 px on phones. The cross uses the matching step. Sizes 1/4 and 4–7 apply only to the glyph. The button uses the nearest control size. The stroke stays 2 px throughout. |
| `height` | string | `default` | `low`, `default`, `high`, `highest` | Button height, as on sf-button and sf-button-icon. Size sets the cross size and the base control size. Height selects one of four heights at that size: low, default, high, or highest. The frame stays square and the cross keeps its size. At size 1 the heights are 32/40/48/56 px on desktop and 28/36/44/52 px on phones. With height alone, the control uses its placement size, starting at 1 and stepping down in compact regions. For example, `<sf-button-close height="low">` measures 32 px, or 28 px in compact regions and on phones, as on an alert. An explicit size also steps down in compact regions. Set `data-sf-density="normal"` to restore the regular step. Without size or height, the default is 1/3. Inside a host button the element supplies only the cross, so height has no effect. An unrecognized value uses default. |
| `appearance` | string | `ghost` | `ghost`, `plain`, `media` | Cross style (C14). The default, `ghost`, inherits the surrounding color and shows a background shaped by `radius` on hover and press. With `plain`, the cross darkens on hover and shows a focus ring without a background. Use it for tags, clear controls, and inline removal. Use `media` over photos or videos for a white cross on a translucent dark circle in either theme. |
| `radius` | string | `default` | `default`, `rounded` | Shape of the `ghost` background. Match adjacent icon buttons with `default` for a rounded square or `rounded` for a circle. The `plain` style has no background and `media` always uses a circle. |
| `scheme` | string | `on-surface` | `on-surface`, `on-surface-variant` | Cross color: the text color or a more muted tone that reaches `on-surface` on hover. The `media` cross is always white. |
| `backdrop` | string | `surface` | `surface`, `color` | The surface behind the cross. The default, `surface`, suits a page, card, or dialog. Use `color` on a colored bar or banner. The cross inherits its text color and the background uses that color at state levels 8 and 12. |
| `disabled` | boolean | false | — | Disables the button, removes its background, applies the disabled color to the cross, and removes it from the Tab order. |
| `aria-label` | string | empty | — | — |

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

No component-specific events. See the [base interface](/en/guide/smart-components/model/#base-interface) for shared events.

### About the component

| | |
|:---|:---|
| Tag | `<sf-button-close>`, contract `smart.button-close` version `1.4.7` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. The component may change in future releases. Its behavior is documented and tested in its own scenario. Product integration has yet to be verified. |
| Before the code loads | No placeholder. See [Layout before the code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a button. Provide a label or `aria-label` where possible. Keyboard controls: `Tab`, `Enter`, and `Space`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/button-close` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-button-close` |

## See also

- [Icon buttons](/en/smart/actions/icon-buttons/) for other icon-only actions.
- [Modal dialog](/en/smart/overlays/modal/) for a dialog with its own close button.
- [Class-based close button](/en/components/actions/close/) for the same icon in static markup.
- Recipes: [Hero sections and promotions](/en/recipes/decorate/hero-and-promo/)