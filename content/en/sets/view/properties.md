---
title: "Record card"
description: "View and edit one object’s fields by section and area, saving each area in one revision through the application."
---

# Record card

:badge[sf-view-properties]{variant=outline scheme=on-surface size=1/2} :badge[1.33.1]{variant=outline scheme=on-surface size=1/2}

The property view is a card for one object, such as an order, product, profile, or site settings. Fields form areas, and areas form sections. A user reads the card and edits a whole area. The application saves the changes in one write. Use this component for a single record and a [data view](/en/sets/view/table/) for multiple records.

**Part of the `view` set.** [SIMAI View](/en/sets/view/) (`simai/ui-view`, npm `@simai-studio/view`) distributes this component separately from the SIMAI Framework release under the [Pro license](/en/sets/licence/). See [Data views](/en/sets/view/#set-release) for component versions in the set release.

## Example

:::example {id="smart-components/property-view/overview" label="Solution card"}
:::

## Usage

### Load the set

Declare `data-sf-sets="view"` on the core script to load the component from the `view` set (see [Load the set](/en/sets/connect/)). Projects pinned to the legacy `pro` package load their own copy as described under [Pro](/en/pro/).

### Record and property port

The application owns the data. Markup identifies only the object: `record-id` specifies the object to read, and `collection` is its type in the application vocabulary. The application supplies values, revision, permissions, and endpoints via `simai.property-view-port`. Changing `record-id` loads the new object and discards the previous object’s state.

The port is an object with `version`, `capabilities`, and a `raise(intent, payload, {signal})` method returning the application response. The component accepts port versions `1.0.0` through `1.22.1`. Pass the port to `setHostPort` or supply it in response to `sf-host-port-request`, which fires on connection if no port is set.

The example above acts as the application: `record.load` supplies a record and `group.save` accepts changed fields and returns the next revision. Select the pencil beside an area, change a value, and save. The panel stays in edit mode until it receives the response.

### Capabilities and intents

`capabilities` lists what the application supports. The component shows controls only for supported capabilities. When the application lacks a capability, the corresponding field remains read-only.

| Intent | Capability | Trigger | `applied` response |
|:---|:---|:---|:---|
| `record.load` | — | On connection and when `record-id` changes | `{answer, record}` |
| `group.save` | — | Saving an area | Record at the next revision |
| `record.save` | — | Saving the entire object in `edit` mode | Record at the next revision |
| `record.create` | — | Creating an object in `create` mode | Created record |
| `record.delete` | — | Deleting, if `record.actions` includes `record.delete` | Deletion confirmation |
| `field.options` | `field-options` | A reference field opens its candidate list | One page of options |
| `field.upload` | `field-upload` | The user selects a file, one intent per file | Saved file |
| `record.open` | `record-open` | The user activates a reference value | `{answer}` |
| `view.save`, `view.reset` | `view-settings` | The user changes the layout or resets a layer | Layout at the new revision |
| `view.profile`, `view.create`, `view.rename`, `view.delete` | `view-settings` | Managing named views | Record through the selected view |

The response has a `answer` field containing `applied`, `conflict`, `refused`, or `unavailable`. On save, `conflict` preserves the draft and shows the application message (or `conflict-text`). `refused` with a `errors` map places errors beside the corresponding fields. `unavailable` puts the card into its error state. If the record revision has changed, the application can reject a save with `refused` or `conflict`, both with reason `revision_moved` and the current revision. The card handles both responses.

### View, edit, and create modes

The same surface works for any object. Its controls depend on the `mode` mode and the permissions in the record.

- `view` displays the object without editing, a footer, deletion, or layout customization regardless of permissions.
- `auto` (default) displays the object and offers permitted operations: editing if `record.actions` includes `record.edit`, lifecycle actions, and writable view layers.
- `edit` opens every area for editing and saves the entire object in one `record.save` intent against one revision.
- `create`: `record.load` in `create` mode returns an empty object arranged according to the collection layout. All fields are open. One `record.create` intent creates the object. The component then displays it in `auto` mode. The application can navigate to the new object’s page.

Cancel in `edit` and `create` modes emits `sf-property-view-cancel`. An inline card discards the draft. A panel (`panel`) requests closure in the same way as its close button and `Escape`: it emits `sf-property-view-close` with reason `cancelled` and the number of unsaved fields. It retains the draft until the application removes the panel, so declining the application’s confirmation preserves all input. These modes require port version `1.12.0`.

The example uses `edit` mode. All areas are open and Save sends the entire order in one `record.save` intent.

:::example {id="smart-components/property-view/edit" label="Order in edit mode" preview=sandbox log="sf-property-view-state sf-property-view-cancel" log_console=true log_open=false}
:::

### Save an area

Edit and save an entire area together. One click sends one `group.save` intent against one revision. Moving focus or changing a single field does not submit it. The intent carries only changed fields and the revision read at load time. The application compares revisions.

```js
{
  record_id: 'record-00829e9f',
  collection: 'docs.demo_solutions',
  section: 'main',
  group: 'main',
  values: { title: 'New title' },
  revision: 4
}
```

#### Save with confirmation

An application can require confirmation before saving, for example when changes affect other objects. It refuses `group.save` or `save` with reason `confirm_required` and a `confirm` object containing `summary`, a user-facing explanation, and `digest`, a fingerprint for this exact save. No write has occurred. The component shows `summary` and retains the draft. After confirmation it repeats the same save with `confirm` set to `digest`. The application checks the fingerprint against the described save. If it has expired, the application requests confirmation again.

```js
// Application response to the first save
{ answer: 'refused', reason: 'confirm_required',
  confirm: { summary: 'The contract type will change for 12 records', digest: 'c41f…' } }
```

Change the product type and save. The application asks for confirmation before applying the change.

:::example {id="smart-components/property-view/confirm" label="Save with confirmation" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Record structure

```js
{
  record_id: 'record-00829e9f',
  collection: 'docs.demo_solutions',
  revision: 4,
  sections: [
    { key: 'main', label: 'General', groups: [
      { key: 'main', label: 'General', columns: 2, fields: [
        { key: 'title', label: 'Title', propertyType: 'string', value: '…', width: 'half', required: true },
      ] },
    ] },
  ],
}
```

`sections` is required even for a single section. A single section appears without a section list. A field spans half or all of the area (`width`), and an area uses one or two columns (`columns`). `propertyType` determines the renderer independently of the component name. See [Fields by property type](/en/guide/smart-components/field-renderers/) for property types, values, and editors. A multivalue field (`choices`) wraps its labels in read mode, each sized to its text. In edit mode, 13 or more options use a checkbox list.

Sections, areas, and fields with `rare: true` stay hidden until `show-rare` is set. The application always sends them, so revealing infrequently used fields requires no reload and leaves their values intact. Fields with `hidden: true` are omitted.

### Sections and layout

Use `sections-as="list"` for a section list alongside the fields on a settings screen with many sections. Use `sections-as="tabs"` for tabs above the fields on a record with a few sections. On narrow screens, a section opens on its own screen with a back button to return to the list (`back-label`).

The header and footer stay fixed. Only the section and field columns scroll.

The example displays sections as tabs. The apartment field under Delivery and the Internal area under History are infrequently used. Select Show infrequently used fields to reveal them.

:::example {id="smart-components/property-view/sections" label="Tabbed sections and infrequently used fields" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Panel beside the list

`panel` displays the card in a nonmodal panel alongside the list that opened it. The list remains visible and interactive. `panel-label` supplies both the title and the accessible name. Set the width with `panel-size` (`1/2`, `1`, `2`, `full`) or an exact length in `panel-width`.

The panel reserves its full width step (44, 52, or 64 characters for `1/2`, `1`, or `2`) for fields. The section column adds width beside it. On a wide screen a `1` panel with a section column uses 416 + 240 px, leaving all 416 px for fields. If the combined width would exceed 60% of the viewport, sections become tabs above the fields and the panel retains its width step. The layout updates on resize. On phones the panel fills the screen. Horizontal tabs never appear inside the section column.

:::example {id="smart-components/property-view/record-panel" label="Record panel with sections" preview=sandbox log_console=true log_open=false}
:::

The panel header offers actions permitted by the application.

- Close emits `sf-property-view-close` with `{reason, record_id, unsaved_fields}`. The application closes the panel (see Closing the panel below).
- The favorite star emits `sf-property-view-favourite` with `{record_id, collection, favourite}`. It updates when the application sets `favourite`. When pressed, this toggle button has a soft primary background and a thin border. The star stays outlined directly after the single-line record title.
- Copy link, available when the record has `address`, emits `sf-property-view-address-copy` with `{address, url, copied, record_id}`.
- Open on a separate page, available with `address` and the `record-open` capability, emits `sf-property-view-open-full` with `{address, record_id}`.
- Delete is available when `record.actions` includes `record.delete`. After the response, the card emits `sf-property-view-delete` with `{record_id, collection, revision, answer}`. The application decides whether to ask for confirmation. The legacy `sf-property-view-delete-record` event follows until 2026-12-01.

#### Closing the panel

The application handles all panel closures. Each exit path emits `sf-property-view-close`, and `reason` identifies the trigger.

| `reason` | When |
|:---|:---|
| `close` | The user clicks the close button in the header |
| `escape` | The user presses `Escape` with no calendar or list open in the panel |
| `cancelled` | The user selects Cancel in `edit` or `create` mode |
| `deleted` | The user deletes the record from the panel menu |

All exit paths calculate `unsaved_fields` the same way. It includes changed fields and partially entered values, such as the date portion of a date-time field with no time yet. The focused field commits its input first, so a time typed without leaving the field counts too. The application decides whether to ask “Close? Your changes will be lost.”

```js
view.addEventListener('sf-property-view-close', async (event) => {
  const {unsaved_fields: unsaved} = event.detail;
  if (unsaved > 0 && !(await confirmClose())) return;
  view.remove();
});
```

Activating a reference raises `record.open` and emits `sf-property-view-open` with `{field, value, answer}`. Card state changes (loading, ready, editing, error) emit `sf-property-view-state` with `{state, message}`.

Close the panel with the close button or `Escape`. The log shows the reason and unsaved field count, and the page hides the panel.

:::example {id="smart-components/property-view/panel" label="Order panel and close behavior" preview=sandbox log="sf-property-view-close" log_console=true log_open=false}
:::

### Named views

Each view is a complete layout with a stable identifier. The user selects from a flat list such as Standard, Expert, Sales, and Personal. Shared and personal layers resolve inside the selected view. The record includes the list of views.

```js
view: {
  profiles: [
    {id: 'default', label: 'Standard', shared: true},
    {id: 'expert', label: 'Expert', shared: true},
    {id: 'mine', label: 'Personal', shared: false}
  ],
  profile: 'default',
  layers: { … },
  editable: ['personal']
}
```

- Renaming a view changes its label only. Its ID and all references remain valid.
- `shared` identifies the owner. Everyone can see shared views, while personal views are visible only to their owners. `editable` specifies who can write the shared layer.
- The selected view is a user preference (port 1.13.0). The application stores it per user and collection and uses it for `record.load` and `record.open` responses until the user chooses another view or the view is deleted. Reloading restores the selection.
- When a single view is available, the component omits the selector.
- The last shared view cannot be deleted. The component hides Delete and the application rejects a direct request.

The following decisions belong outside the component.

- Default view: the application chooses the initial view or a fallback after deletion, for example based on the user’s group.
- Selection persistence: the application stores the user’s selection so it works across browsers.
- View inheritance: each view defines its complete layout.

| Intent | When | Application response |
|:---|:---|:---|
| `view.profile` | User selects a different view | Record read through that view. The application remembers the selection per user and collection. |
| `view.create` | User creates a view | Record read through the new view. The application assigns its ID. |
| `view.rename` | User changes the label | Record with the same view ID |
| `view.delete` | User deletes a view | Record read through the new current view |

The example has three shared product views. Standard hides cost and supplier, Sales puts price and stock first, and Expert shows all fields. Use Customize view to create, rename, or remove views. The log shows the resulting intents.

:::example {id="smart-components/property-view/views" label="Product card views" preview=sandbox log_console=true log_open=false}
:::

### Customize the view layout

If the application declares `view-settings` and the user can write at least one layer, the header offers Customize view (`configure-text`). In layout mode:

- Drag fields between groups or onto a section in the list on the left. In a narrow panel where the section list occupies its own screen, moves are limited to groups.
- Reorder groups by dragging or using Move up and Move down.
- Use controls beside groups and fields to add, rename, or delete an area or remove a field from one. Rename a section, change its icon, or delete it to move its areas to a remaining section.
- Fields absent from the view appear under Unplaced. Removing a field moves it there and preserves its value.
- Field settings set the field’s width (full or half a row), display name in this view, template, and hint.

Each change immediately sends `view.save` with the target layer (shared or personal) and its revision. Done exits layout mode. Cancel restores the layout from the start of the session. Reset asks for confirmation, then uses `view.reset` to remove the entire layer and reveal the layer below. If another user changed the layer, the component reloads the layout and reports the change (`view-conflict-text`). Read-only layers are disabled with a reason from the application.

In the example, the department’s shared view hides the Lawyer field and is read-only for the current user. Select Customize view to move a field, rename an area, or move a field to Unplaced. Each change saves to the personal layer via `view.save`. Reset removes that layer.

:::example {id="smart-components/property-view/layout" label="Contract layout" preview=sandbox log_console=true log_open=false}
:::

### Lookup fields

A `lookup` value comes from an application-managed directory: `{value, label}`, or a list of values with `multiple`. For a small directory, `options` supplies options with the field for local selection. For a large directory, the field identifies it in `source`. The component requests options via `field.options` with `source` and `limit`. The application pages and searches the entire directory. In read mode the field shows the value labels without opening a selector.

```js
{ key: 'region', label: 'Region', propertyType: 'lookup', source: 'regions',
  value: { value: 'ru-tat', label: 'Tatarstan' } }
```

In this example, warehouse type uses a short local list. Region uses a larger directory with five options per page from the application.

:::example {id="smart-components/property-view/lookup" label="Local and application-backed lookups" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Conditional fields

A field’s `when` controls visibility, required state, and availability. Keys `visible`, `required`, and `enabled` each specify a condition on other visible form values. A condition is `{field, op, value}` with operators `eq`, `ne`, `in`, `not_in`, `empty`, and `not_empty`. Combine conditions with `all`, `any`, and `not`. The component reevaluates them during editing. A conditionally hidden field keeps its value but is omitted from rendering and saving. `required` marks the field required. The application validates the value. `enabled: false` disables the field like `readonly`.

```js
{ key: 'valid_until', label: 'Valid until', propertyType: 'date',
  when: {
    visible: { field: 'type', op: 'eq', value: 'framework' },
    required: { all: [
      { field: 'type', op: 'eq', value: 'framework' },
      { field: 'valid_until', op: 'empty' } ] } } }
```

Start editing and change Purchase type to Retail. The contract number and expiration date disappear, and the discount field becomes disabled.

:::example {id="smart-components/property-view/when" label="Conditional contract fields" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Field hints

A field’s `hint` appears beside its label as a [help mark](/en/smart/feedback/help-mark/). Activate the question mark by click, touch, `Enter`, or Space to display the hint and announce it in a polite live region. The hint is also the mark’s accessible name, so screen readers announce the same text on focus. The package loads `sf-help-mark` automatically.

Select “?” beside a field label to read its hint.

:::example {id="smart-components/property-view/hints" label="Hints for settings fields" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Date and time

The `date`, `datetime`, and `time` fields use a single `sf-input-date` control in the corresponding mode. For `datetime`, enter the date and time together, for example “15.11.2026 10:30”. The calendar shows the time row below the day picker. The `time` mode shows only the time control. Its accessible name comes from the field label.

The application supplies an ISO 8601 value. Changing only the date preserves the record’s time and time zone. Changing the time preserves the zone. A new value without a zone is saved without one. Fields left untouched or restored to their original value are omitted from the save. The control emits only complete values. A `readonly` datetime field is displayed for reading.

In read mode, SIMAI Framework uses `format-date` to display the value in the page’s language unless the application formats it through `formatFieldValue`. Edit the promotion period to see the combined date and time field.

:::example {id="smart-components/property-view/datetime" label="Promotion start and end" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Labels

The component uses the page language for buttons, hints, and states. Override them with `*-text` and `*-label` attributes such as `edit-text`, `save-text`, `empty-text`, and `close-label` from the reference below, for example to supply domain-specific wording.

## Accessibility

- The card is a `region` region. Name it with `aria-label`. For a panel, use `panel-label`, which also appears in the header so users can identify the active record in a stack of panels.
- Fields and buttons use native controls and child smart components in normal `Tab` order. Each field has a visible label from `label`. The panel renders the label and passes it to date, phone, and yes/no controls via `aria-label` to avoid a duplicate label.
- Reloading the record preserves focus.
- Field-specific errors from a rejected save appear beside the fields. The action bar shows their count (`errors-text`).
- Icon-only controls for Close, Copy link, Favorite, and the “…” menu have accessible names in the page language. Override them with `close-label`, `copy-link-label`, `favourite-label`, and `menu-label`.

## API reference

This reference comes from the `view` package component manifest in release `view-576ff3348e33`, built on Framework release `ui-da57c86bfa12`. It updates with the release. To correct a description, update the manifest.

Each attribute has a corresponding camelCase element property, for example `search-placeholder` maps to `searchPlaceholder`. The property for `template` is `templateName`.

| | |
|:---|:---|
| Tag | `<sf-view-properties>` |
| Purpose | Displays one object by section, group, and field. Each field uses its type’s renderers. Data comes through a dedicated application port. A group is edited and saved as one revision on demand. Reference field candidates are paginated. This component displays one object and complements the data view, which displays a collection. |
| Contract | `smart.view-properties`, version `1.33.1` |
| Distribution | `view` package (`SF_BOOT_CONFIG.packages.view`) |
| [Lifecycle](/en/guide/smart-components/quality/#component-readiness) | Experimental. The API may change between releases. |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | `host-required` |
| Placeholder before the script loads | The server writes `data-sf-skeleton="record"` and renders its own skeleton while data loads (see [Reserve space before the script loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads)). |

### Attributes

- `template` — `string`. Default: `default`. Template for rendering the view.
- `root-class` — `string`. Empty by default. Custom CSS classes for the rendered element.
- `root-style` — `string`. Empty by default. Custom styles for the rendered element, for example `max-width: 20rem`.
- `add-field-text` — `string`. Opens a list of fields available to the group, including unplaced fields and fields in another group.
- `add-group-text` — `string`. Label for the button that creates an area at the end of the layout.
- `add-section-text` — `string`. Label for the button that creates a section.
- `back-label` — `string`. Back button from a section to the section list on narrow screens. On wide screens sections appear alongside groups.
- `cancel-configuring-text` — `string`. Label for the button that exits layout mode and restores the layout from the start of the session. Reset removes the layer instead.
- `cancel-name-text` — `string`. Name of the close button that leaves the name unchanged.
- `cancel-text` — `string`. Label for discarding input before anything is written.
- `changed-text` — `string`. Label preceding the count of changed fields in the action bar.
- `close-label` — `string`. Accessible name for the panel close control. Defaults to the page language and can be overridden.
- `collection` — `string`. Empty by default. Object type in the application’s vocabulary. The component passes it back without interpreting it.
- `collection-icon` — `string`. Empty by default. Icon beside the collection name, from the Framework icon font.
- `collection-label` — `string`. Empty by default. Collection name on a separate line above the record title. The port supplies the collection key. The application provides its readable name here.
- `configure-hint-narrow-text` — `string`. Layout mode banner text for a narrow panel, where the section list occupies its own screen and cannot receive dragged fields.
- `configure-hint-text` — `string`. Layout mode banner explaining how dragging works and that changes apply immediately.
- `configure-text` — `string`. Label for the customization button. Available only when the application supports layout customization and the user can edit at least one layer.
- `conflict-text` — `string`. Fallback conflict message when the application supplies none.
- `copy-link-label` — `string`. Accessible name of Copy. Available only when the application supplies a URL.
- `delete-text` — `string`. Label for the button that requests record deletion. Available only if record actions include `record.delete`.
- `done-configuring-text` — `string`. Exits layout mode. Changes are already saved, so no confirmation is required.
- `edit-text` — `string`. Label for editing a group. Overrides the default in the page language.
- `empty-record-text` — `string`. Empty state when the application returns a record with no visible content. Without it the empty frame can look like a loading state.
- `empty-text` — `string`. Text for an empty value. Overrides the default in the page language.
- `errors-text` — `string`. Label before the field error count after the application rejects a save.
- `favourite` — `boolean`. Default: `false`. Whether this record is a user favorite. The star reports the click and updates when the application writes back this value. The application persists it.
- `favourite-label` — `string`. Accessible name for the star beside the record title.
- `field-label-text` — `string`. Label in field settings for the field’s name in this view. The collection retains its original name, restored on layer reset.
- `field-settings-text` — `string`. Name of the panel for customizing field width, template, and hint in layout mode.
- `hidden-text` — `string`. Hides an item in this layer. Disabled if a higher layer already hides it. The application specifies this per item.
- `hide-rare-text` — `string`. Label for hiding infrequently used items again.
- `hint-text` — `string`. Hint stored for the field in this layer.
- `in-this-group-text` — `string`. Heading in the Add fields list for fields already in this area. Each location appears once above its fields.
- `inherited-text` — `string`. Marks a value inherited from the package or theme. Since the record has no override, changes to the source also change this value.
- `link-copied-label` — `string`. Copy button label while it shows a check mark, such as “Copied.” The button then returns to its usual state.
- `menu-label` — `string`. Accessible name for the “…” header menu.
- `move-down-text` — `string`. Moves a group down one position.
- `move-up-text` — `string`. Moves a group up one position within its section as an alternative to dragging.
- `new-group-title` — `string`. Initial name for a new area before the user enters one.
- `new-section-title` — `string`. Initial name for a new section before the user enters one.
- `no-match-text` — `string`. Message displayed instead of the list when no fields match the search.
- `open-full-label` — `string`. Accessible name for Open full page. Available only if the application provides a URL.
- `panel` — `boolean`. Default: `false`. Display the record in a nonmodal panel beside the originating list. The list remains visible and interactive.
- `panel-label` — `string`. Empty by default. Record title in the panel header and its accessible name. A visible heading identifies the record, especially in a stack of panels. The full header with collection and favorite star is configured separately.
- `panel-size` — `string`. Default: `2`. Values: `1/2`, `1`, `2`, `full`. Panel width. `1/2`, `1`, and `2` correspond to text measures of 44, 52, and 64 characters. At normal density the panel widths are 352, 416, and 512 px, leaving 320, 384, and 480 px inside the padding. A left section column adds to the width. `full` fills the screen. Record cards default to 64 characters.
- `size` — `string`. Default: `1`. Values: `1`, `1/2`. Size of text, field labels, headings, and buttons. `1/2` matches table size `1/2`.
- `mode` — `string`. Default: `auto`. Values: `view`, `auto`, `edit`, `create`. Surface mode. view displays the object without editing, footer, deletion, or layout customization regardless of permissions. auto offers the user’s permitted actions (record.edit, lifecycle actions, writable layers). edit opens all groups for one record.save. create loads an empty collection object via record.load in create mode, opens all fields, and submits one record.create.
- `personal-layer-text` — `string`. Name of the layer visible only to the current user. It appears among named views alongside Standard and Expert, so use a label that identifies the view.
- `rare-text` — `string`. Label next to the name of an item the collection marks as infrequently used.
- `record-id` — `string`. Empty by default. Object to read. Changing it reloads data via the port and clears previous object state.
- `remove-field-text` — `string`. Label for removing a field from an area. The field moves to Unplaced, where it can be restored.
- `remove-group-text` — `string`. Label for removing an area. Its fields move to Unplaced and remain available.
- `remove-section-text` — `string`. Label for removing a section. Its areas move to a remaining section.
- `rename-text` — `string`. Name for the pencil beside an area or section name in layout mode and for the input it opens.
- `reset-view-ask-text` — `string`. Confirmation before resetting a layer. Reset removes every customization in that layer and requires confirmation beyond a single click next to Done.
- `reset-view-text` — `string`. Restores the selected layer to the layout beneath it.
- `save-name-text` — `string`. Name of the check mark that saves the entered name to the layer.
- `save-text` — `string`. Label for saving the open group. One press saves one revision.
- `section-icon-text` — `string`. Name of the section icon selector in layout mode.
- `section-icons` — `string`. Empty by default. Available section icon names separated by spaces or commas, for example `star flag`. The default list contains 120 common icons. A custom list replaces it.
- `sections-as` — `string`. Default: `list`. Values: `list`, `tabs`. Display sections as a list to the left of the groups for many sections, or as tabs above the fields for a few sections. Since 1.22.0 the default depends on placement: list in a side panel (`panel`), tabs on a page. An explicit setting takes precedence. The side panel adds the section column width to preserve `panel-size` for fields. Its layout stacks vertically, a size `full` panel retains the column, and phones show a list of rows.
- `sections-label` — `string`. Accessible name of the section list. Overrides the default in the page language.
- `shared-layer-text` — `string`. Name of the layer visible to everyone. If a user cannot edit it, display it as disabled with the application’s reason.
- `show-rare` — `boolean`. Default: `false`. Shows sections, groups, and fields marked infrequently used by the application. This display option writes no data and leaves values unchanged.
- `show-rare-text` — `string`. Offers to show infrequently used items. Available only for records that contain one.
- `shown-text` — `string`. Label for showing or hiding an item in this layer.
- `unplaced-title` — `string`. Name of the area containing fields assigned to no group. Visible only in layout mode.
- `variant-text` — `string`. Selects a template variant from those the application offers for this field.
- `view-conflict-text` — `string`. Message shown when another user changes the layer and the layout reloads.
- `view-denied-text` — `string`. Fallback reason for a read-only layer when the application supplies none.
- `width-text` — `string`. Name of the toggle that makes the field span a full row instead of half.
- `view-profile-label` — `string`. Accessible name for the named view selector. Defaults to the page language.
- `add-view-text` — `string`. Label for saving the current layout as a new view. Defaults to the page language.
- `new-view-text` — `string`. Initial name of a new view. The name opens immediately for editing so it can be distinguished from existing views.
- `delete-view-text` — `string`. Accessible name for the Delete view button.
- `last-shared-view-text` — `string`. Reason shown on the disabled Delete button for the last shared view. Users without personal views need a shared view.
- `full` — `boolean`. Default: `false`. Displays the record as a page, with the panel inline (component.json settings.full).
- `open` — `boolean`. Default: `true`. The panel is visible while open and shown. `open=false` or `hidden` closes the drawer and removes it from the stack, or brings it back (component.json settings.open, simai/ui-pro#4).
- `edit` — `string`. Default: `group+quick`. Values: `group`, `group+quick`, `none`. Editing behavior. `group` opens one group at a time with its own Save button. `group+quick`, the default for editable records, also opens short fields near the value like table cells (single choice, date, time, yes/no, person, number, or a field declaring `quick`). Saving uses `group.save` with one value, the same revision, and confirmation. `none` is read-only. Edit all in the “⋯” menu opens all groups.
- `history` — `string`. Default: `auto`. Values: `auto`, `off`. Record change history. `auto` offers history when the host handles `record.history` (capability `record-history`). Select “⋯ → Change history” to open it one level deeper in the same panel. On a full screen at least 80rem wide it has a dedicated column. `off` never offers history.
- `modal` — `string`. Default: `auto`. Values: `auto`, `true`. Panel placement. From 64rem, `auto` places it beside the list (`sf-drawer` in the dock, list marked with `data-sf-drawer-dock-host`). The list remains active and other records open in the same panel. On narrower screens and phones it opens over a backdrop. `true` always uses a backdrop. A full-screen panel always overlays the page.
- `aria-label` — `string`. Empty by default.

### Properties in a layout document

A `smart.view-properties` node in a [layout document](/en/guide/layouts/building/smart-component/) (`simai.composition.document.v1`) accepts the following:

- Properties: `template`, `add-field-text`, `add-group-text`, `add-section-text`, `back-label`, `cancel-configuring-text`, `cancel-name-text`, `cancel-text`, `changed-text`, `close-label`, `collection`, `collection-icon`, `collection-label`, `configure-hint-narrow-text`, `configure-hint-text`, `configure-text`, `conflict-text`, `copy-link-label`, `delete-text`, `done-configuring-text`, `edit-text`, `empty-record-text`, `empty-text`, `errors-text`, `favourite`, `favourite-label`, `field-label-text`, `field-settings-text`, `hidden-text`, `hide-rare-text`, `hint-text`, `in-this-group-text`, `inherited-text`, `link-copied-label`, `menu-label`, `move-down-text`, `move-up-text`, `new-group-title`, `new-section-title`, `no-match-text`, `open-full-label`, `panel`, `panel-label`, `panel-size`, `size`, `mode`, `panel-width`, `personal-layer-text`, `rare-text`, `record-id`, `remove-field-text`, `remove-group-text`, `remove-section-text`, `rename-text`, `reset-view-ask-text`, `reset-view-text`, `save-name-text`, `save-text`, `section-icon-text`, `section-icons`, `sections-as`, `sections-label`, `shared-layer-text`, `show-rare`, `show-rare-text`, `shown-text`, `unplaced-hint-text`, `unplaced-title`, `variant-text`, `view-conflict-text`, `view-denied-text`, `width-text`, `view-profile-label`, `add-view-text`, `new-view-text`, `delete-view-text`, `last-shared-view-text`, `full`, `open`, `edit`, `history`, `modal`, `aria-label`.

Use the same values and types as the corresponding attributes. Supply strings as strings, for example `"size": "1"`. A number such as `1` is rejected with `schema_enum` or `schema_type`. Use `true` or `false` for Booleans.

### Methods

- `refresh()` — Returns `object`. The refresh action.
- `load(args?: object|string)` — Returns `object`. Reloads the object through the port.
- `editGroup(args: object)` — Returns `object`. Opens one group for editing.
- `cancelEdit()` — Returns `object`. Closes the open group and discards its draft without saving.
- `saveGroup(args?: object)` — Returns `object`. Saves the open group’s changed fields against one revision.
- `selectSection(args: object|string)` — Returns `object`. Opens one section.
- `closePanel(args?: object|string)` — Returns `object`. Requests panel closure. The application decides whether to close it.
- `copyAddress()` — Returns `object`. Copies the application-provided URL and reports whether the browser allowed it.
- `openFullPage()` — Returns `object`. Requests opening the object on a separate page.
- `confirmSave()` — Returns `object`. Repeats a save after confirmation with the fingerprint supplied by the application (port 1.14.0).
- `cancelConfirmation()` — Returns `object`. Returns from a requested confirmation to editing, preserving every draft value and sending nothing.
- `openHistory()` — Returns `object`. Opens record history one level deeper in the panel. Returns `unavailable` if the host does not handle `record.history`.
- `editField(args: object)` — Returns `object`. Edits one field. A short field opens a popover beside its value. Any other field opens its group and receives focus.
- `step(args: object)` — Returns `object`. Requests the next or previous record in the view (`sf-view-properties-step`). Prompts first if there is unsaved input.
- `setHostPort(host: object)` — Returns `object`. Connects an application adapter providing `raise(intent, payload, {signal})`, `version`, and `capabilities`.
- `changeField(field: object, value: any)` — Returns `object`. Records a field change. `undefined` reverts it so a save omits that field. Called by the edit template and unnecessary for application code.
- `getFieldOptionsPage(field: object)` — Returns `object` | `null`. The last page of candidates returned by the application for one field.
- `getFieldOptionSearch(field: object)` — Returns `string`. Text entered in one field’s selector.
- `setFieldOptionSearch(field: object, text: string)` — Returns `object`. Stores the input text without contacting the application.
- `loadFieldOptions(field: object, options?: object)` — Returns `object`. Requests a page of candidates for one field.
- `getFieldUploads(field: object)` — Returns `array`. Files currently uploading for one field in the format sf-file-upload reads.
- `startFieldUpload(field: object, items: array)` — Returns `object`. Passes selected files to the application, one intent per file.
- `retryFieldUpload(field: object, index: number)` — Returns `object`. Retries an upload for one failed file.
- `openReference(field: object, value: any)` — Returns `object`. Requests opening the reference the user activated.

### Events

All events fire on the element and bubble. See [Names and common terms](/en/guide/smart-components/names/) for the verbs used in event names. Shared base element events are listed under [Component model → Base interface](/en/guide/smart-components/model/#base-interface).

- `sf-view-properties-close` — `detail`: `{ reason: "close" | "escape" | "outside" | "cancelled" | "deleted" | "api", record_id: any, unsaved_fields: array, asked: boolean }`. The panel requests closure via Close, Esc, the backdrop, or Cancel, reporting how many changed or incomplete field values would be lost. Since 1.18.0 the card prompts for unsaved input first. `asked` is `true` if the user has already chosen Close without saving, so the host can skip a second prompt.
- `sf-view-properties-open-full` — `detail`: `{ id: any, address: string, record_id: any }`. The user requested the object on a full page at the URL supplied by the application.
- `sf-view-properties-saved` — `detail`: `{ id: any, revision?: string }`. Notification after a successful save (`group.save` or `record.save`): `{id, revision}`.
- `sf-view-properties-failed` — `detail`: `{ reason: string, message?: string }`. Notification after a record failed to load, `{reason, message}`: the application code (record-unknown for a stale reference) and its message.
- `sf-view-properties-open` — `detail`: `{ field: string, value: object, answer: string }`. Requests opening a related record, vocabulary §5 `open`: `{field, value, answer}`. The legacy `sf-property-view-open-record` fires once until 2027-01-01 (aliases.json).
- `sf-view-properties-delete` — `detail`: `{ collection: string, revision: string, answer: string, record_id: any }`. Deletion was requested and answered, vocabulary §5 `delete`: `{record_id, collection, revision, answer}`. The legacy `sf-property-view-delete-record` fires once until 2027-01-01 (aliases.json).
- `sf-view-properties-created` — `detail`: `{ collection: string|null, record_id: any }`. The creation form created an object. The application can navigate to it. The component shows the new object in auto mode.
- `sf-view-properties-cancel` — `detail`: `{ mode: "auto" | "edit" | "create", scope?: any, section?: string, group?: string }`. Editing was canceled and input discarded. A full form (`edit`, `create`) omits `scope`. The application decides what happens next, for example closing the panel. Canceling a single group includes `scope` `group` with its section and group so the application can track discarded changes.
- `sf-view-properties-state` — `detail`: `{ state: string, message: string }`.
- `sf-view-properties-address-copy` — No payload. The window URL was copied or the browser denied clipboard access.
- `sf-view-properties-favourite` — `detail`: `{ collection: string|null, favourite: boolean, record_id: any }`. The user selected the star. Reports the record, collection, and requested state. The component waits for the application to write favourite back.
- `sf-view-properties-step` — `detail`: `{ direction: "next" | "previous", record_id: any, next_record_id: any }`. Alt+↓ / Alt+↑ (or `step()`) requests the next or previous record from the view that opened the panel. A host declaring `record-neighbours` identifies the neighbor in its current view (`record.neighbours {record_id, collection}` returning `{listed, previous: {record_id}, next: {record_id}}`). The event carries it as `next_record_id` and the card opens it unless the page cancels the event. Otherwise the page opens the neighbor (`recordBeside` on `sf-view`) in the same panel by `record-id`. Unsaved input prompts for confirmation first.
- `sf-view-properties-history` — `detail`: `{ record_id: any }`. The history level opened. The card reads history via the port (`record.history`). The event notifies the page.
- `sf-view-properties-structure` — `detail`: `{ collection: string|null, section: string|null, group: string|null }`. New field in layout mode requests a change to the data structure. The card supplies the collection and placement, and the host opens the data owner’s field editor.
- `sf-host-port-request` — `detail`: `{ component?: object, context?: object }`. Requests the application port once per connection while the element has none. Applies to all components accepting `setHostPort`. Call `setHostPort` on the event target immediately or later to respond.

### Accessibility

- Role: region (`region`).
- Accessible name: required.
- Keys: standard form controls and nested components.
- Focus: Reloading preserves focus.

### Minimal markup

```html
<sf-view-properties collection="storage" record-id="42" aria-label="Record"></sf-view-properties>
```

### Source

- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-properties`
- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-properties/rule.js#name=cl-view-properties`

## See also

- [Data view](/en/sets/view/table/) — The collection that opens a record card.
- [Admin menu](/en/sets/admin/admin-menu/) — Administrative navigation from the `admin` set.
