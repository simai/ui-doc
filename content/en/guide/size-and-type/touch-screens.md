---
title: "Touchscreens"
description: "Use layout width to decide what to show and pointer type to support touch gestures, visible actions, and 44 px touch targets."
---

# Touchscreens

Phones and tablets raise two separate design questions: what fits in the available space, and how a person interacts using a finger. The framework answers them with a shared layout classification, a pointer classification, and consistent gesture rules.

## Layout and pointer

- **Layout** describes the width available to the component. A `phone` layout is narrower than 600 px. A `desktop` layout starts at 600 px. Measure the nearest ancestor size container (an ancestor with `container-type`), or the page if there is none. Layout determines **what the component shows**.
- **Pointer** describes the input device. The pointer is `coarse` when the page has a touch pointer and no fine pointer such as a mouse or trackpad. Otherwise it is `fine`. Pointer type determines which gestures work and how the interface exposes hover actions.

A tablet with a keyboard can have a coarse pointer in a desktop layout. A narrow desktop window can have a fine pointer in a phone layout. Read both values from [`SF.device`](/en/guide/functions/screen/device/) in Core so that components use the same measurements.

## Phone and desktop items

An item such as a setting, menu item, tab, or column can declare `devices: ["phone"]` or `devices: ["desktop"]`. In the other layout, the item is **hidden** and retains its value. Disable an item and explain why when it belongs in the current layout but is temporarily unavailable.

A component can mark its own layout-specific items, such as a setting that applies only to a table. The page author's declaration takes precedence: the component supplies a default only for items without `devices`. [Settings](/en/smart/navigation/settings/#phone-and-desktop) (`sf-settings`) reads these declarations. Context menu items, tabs, and list actions appear in all layouts.

Configure desktop and phone columns in **one ordered list**. Use each column's checkbox for desktop and its “On phone” switch for phone. Both layouts share the order, without separate Desktop and Phone tabs.

## Gestures

A gesture is a shortcut. Provide a visible control that performs the same action in one tap:

| Gesture | Visible alternative |
|:---|:---|
| Swipe between sections | Section tab |
| Swipe a drawer down | Close (×) button or button on the drawer handle |
| Long press | Select or More (⋯) |
| Drag | Move to… |
| Pinch | Zoom in (+) and zoom out (−) |

The framework supports these gestures:

- Tap.
- Long press for 500 ms, the same duration used for a tooltip.
- Horizontal swipe between peers, such as record sections, board columns, or gallery images.
- Swipe down on a drawer handle or header to dismiss it, or toward the edge to close a full-screen side panel.

List rows do not support swipe actions. Leave gestures starting at the screen edge to the system's Back action. Pinch gestures apply only to images and maps.

## Long press

In a multiselect view, a long press enters selection mode and selects the item. Tapping an item then toggles its selection. Every item shows a checkbox, and the bulk action bar shows the selected count and available actions. Close (×) or `Escape` exits selection mode. A visible Select button also enters this mode. In a view without selection, a long press opens the item's More (⋯) menu.

Suppress the browser's long-press context menu while the user holds an item, but preserve it in input fields. Core handles timing with [`SF.longPress`](/en/guide/functions/screen/long-press/). Announce the resulting selection to screen readers, for example “3 selected.” A short vibration is optional where supported.

## Actions without hover

When the pointer is coarse, controls normally revealed on hover, such as checkboxes, drag handles, and More buttons, stay visible or appear in selection mode. A hidden button takes up no space.

## Gesture conflicts

- Do not start a swipe on a button, input field, slider, or region that scrolls along the same axis. Keep scrolling inside that region at its boundary with `overscroll-behavior: contain`.
- Avoid nesting swipe interactions on the same axis.
- Give vertical page scrolling priority until the movement is clearly horizontal.
- With `prefers-reduced-motion: reduce`, page changes and drawers settling into place happen without animation. The gestures still work.

## Touch targets: 44 px

For coarse pointers, the standard touch target is at least 44 × 44 px (`--sf-hit--touch`). The visual size follows the [size scale](/en/guide/size-and-type/size-ladder/). Expand the hit area as described below. Fine pointers retain the usual geometry.

- **Items in a continuous row or stack.** Settings rows, menu items, list rows, and tabs of any size or appearance become at least 44 px tall. When rows touch, extending a 44 px target beyond a 28 px row would intercept taps meant for its neighbor. The component size still determines text, padding, and the underline below a tab.
- **Standalone controls.** An unlabeled checkbox, switch, radio button, or icon button keeps its visual size. An invisible target extends to 44 px along each axis where the control is smaller. This extension sits behind its neighbors and receives taps only in the surrounding empty space. Neighboring boxes and text retain their own targets.
- **Standalone controls with centers less than 44 px apart.** Increase the distance between them.
- **Controls without an additional hit area.** A labeled control uses its entire row. Buttons inside tabs and settings rows benefit from the row's increased size. Tag removal buttons have their own 24 px target, and side panel header buttons have their own 44 px target.

Core supplies this rule in the component styles automatically.

## Values

| Measurement | Source | Value |
|:---|:---|:---|
| Threshold below which the layout is `phone` | `SF.device.PHONE_BELOW` | 600 px |
| Long press | `SF.longPress.ms` | 500 ms |
| Coarse pointer target | `--sf-hit--touch` (`--sf-d1`) | 44 px |

These constants are the same on desktop, in compact regions, and on phones.

## Implementation notes

- The 600 px threshold matches the layout switch for board, calendar, and card views in the `view` set. It is independent of the `sm` through `xxl` viewport breakpoints.
- The 44 px rule covers the parts listed above. Rows rendered by component sets, such as `view` tables and Pro lists, inherit it when built from these parts.
- If a standalone control's parent has no box of its own (`display: contents`), the hit area lies behind the nearest ancestor box. The visible control remains the target.

## See also

- [Device layout and pointer](/en/guide/functions/screen/device/) — use `SF.device` in scripts.
- [Long press](/en/guide/functions/screen/long-press/) — `SF.longPress`.
- [Responsive sizing](/en/guide/size-and-type/adaptive-sizing/) — mobile and desktop measurements.
- [Focus](/en/guide/size-and-type/focus/) — keyboard focus rings.
