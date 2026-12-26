---
title: "Brand color and theme"
description: "Let the site owner choose a brand color and theme, preview changes immediately, and apply them to the site with Save."
---

# Brand color and theme

The site owner selects a brand color and a light, dark, or system theme. The preview updates immediately. Visitors continue to see the current appearance until the owner selects Save.

## Example

Try the Appearance screen in Larena administration. Select Logo and watch the preview on the right update. A light color gets dark text. A reminder beneath the buttons explains that the live site has not changed. Select Save. Enable the server error option to try a failed save.

:::example {id="recipes/brand-theme/overview" label="Site appearance" preview=sandbox log="sf-input-color-change change" log_console=true log_open=false}
:::

## When to use it

| Situation | What to use |
|:---|:---|
| A site owner chooses a brand color and theme | This Appearance screen with a color field, theme control, and preview |
| Quickly change a color in the header | A `variant="theme"` color swatch, without a label or theme selector |
| A visitor chooses a personal theme and color | [Settings menu](/en/smart/navigation/settings/) with Theme and Color rows |
| Choose a color for a label or chart series | A standard [color field](/en/smart/forms/color/) |

## States

:::example {id="recipes/brand-theme/states" label="Appearance states" preview=sandbox}
:::

## On phones

Open the first example at phone width. The field, theme control, and buttons stack above the preview. The color picker opens as a bottom sheet.

## Density

Larena administration uses compact density. A branding screen on a portal can use standard density.

:::example {id="recipes/brand-theme/density" label="Standard and compact density" preview=sandbox}
:::

## UI text

- Label the controls “Brand color” and “Site theme.” Offer Light, Dark, and System.
- Name the preset colors, for example “SIMAI blue” and “Logo.”
- Before saving: “You have unsaved changes. The site still uses its current appearance.”
- After saving: “Appearance saved. The site has been updated.”
- On failure, explain what visitors see: “The site still uses the previous colors. Select Save to try again.”

## Building blocks

| Part | Component | Configuration |
|:---|:---|:---|
| Brand color | [Color field](/en/smart/forms/color/) | `variant="brand"`. Supply product colors in `swatches` and set `target` to the preview so its theme updates immediately. Use `clearable` to restore the SIMAI color. |
| Site theme | [Segmented control](/en/smart/actions/segmented/) | Light, Dark, and System change only the preview. |
| Preview | Page markup | Header uses `--sf-brand` and `--sf-on-brand`. The cover and buttons use theme colors. |
| Save | [Button](/en/smart/actions/buttons/) | Put the primary action first. Use `appearance="ghost"` and `scheme="on-surface"` for Restore SIMAI color and `loading` while saving. |
| Reminder and result | Status line with `role="status"` | Below the buttons |
| Error | [Alert](/en/smart/feedback/alert/) | `status="error"` |

## Accessibility

Keyboard sequence:

1. Tab to the color field. Enter opens the picker, the arrow keys navigate presets, and Enter selects. Escape closes the picker and returns focus.
2. The theme control has one Tab stop. Use the arrow keys to change the selection.
3. Tab to Save and Restore SIMAI color. The reminder and result are announced automatically.

| Element | Screen reader announcement | Source |
|:---|:---|:---|
| Field | “Brand color, SIMAI blue” | `label` and the name from `swatches` |
| Theme | “Site theme, System, selected” | `aria-labelledby` |
| Preview | “Site preview” | `aria-label` |
| Reminder | “You have unsaved changes…” | `role="status"` |

## Implementation guidelines

:::example {id="recipes/brand-theme/do-dont" label="Implementation guidelines" preview=sandbox}
:::

- **Preview immediately and publish on Save.** While the owner tries colors, visitors see the existing appearance.
- **Keep the admin interface in its own colors.** Apply the theme to the preview alone so the controls stay consistent as the user works.
- **Let the core choose text color on the brand background.** It uses dark text on light colors and white text on dark colors.

## Copy for AI

```html
<!-- SIMAI Framework recipe: Brand color and theme, release ui-1ed6b6c9a040.
Rules:
1. For the brand color, use sf-input-color variant="brand" with label, swatches containing named product colors, target="#<preview-id>", and clearable.
2. Use a labeled sf-segmented control for the site theme with “Light”, “Dark”, and “System”. Change the theme-dark or theme-light class only on the preview.
3. Update the preview immediately and apply the changes to the site only on Save. Until then, show “You have unsaved changes. The site still uses its current appearance.” in a role="status" message.
4. Use --sf-brand and --sf-on-brand for the preview header. Let the latter token set the text color on the brand background.
5. Put Save first and set loading while saving. Give “Restore SIMAI color” appearance="ghost" and scheme="on-surface". Use gap-1/3 between buttons.
6. On failure, show sf-alert status="error". Keep the selection and leave the site’s current appearance in place.
7. Use data-sf-density="compact" for the admin screen. Its own colors stay the same. -->
<div data-sf-density="compact">
  <sf-input-color variant="brand" label="Brand color" name="brand" value="#0b57d0" swatches="#0b57d0|SIMAI blue, #e8a33d|Logo" target="#sample" clearable></sf-input-color>
  <sf-segmented aria-label="Site theme" name="theme" value="system" items='[{"value":"light","label":"Light"},{"value":"dark","label":"Dark"},{"value":"system","label":"System default"}]'></sf-segmented>
  <div class="flex flex-wrap gap-1/3">
    <sf-button text="Save"></sf-button>
    <sf-button text="Restore SIMAI color" appearance="ghost" scheme="on-surface"></sf-button>
  </div>
  <p role="status"></p>
  <div id="sample" aria-label="Site preview">…</div>
</div>
```

## Where it is used

| Product | Screen |
|:---|:---|
| Larena administration | Site appearance |
| simai.io portal | Organization branding |

## See also

- [Color field](/en/smart/forms/color/) — `brand` and `theme` variants
- [Settings menu](/en/smart/navigation/settings/) — visitor theme and color
- [Settings form](/en/recipes/edit/settings-form/) — other site settings
