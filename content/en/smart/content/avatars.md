---
title: "Avatars"
description: "Display preset avatar combinations for a person with a source link, a group, a labeled avatar, or a profile."
---

# Avatars

:badge[sf-avatar-group]{variant=outline scheme=on-surface size=1/2} :badge[1.5.3]{variant=outline scheme=on-surface size=1/2}

Choose from a person with a source, a group with an overflow count, an avatar with two label lines, or a profile avatar. For a single avatar, a labeled avatar, or a card, use [Avatar](/en/smart/content/avatar/) for its accessible name and full range of sizes.

For static markup without JavaScript, see [class-based avatars](/en/components/content/avatars/) for individual avatars, groups, labels, and cards.

## Example

:::example {id="smart-components/avatars/overview" label="Person and source"}
:::

## Markup

Select the combination with `template`, then set its attributes:

```html
<sf-avatar-group template="user" name="Anna Belova" source="simai.ru"></sf-avatar-group>
```

- `user` uses `image-url` for the image, `name` for the person, and `source` with a link icon for the source.
- `group` uses `avatars` for the row of avatars and `avatars-more` for the overflow count.
- `label` uses `avatar-url` for the image and `label-text` and `label-second-text` for two lines of text.
- `profile` displays a profile image with a verification mark.
- `default` displays one avatar from `image-url`. Add `active` for a presence dot or `check` for a verification mark.

These templates share the styles and sizes of `<sf-avatar>`. For a single avatar, you can use `<sf-avatar>` directly.

## Behavior

### Pass data in one attribute

Set values by individual attribute or together as JSON. `fields` accepts the same fields in camelCase or snake_case (`imageUrl`, `label_text`, `avatars`). `property` accepts sizes (`roundSize`, `labelSize`, `profileSize`). An explicit attribute overrides its JSON field. Available size steps include `1/4`, `1/3`, `1/2`, `2`, and `3`.

```html
<sf-avatar-group template="group"
  avatars='[{"imageUrl": "/team/anna.jpg", "name": "Anna Bell"}, {"imageUrl": "/team/ivan.jpg", "name": "Ivan Cole"}]'
  avatars-more="5"></sf-avatar-group>
```

## Accessibility

- All template images are decorative (`alt=""`). Visible text identifies the person: `name` in the `user` template and `label-text` in the `label` template.
- Each group member is an image with an accessible name from the member’s name or initials. To open a profile, provide a link that identifies the person.
- The group’s accessible name includes the total member count. With more than four entries in `avatars`, the +N button opens the supplied member list in an `sf-popover`. If only `avatars-more` supplies the extra count, +N is plain text.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `fields` | string | empty | — | JSON text for fields also available as individual attributes below (imageUrl, avatarUrl, avatarSize, active, check, name, source, labelText, labelSecondText, avatars, avatarsMore). An explicit attribute overrides its corresponding field. |
| `property` | string | empty | — | JSON text for sizes also accepted by `round-size`, `label-size`, and `profile-size`. |
| `image-url` | string | empty | — | The picture of the default, user and profile templates. |
| `avatar-url` | string | empty | — | The picture of the label template. |
| `avatar-size` | string | empty | — | The avatar's size step in the default and user templates (1/4 ... 3; the former words tiny, small, big and extra_big still read). |
| `check` | boolean | no | — | Draws the verified badge on the default template's avatar. |
| `name` | string | empty | — | The person's name in the user template. |
| `source` | string | empty | — | The line under the name in the user template, with a link glyph: where the person comes from. |
| `label-text` | string | empty | — | The title of the label template. |
| `label-second-text` | string | empty | — | The line under the title in the label template. |
| `avatars-more` | string | empty | — | Number of members beyond the supplied avatars. It adds to the “+N” count and the group name (“Members: N”). Without an underlying list, “+N” is plain text. A short text value is displayed as supplied. |
| `round-size` | string | empty | — | The avatars' size step in the group template (and in the default one when given). The avatars overlap by 4 px up to size 1 and 8 px at 2 and 3; the cut-out between them is the presence point's ring, 2 px from 1/2 (C132). |
| `label-size` | string | empty | — | The avatar's size step in the label template. |
| `profile-size` | string | empty | — | The profile template's avatar size step: 2 or 3 (the former words small and big still read). |
| `active` | boolean | no | — | Draws the online badge on the default template's avatar; check (verified) wins when both are set. |
| `avatars` | list | `[]` | — | The group's people (owner decision C152 (6)): each an image (over its initials), its initials (text), its name -- which names the avatar, gives the initials and the hue of the name and shows in a tooltip -- a presence status (online, away) and a named hue. Up to four are shown; with more than four the fifth place is “+N”, a button that opens the list of everyone. The attribute takes the list as JSON text too. |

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
| Tag | `<sf-avatar-group>`, contract `smart.avatar-group`, version `1.5.3` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Documented and tested in its own scenario. Product verification is pending, and future releases may change the component. |
| Before the code loads | No skeleton. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a group. The component sets its accessible name. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/avatar-group` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-avatar-group` |

## See also

- [Avatar](/en/smart/content/avatar/) — one avatar with a name, status, and label.
- [Class-based avatars](/en/components/content/avatars/) — avatars in static markup.
