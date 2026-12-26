---
title: "Avatar"
description: "Represent a person or organization with an image, initials, or icon, with or without a label."
---

# Avatar

:badge[sf-avatar]{value=1.8.8 variant=outline scheme=on-surface size=1/2}

An avatar identifies one person or organization by a photo, initials, or a placeholder icon. It can also show presence or a verified profile mark. See [Avatars](/en/smart/content/avatars/) for preset combinations with a link or group.

This element uses the [avatar classes](/en/components/content/avatars/), which also work in static markup without JavaScript.

## Example

:::example {id="smart-components/avatar/overview" label="Initials, status, and label"}
:::

## Markup

Provide the person’s name in `aria-label` and supply an image, text, or a name from which to derive initials.

```html
<sf-avatar text="AB" aria-label="Anna Belova"></sf-avatar>
```

Choose a layout with `template`: `default` for a single avatar, `label` for a labeled avatar, and `card` for a card (see [Label](#label) and [Card](#card)). Override the corresponding status icon with the `online-indicator`, `company-badge`, or `verified-badge` slot.

## Variants

### Content

`image-url`, `text`, `heading` • [reference](#attributes)

The avatar displays the first available source: an image from `image-url`, text from `text`, or initials from `heading` or an explicit `aria-label`. Otherwise it shows a person icon. The image is decorative. `aria-label` supplies the person’s name.

:::example {id="smart-components/avatar/content" label="Avatar content"}
:::

### Size

`size` • default `1` • [reference](#attributes)

`size` selects a size from `1/4` through `3` (default `1`).

:::example {id="smart-components/avatar/sizes" label="Sizes from 1/4 to 3"}
:::

### Match the text line

`line` • [reference](#attributes)

For an avatar beside a label or in a table cell, set `line` to `1/2`, `1`, or `2` to match a line of text at that control size and preserve row height.

:::example {id="smart-components/avatar/line" label="Match the text line"}
:::

### Shape

`shape` • default `circle` • [reference](#attributes)

Set `shape="square"` for a square avatar, useful for organizations and projects. The default is `circle`.

:::example {id="smart-components/avatar/shapes" label="Circle and square"}
:::

### Status

`status`, `aria-label` • [reference](#attributes)

`status` adds a corner indicator: `online` and `offline` are presence dots, while `company` and `verified` are organization and verification marks. The indicator is decorative, so include meaningful status in `aria-label`. The `online-indicator`, `company-badge`, and `verified-badge` slots override the corresponding icon.

:::example {id="smart-components/avatar/status" label="Four status values"}
:::

### Count and dot

`badge-count`, `size`, `badge-dot` • [reference](#attributes)

- `badge-count` places a positive integer count at the avatar’s top end. `0` or an empty value hides the badge. At sizes `1/4`, `1/3`, and `1/2`, the count appears as a dot.
- `badge-dot` shows new activity as a dot without a number.
- `badge-cap` sets the threshold (default `99`). Larger counts display as `99+` by default.
- Override “unread” and “new activity” with `badge-label`. Separate plural forms with `|` and use `{count}` for the number.

The phrase becomes part of the button name, such as “Anna Bell, 3 unread.” The name always gives the exact count. The `status` indicator stays at the bottom end. See [Anchored badge](/en/components/feedback/badges/#anchored-badge).

:::example {id="smart-components/avatar/badge" label="Count and dot"}
:::

### Label

`heading`, `description`, `no-wrap` • [reference](#attributes)

`template="label"` places `heading` (the name) and `description` (a second line) beside the avatar. `no-wrap` truncates both lines with an ellipsis.

:::example {id="smart-components/avatar/label" label="Label"}
:::

### Card

`heading`, `meta`, `description` • [reference](#attributes)

`template="card"` displays an image, `heading`, and a `meta` line (or
`description`) with a `meta-icon`. `card-variant` sets the image
proportions to `square` or `portrait`, and `image-alt` sets its alternative
text. Without a photo, the card keeps the image area at the same proportions: with
a name in `heading`, it shows initials on a hue (`hue="auto"` if `hue` is empty); without
a name, a person icon on a neutral fill.

:::example {id="smart-components/avatar/card" label="Cards with and without a photo" preview=sandbox}
:::

### Initials color

`hue`, `heading`, `aria-label` • [reference](#attributes)

Initials are gray by default. Set `hue` to a [static palette](/en/guide/colour/palettes/#static-palette) hue to give the tile a light tone and its letters a dark tone in both themes. This helps readers distinguish participants in a conversation list.

`hue="auto"` chooses one of eight hues (`pink`, `amber`, `lime`, `green`, `teal`, `sky`, `indigo`, `violet`) based on `heading`, then `aria-label`, then `text`. The same name gives the same hue on the server and across browsers, so the server can emit the correct class before code loads. An avatar without a name stays gray.

Only initials take the hue. Photos keep their image and the person icon stays gray. `--sf-avatar-background-color` overrides the hue. The equivalent static classes are `sf-avatar sf-avatar--text sf-hue-teal`.

:::example {id="smart-components/avatar/tones" label="Initials color"}
:::

## States

### Disabled

`disabled` • [reference](#attributes)

`disabled` disables the avatar button in `default` and `label` templates.

:::example {id="smart-components/avatar/state-disabled" label="Enabled and disabled avatars"}
:::

## Behavior

### Activation and creation from script

In the `default` and `label` templates, the avatar is a native button. Listen for the ordinary `click` event to open a profile or menu. The element has no custom events.

```js
const avatar = await SF.createAsync('avatar', {
  text: 'AB',
  ariaLabel: 'Anna Belova',
  status: 'online',
});
document.querySelector('.team').append(avatar);
avatar.addEventListener('click', () => openProfile('anna'));
```

## Usage

### User menu

An avatar in a header opens a [menu](/en/smart/navigation/context-menu/) of account-specific items. Start with a heading showing the current name and email. Follow with profile, notifications, theme, and settings, then place Sign out last in its own group. `badge-count` signals new activity before the menu opens. Use an accessible name that includes the person and purpose, such as “Anna Bell, user menu.” `aria-haspopup="menu"` indicates that a menu opens.

:::example {id="smart-components/avatar/user-menu" label="Avatar"}
:::

### Guest and sign-in states

Show guests a “Sign in” button in the same spot. Give the button and avatar the same size (`size="1/2"`) to keep the header height stable after sign-in.

:::example {id="smart-components/avatar/sign-in" label="Guest and sign-in states"}
:::

## Accessibility

- In the `default` and `label` templates the avatar is a button in the `Tab` order. Set `aria-label` to the person’s name. The localized default name (“Avatar” in English) does not identify anyone.
- Images and status marks are hidden from screen readers. Include meaningful status in the name, for example “Maria Clark, online.”
- With `label`, the visible `heading` and button’s `aria-label` should convey the same name. One labels the button and the other remains visible next to it.
- The `card` template has no button. Set `image-alt` for the image’s alternative text.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `size` | string | `1` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3` | The avatar's size on the ladder: 1/4 and 1/3 for a mark beside small text, 1 the default, 2 and 3 for a profile. On a desktop 16 / 24 / 32 / 40 / 48 / 56 px for 1/4 to 3; 1/4 is 16 on every screen and at every density (owner decision C132 (5)); in a compact region (data-sf-density="compact") every step from 1/3 up moves one down the avatar's ladder, 16 / 20 / 24 / 32 / 40 / 48; the phone ladder is 16 / 20 / 28 / 36 / 44 / 52. Initials are two letters from 1/3 up and one at 1/4 (owner decision C152 (3)). |
| `line` | string | empty | empty, `1/2`, `1`, `2` | Takes the text line of this form size instead of a control height, for an avatar beside a label in a row or a table cell. |
| `shape` | string | `circle` | `circle`, `square` | circle (the default) for a person; square for an organisation, a project, a group or a channel, a bot or an app (owner decision C152 (4)). The square's corner grows with the step: 4 px at 1/4 and 1/3, 8 at 1/2 and 1, 12 at 2 and 3. |
| `href` | string | empty | — | Makes the avatar a link to this address (a profile): one Tab stop, named by the person (owner decision C152 (1)). Without it the avatar is a picture -- role img with the name, no Tab stop, no hover ring -- unless it has an action of its own: the trigger of a menu or a popover (slot="trigger", or aria-haspopup on the host) is a button. |
| `image-url` | string | empty | — | The picture's address. The initials of text (or of heading), else the placeholder glyph, stand under it: the photo fades in over them when it has come and is dropped when it fails (owner decision C152 (2)). Empty: the initials, else the glyph (icon, person by default). |
| `image-alt` | string | empty | — | The picture's alternative text, when the picture says something the visible name does not. |
| `no-wrap` | boolean | no | — | Keeps heading and description on one line each in the label and card templates, cut with an ellipsis when the place is narrower; in the label template the full text is each line's title. Without it they wrap, a word longer than the line included. |
| `text` | string | empty | — | The initials drawn when there is no picture, and under a picture until it comes; empty takes them from heading (legal forms, titles and name particles skipped; an address gives the first letter before “@”). At size 1/4 one letter is drawn. |
| `icon` | string | empty | — | The placeholder's glyph (a Material Symbols name) for a bot, a system or a service: shown when there is no picture and no text, in place of the initials of the name, which still names the avatar. Empty: the initials of the name, else person. Drawn on the neutral plate, as the person glyph is. |
| `hue` | string | empty | empty, `auto`, `red`, `orange`, `amber`, `yellow`, `lime`, `green`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `pink`, `brown`, `gray` | The hue of the static palette the initials are drawn in (owner decision C17): the plate is the hue's container, the ink its on-container. Empty: the neutral look. auto: one of eight hues (pink, amber, lime, green, teal, sky, indigo, purple) picked from the name (heading, else aria-label, else text) by a fixed hash, the same in every browser and on a server; no name, the neutral look. Only initials take a hue: an image and the placeholder stay as they are. The card template without a photo draws the initials on the hue too, auto when hue is empty (owner decision C124). --sf-avatar-background-color and --sf-avatar-color still win. |
| `expressive` | boolean | no | — | The decorative level (owner decision C91, level 2): initials with a hue on an avatar of 64 px or more (C65: covers only on placeholders from 64) stand on a cover of that hue -- the plate stepping into a second container step towards the far corner -- under the same ink. The size ladder ends at size 3 (56 px), so its avatars stay flat; an avatar sized to 64 px or more takes the cover. A photo, the placeholder and the neutral look stay flat. Off by default; data-sf-style="expressive" on the root or a container turns it on for every avatar under it, data-sf-style="strict" turns it off again. |
| `status` | string | `none` | `none`, `online`, `away`, `offline`, `company`, `verified` | Corner indicator: `online` for a dot, `away` for an outlined ring when requested by the host, `company` or `verified` for the corresponding icon. `offline` leaves the corner empty because gray dots can imply activity in a long list (C152 (5)). `none` also hides the indicator. The accessible name includes the localized online, away, or offline status. |
| `heading` | string | empty | — | The person's name: printed in the label and card templates, the source of the initials, and the avatar's accessible name when aria-label is not given. |
| `description` | string | empty | — | The line under the name in the label and card templates: a role, a team. |
| `meta` | string | empty | — | A short fact in the card template, such as a city, with meta-icon before it. |
| `meta-icon` | string | empty | — | The glyph before meta in the card template (a Material Symbols name). |
| `card-variant` | string | `square` | `square`, `portrait` | The card template's picture: square (the default) or portrait, a tall picture over the text. |
| `disabled` | boolean | no | — | Draws the avatar unavailable and, where it is a button, makes it inert. |
| `badge-count` | string | empty | — | A positive integer displays a badge. Zero or empty hides it. Values above badge-cap display the threshold plus a plus sign, such as “99+.” The avatar’s accessible name and badge tooltip include the exact count, for example “Anna Bell, 3 unread.” A size 1/3 or 1/2 anchor displays a dot. |
| `badge-dot` | boolean | no | — | Indicates new activity with a dot. Without badge-count, it has no number. With a count, the count appears as a dot. The accessible name includes its text equivalent (“new” by default), which badge-label can override. |
| `badge-cap` | integer | `99` | 1 or greater | The largest count drawn as a number; a larger one reads “&lt;cap>+”. |
| `badge-label` | string | empty | — | Badge text for screen readers and the tooltip. For a dot, supply a full phrase such as “new activity.” For counts, separate plural forms with “\|” and use `{count}`, for example `{count} unread item\|{count} unread items`. |
| `aria-label` | string | empty | — | Empty: the heading, else the text, else the word of the page's language ("Avatar" in English). |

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
| Tag | `<sf-avatar>`, contract `smart.avatar`, version `1.8.8` |
| Distribution | Framework release `ui-87018fb0417e` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Documented and tested in its own scenario. Product verification is pending, and future releases may change the component. |
| Before the code loads | No skeleton. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as an image. Provide a label or `aria-label`. Keyboard: `Tab`. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/avatar` |
| Class rule | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-avatar` |

## See also

- [Class-based avatars](/en/components/content/avatars/) — the same appearance in static markup.
- [Avatars](/en/smart/content/avatars/) — preset avatar combinations.
- Recipe: [Mail and conversation list](/en/recipes/find/mail-chat-list/).
