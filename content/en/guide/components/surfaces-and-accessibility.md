---
title: "Surfaces and accessibility"
description: "Components share border roles, surface and shadow pairs, and icon color roles."
---

# Surfaces and accessibility

This page explains which border, elevation, and icon color roles to use for each component part. It also describes the accessibility features built into components and the ones you supply in markup.

## Surfaces, elevation, and borders

Components share border roles, elevation pairs, and icon color roles. Choose the role according to what the part does.

### Control borders and region borders

Components use two neutral [border roles](/en/guide/colour/colour-roles/#borders). Use `--sf-outline` for **control borders** on fields, dropdowns, checkboxes, switches, and outline buttons. People need to recognize a control before hovering or focusing it, including on touchscreens without hover. At rest, the border maintains at least 3:1 [contrast](/en/guide/colour/contrast/) in both themes. Use `--sf-outline-variant` for **region borders**, such as dividers, card borders, and panel edges. This role is too subtle for a control. Disabled controls use `--sf-outline-disabled`, a softer border that keeps the control’s shape visible.

### Pair a surface with a shadow for elevation

When a component raises a list, context menu, or floating panel above the page, use the **surface and shadow for that elevation**, such as `--sf-surface-popup` and `--sf-shadow-overlay`. See [Surface and shadow](/en/guide/colour/elevation/) for how the pair works and [Surfaces](/en/guide/colour/surfaces/) for background selection. Components use shadows assigned to their elevation. The `elevation-shadow` contract documents the exceptions and their reasons: a slider thumb, switch thumb, accent icon, and drag preview.

### Icon color

An icon inside a component uses one of three roles: `on-surface` for primary text, `on-surface-variant` for muted content, or `on-surface-disabled` for a disabled element. See [Three icon color roles](/en/guide/colour/colour-roles/#three-icon-color-roles).

**See also:** [Borders](/en/guide/colour/colour-roles/#borders), [Surface and shadow](/en/guide/colour/elevation/), [Elevation](/en/guide/size-and-type/borders-and-radii/#elevation), and [Three icon color roles](/en/guide/colour/colour-roles/#three-icon-color-roles).

## Component accessibility

Components implement some accessibility features directly. Others depend on how you use the component in markup.

The component provides:

- A visible focus ring with a forced colors variant.
- Control border contrast of at least 3:1.
- Associations between a form control and its label, hint, and error message.
- A default `type="button"` in the button builder to prevent accidental form submission.
- Logical sides so the same markup works in left-to-right and right-to-left layouts.
- Support for disabling animation according to the user’s system preference.

When writing the markup:

- **Choose a native element for the task.** Use `<button>` for an action, `<a>` for navigation, and `<input>` for input. Avoid building a button from a `<div>`. For navigation that looks like a button, use a link with the button’s classes and parts: `<a href="/start/" class="sf-button sf-button--default sf-button--primary sf-button--size-1"><span class="sf-button-text-container">Get started</span></a>`. Loader recognizes the button class on any element, and ordinary link colors do not override this link’s button styling. Links have no `disabled` attribute or disabled appearance. If a destination is unavailable, omit the link.
- **Give each control an accessible name.** Use a label such as “Save” that describes the result. Give an icon-only button an `aria-label`.
- **Hide decorative icons from assistive technology** with `aria-hidden="true"`.
- **Identify toggles.** Use `active` together with `aria-pressed` only on buttons that toggle a state.
- **Explain how to fix an error** in the error message.
- **Report the result of an action** next to the button or in a status region.
- **Style focusable disabled buttons.** A `.sf-button` gets disabled colors from the `disabled` attribute. The `disabled` class removes hover and pressed effects, but only the `surface` appearance gets disabled colors from the class. Setting `aria-disabled="true"` alone does not change the appearance. If a button uses `aria-disabled` to remain in the tab order, apply `--sf-surface-disabled`, `--sf-on-surface-disabled`, and `--sf-outline-disabled` in project CSS. See [Disabled state](/en/guide/colour/colour-roles/#disabled-state).

**Custom numeric stepper.** For numeric input, start with the [quantity field](/en/components/forms/quantity/) (`sf-quantity`) or a native `<input type="number">`. The native input stores the value, and the browser provides its role and keyboard behavior. If you build a custom control with minus and plus buttons on either side of a value, give the value element `role="spinbutton"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, and `tabindex="0"`. Implement these keys:

| Key | Action |
|:---|:---|
| Up Arrow | Increase by one step. |
| Down Arrow | Decrease by one step. |
| Page Up / Page Down | Increase or decrease by a large step, if defined. |
| Home | Go to the minimum value. |
| End | Go to the maximum value. |

Use native `<button>` elements with accessible names for minus and plus. Disable the corresponding button at each end of the range. Dispatch a `change` event when the value change is committed (see [The change event](/en/guide/smart-components/page/#the-change-event)).

When implementing your own stepper, account for the following:

- **Name and value.** Use `aria-labelledby` on the group and the value element to reference the visible label. If a bare number is ambiguous, add `aria-valuetext` with the units, such as “3 tickets.” Generate unique label IDs per instance, for example with a module counter (`project-counter-${++sequence}`). The base class has no helper for this.
- **Focus at the limits.** If the focused button becomes disabled at a range limit, the browser moves focus to `<body>`, and keyboard users lose their place. Move focus to the value element before disabling the button.
- **Announcements.** Screen readers announce keyboard changes through `aria-valuenow`. Avoid repeating them in a status region. For a button press, announce the result in a single `role="status"` region inside the control, using “label: value.” Visually hide this region with `sr-only` because the value element already displays the number.
- **Holding a button.** Auto-repeat is optional. The built-in `sf-quantity` changes by one step per press.
- **Styling the value.** For a bordered value, use `sf-quantity`. The Framework has no field class for a standalone value element. On a custom element, use `border-1 border-solid border-outline` for the control border.
- **Left and Right Arrow.** These keys are optional. If supported, reverse their behavior for [right-to-left text](/en/guide/size-and-type/directions/). Read the direction at the time of the keypress with `element.matches(':dir(rtl)')`. The Framework has no dedicated helper.
- **Large steps.** Page Up and Page Down act only when the project defines a large step. Otherwise they have no effect.
- **Unbounded ranges.** Without a maximum, omit `aria-valuemax` and leave End inactive. Without a minimum, omit `aria-valuemin` and leave Home inactive.
- **Disabled control.** Set `disabled` on both buttons and `aria-disabled="true"` on the value element. Stop keyboard input from changing the value. Keep the value in the tab order with `tabindex="0"` and show its focus ring so keyboard users can still reach and read it.

Test the component in your project with Tab, Enter, and Space. Check visible focus, disabled and loading states, both themes, a narrow viewport, and both writing directions.

**See also:** [Focus](/en/guide/size-and-type/focus/), [States](/en/guide/components/states/), and [Name, label, and hint](/en/guide/components/form-fields/#name-label-and-hint).
