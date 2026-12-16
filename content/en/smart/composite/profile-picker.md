---
title: "Profile picker"
description: "Select, create, rename, delete, and reset profiles in one panel. The site owns the profiles and permissions."
---

# Profile picker

:badge[sf-profile-picker]{variant=outline scheme=on-surface size=1/2} :badge[1.9.3]{variant=outline scheme=on-surface size=1/2}

The profile picker manages menu profiles, record views, and other named profiles in one place. When closed, it looks like a field labeled “Profile: Standard.” Users can manage profiles directly in the open panel. The admin menu and Larena’s property view both use it.

## Example

:::example {id="smart-components/profile-picker/overview" label="Profiles"}
:::

## Markup

Set the label and current profile in markup. Supply the list of profiles and permissions from application code:

```html
<sf-profile-picker label="Profile" current="regular" resettable></sf-profile-picker>
```

Use `label` for the local name of a profile, such as “Profile” or “View.” It defaults to “Profile” in the page language. `current` identifies the selected profile. Set `resettable` to show “Reset to default” at the bottom of the panel. Set `message` to explain why the site rejected the most recent action.

Set these properties in code:

- `profiles` is a list of `{id, label, shared, builtin, editable}` objects. Users can select a profile with `editable: false` but cannot change it. A `builtin` profile is a default profile that users cannot rename or delete.
- `rights.create` is a `{personal, shared}` object specifying which types of profile the user can create. Each user can have one personal profile. If one already exists, the site passes `personal: false`.

## Variants

### Size

`size` accepts `1/2` (the default in this example) or `1`.

:::example {id="smart-components/profile-picker/sizes" label="Size"}
:::

## States

### Disabled

Set `disabled` to disable profile selection.

:::example {id="smart-components/profile-picker/state-disabled" label="Disabled"}
:::

## Behavior

### Inside the panel

- Each row shows an icon for the profile type (a person for a personal profile or a group for a shared one), the name, and a “Personal” or “Shared” label. A check mark identifies the current profile.
- Rename and Delete actions appear in each row. Users confirm deletion in the row itself. A locked profile shows a lock icon. The default profile omits these actions.
- “New profile…” opens a form inside the list with a name field and a Personal or Shared choice. The new profile starts as a copy of the current one.
- “Reset to default” appears at the bottom when `resettable` is set.

Use `open()`, `close()`, and `toggle()` to control the panel from code.

### The site owns profiles and permissions

The picker emits the user’s request and waits for the site to update the list. The site responds with updated `profiles` and `current`, or explains a rejected action in `message`.

```js
const picker = document.querySelector('sf-profile-picker');
picker.profiles = [
  {id: 'regular', label: 'Default', shared: true, builtin: true},
  {id: 'editors', label: 'Editors', shared: true},
  {id: 'mine', label: 'Mine', shared: false},
];
picker.rights = {create: {personal: false, shared: true}};
picker.setAttribute('current', 'regular');
picker.addEventListener('sf-profile-picker-select', (event) => openProfile(event.detail.id));
```

| Event | `detail` | User request |
|:---|:---|:---|
| `sf-profile-picker-select` | `{id}` | Select a profile. |
| `sf-profile-picker-create` | `{label, shared, from}` | Create a profile by copying `from`. |
| `sf-profile-picker-rename` | `{id, label}` | Rename a profile. |
| `sf-profile-picker-delete` | `{id}` | Delete a profile. |
| `sf-profile-picker-reset` | `{id}` | Reset a profile to the default. |

See [Former names](/en/guide/smart-components/names/) for earlier event names.

## Accessibility

- Use the arrow keys, `Home`, and `End` to navigate rows. `Enter` selects, `F2` renames, and `Delete` deletes.
- `Escape` closes the form first, then the panel.
- Default labels follow the page language.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `label` | String | — | — | The local name of a profile, such as “Profile” or “View.” Defaults to “Profile” in the page language. |
| `size` | String | `1` | `1/2`, `1` | Size step for the trigger, rows, and panel. The default step is `1`. Compact admin interfaces get a smaller step from `data-sf-density` and phones from the responsive size scale (C22). Explicit `1/2` is also supported. |
| `resettable` | Boolean | False | — | Show the action to restore shared defaults at the bottom of the panel. |
| `message` | String | Empty | — | Explain why the application rejected the last action. The message appears in the panel. |
| `disabled` | Boolean | False | — | — |
| `current` | String | Empty | — | ID of the current profile. |
| `profiles` | List | — | — | Application-supplied profiles, `[{id, label, shared, builtin, editable}]`. Users cannot rename or delete a `builtin` profile. They can select a profile with `editable: false` but cannot modify it. The picker leaves list updates to the application. |
| `rights` | Object | — | — | Allowed profile types for creation, `{create: {personal, shared}}`. If neither type is allowed, the picker omits the new profile action. `resettable` controls the reset action separately. |

#### Shared component attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `template` | String | `default` | — | Rendering template name. `default` selects the built-in template. |
| `root-class` | String | Empty | — | Additional CSS classes for the rendered element. |
| `root-style` | String | Empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a corresponding camelCase element property, such as `iconStart` for `icon-start`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Description |
|:---|:---|:---|
| `open()` | Object | Open the panel. |
| `close()` | Object | Close the panel. |
| `toggle()` | Object | Open or close the panel. |

### Events

Events fire on the element itself and bubble. Event names use verbs from the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for shared base element events.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-profile-picker-select` | `{ id: string, ids: array }` | — |
| `sf-profile-picker-create` | `{ label: string, shared: boolean, from: string, kind: "personal" \| "shared" }` | — |
| `sf-profile-picker-rename` | `{ id: string, label: string, title: string }` | — |
| `sf-profile-picker-delete` | `{ id: string, ids: array }` | — |
| `sf-profile-picker-reset` | `{ id: string }` | — |

### About this component

| | |
|:---|:---|
| Tag | `<sf-profile-picker>`, contract `smart.profile-picker` version `1.9.3` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Trial component. It works in Studio, has yet to be tested in products, and may change in future releases. |
| Before the code loads | A block skeleton reserves space while the code loads (the server writes `data-sf-skeleton="block"`). See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a menu. Provide a label or `aria-label`. Keyboard controls: ↑, ↓, Home, End, Enter, Space, F2, Delete, and Esc. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/profile-picker` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-profile-picker` |

## See also

- [Property view](/en/sets/view/properties/)
- [Admin menu](/en/sets/admin/admin-menu/)
