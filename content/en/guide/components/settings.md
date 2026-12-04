---
title: "Settings and size"
description: "Component settings control appearance, status, content, size, and color scheme."
---

# Settings and size

This page covers the settings components share for appearance, status, content, and color scheme, along with the size scale they all use.

## Shared component settings

A setting controls one aspect of a component. The following sections list the canonical names and values for these settings.

### What each setting controls

A component can have several independent settings. Standard components express them through modifier classes. Smart components use the same setting names as attributes on the element.

| Name | What it controls | Example |
|:---|:---|:---|
| `appearance` | How the element is drawn | `sf-button--outline`, `sf-input--filled` |
| `status` | What the element communicates | `sf-alert--error`, `sf-badge--success` |
| `kind` | What the element contains or represents | Values such as `icon`, `avatar`, `checkbox`, and `file` |
| `size` | A step on the shared size scale | `sf-button--size-1`, `sf-input--size-2` |
| `scheme` | Which semantic color family to use | `sf-button--primary`, `sf-button--on-surface` |

Common values include:

- `appearance`: Buttons support `default`, `tonal`, `outline`, and `ghost`. Fields support `bordered` and `filled`.
- `status`: Messages share the values `neutral`, `info`, `success`, `warning`, and `error`. Buttons, icon buttons, and menu items have one status, `danger`, for a destructive action.
- `scheme`: `primary`, `secondary`, `on-surface`, and `on-surface-variant`.
- `size`: A step on the [shared size scale](#one-size-scale-for-all-components).

Settings can work together. For example, a tag can contain a checkbox (`kind`), indicate success (`status`), and use a ghost appearance (`appearance`).

### Color scheme and status

`scheme` selects a **color family**. Each appearance is available in every scheme. For example, `outline primary` and `outline on-surface` give a button the same outline appearance in different colors.

`status` specifies **what the element communicates**. A button supports only `status="danger"`, which marks a destructive action. A button takes one color modifier, so when a status is set, it takes precedence over the scheme:

```html
<!-- Delete: outlined button for a destructive action -->
<button type="button" class="sf-button sf-button--outline sf-button--danger sf-button--size-1">
  <span class="sf-button-text-container">Delete</span>
</button>
```

### Canonical names and compatibility

In markup, use the canonical setting names and values listed under [What each setting controls](#what-each-setting-controls). For details about how the Framework handles and retires previous names, see [Change lifecycle](/en/guide/connection/change-lifecycle/).

A previous setting name or value continues to work during its compatibility period. When an element specifies both the previous and canonical names, the canonical name takes precedence. You can find previous names in [Change lifecycle](/en/guide/connection/change-lifecycle/) and in the tables in the component reference.

**Choosing a setting.** Start with what you want to change. Use `appearance` to change how the element looks, `status` to indicate an error, and `kind` to change its content. If a component still offers only `type`, look at its supported values to see which of these purposes it serves.

### Behavior, HTML attributes, and component-specific settings

- `mode` controls **behavior**. For example, a dialog can load immediately or on demand, and a list can select or add tags.
- The native `type` attribute on `<input>` and `<button>` belongs to HTML.
- Individual components may also support `height` and `radius`. Changing `height` adjusts vertical padding and thus the control’s height while preserving its size step. Smart buttons use the `height` attribute. Class-based buttons use `sf-button--height-low`, `sf-button--height-high`, or `sf-button--height-highest`. The default height needs no class. See [Height](/en/guide/size-and-type/size-ladder/#height).

**See also:** [Change lifecycle](/en/guide/connection/change-lifecycle/) for compatibility and updates, [Height](/en/guide/size-and-type/size-ladder/#height), [One size scale for all components](#one-size-scale-for-all-components), and [A component and its smart counterpart](/en/guide/components/smart-twin/).

## One size scale for all components

All components use the [same size scale](/en/guide/size-and-type/size-ladder/), so components at the same step align without adjustment. Each component supports the steps it needs and uses the shared names. Each step sets the text line height, control height, icon size, and gap between an image and its label.

**A field and a button with the same `size` have the same height.** A size `1` field lines up with a size `1` button without adjustment.

**Form fields come in three sizes: `1/2`, `1`, and `2`.** Buttons and other components support more steps. Each component’s reference page lists its supported sizes.

The [geometry standard](/en/guide/size-and-type/geometry/#geometry-standards-and-checks) sizes component parts to the line height for their step. If a part does not fit, adjust the padding. Borders count toward control height, so an outlined button is the same height as one without an outline. Related parts share a content start edge. This aligns a field with its open list and a label with its control. For the formulas, see [Component parts use the same step](/en/guide/size-and-type/size-ladder/#component-parts-use-the-same-step) and [Control padding and shared alignment axes](/en/guide/size-and-type/spacing/#control-padding-and-shared-alignment-axes). Browser checks measure each rule at desktop and mobile widths with zero tolerance.

**See also:** [The size scale](/en/guide/size-and-type/size-ladder/), [Geometry standards and checks](/en/guide/size-and-type/geometry/#geometry-standards-and-checks), and [Field appearance and size](/en/guide/components/form-fields/#field-appearance-and-size).
