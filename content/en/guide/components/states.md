---
title: "States"
description: "Component states show hover, press, keyboard focus, disabled and read-only controls, loading, and errors."
---

# States

A component’s state shows what is happening to it. The table lists what triggers each state and how to recognize it.

| State | Trigger | Appearance or behavior |
|:---|:---|:---|
| Hover | `:hover` | The fill or border becomes one step stronger. |
| Pressed | `:active`, or the `active` class for a toggle | The fill or border becomes one step stronger again. |
| Keyboard focus | `:focus-visible` | A focus ring appears. |
| Disabled | Native `disabled` attribute, or the `disabled` class on elements that are not form controls | The fill, border, and text are muted. Hover and press have no effect. |
| Read-only | Native `readonly` attribute | The user can focus the control and select its contents. Hover has no effect. |
| Loading | The `loading` class, `aria-busy="true"`, and `disabled` | The control looks disabled. A spinner replaces the icon or overlays the label. |
| Error | The `error` class on the root and the control, plus `aria-invalid="true"` | The border and message use the error color. |

Use these rules when implementing states:

- **Use native attributes first.** Set `disabled` on a button so the browser prevents activation and the button’s `:disabled` styles apply. Setting `aria-disabled="true"` communicates the state to assistive technology without changing the appearance. Adding the `disabled` class to a button suppresses hover and press effects, but only the `surface` appearance receives disabled styling from that class. See [Surfaces and accessibility](/en/guide/components/surfaces-and-accessibility/#component-accessibility).
- **Disabled elements ignore interaction.** Hover and press rules exclude disabled elements, so a disabled button stays visually unchanged when the pointer moves over it.
- **Disable a button while it is loading.** Use `disabled` to prevent a second click from starting the action again. Every button variant takes on its disabled appearance while the action is in progress. The [spinner](/en/components/feedback/spinner/) is the sole loading indicator. It has the same size as the icon and either replaces it or overlays the label. The label stays in place, preserving the button’s width. The application clears the loading state because it owns the request.
- **Explain errors in text.** Alongside the error border, display a message that tells the user how to correct the value. See [Form fields](/en/guide/components/form-fields/).
- **Draw one focus ring per component.** Place it around the part the user sees. For an input field, draw it around `sf-input-field`, which contains the native `<input>`. The ring uses an `outline` defined by `--sf-focus--width`, `--sf-focus--style`, `--sf-focus--color`, and `--sf-focus--offset`, preserving the shadow on a raised element. A filled button adds an inner line in the label color to keep the ring distinct from the fill in a dark theme.
- **Respect system preferences.** In forced colors mode, the ring uses a system color. When the user requests reduced motion, transitions are disabled and the spinner displays a still frame.

For how a smart component declares its states, including loading, empty, and error data states, see [Seven data states](/en/guide/smart-components/data/#seven-data-states).

**See also:** [Focus](/en/guide/size-and-type/focus/), [Field errors](/en/guide/components/form-fields/#error), and [Seven data states](/en/guide/smart-components/data/#seven-data-states).
