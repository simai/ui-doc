---
title: "Transparency"
description: "Choose opacity steps for interaction states, container fills, and strokes across light and dark surfaces."
---

# Transparency

Transparency lets an overlay respond to the surface beneath it. The framework uses one opacity scale for interaction states, container fills, and borders across backgrounds.

## Why use translucent colors?

A status fill, a hovered row, a field border, and a disabled label each let a different amount of the underlying surface show through.

**A translucent role adapts to the background beneath it.** A filled field can remain distinct on a white page, a gray region, or a raised panel. An opaque gray chosen for one of those surfaces might disappear against another or stand out too strongly.

The framework therefore uses translucent colors for states, containers, and borders. Primary text is opaque.

## One scale

The number in a transparency token is its percentage **opacity**. For example, `--sf-primary-50--alfa-12` is primary tone 50 at 12% opacity.

The framework scale has **eleven steps: 4, 8, 12, 16, 20, 24, 28, 32, 48, 64, and 80**. The `alpha-scale` contract rejects steps outside this set and primitives whose actual opacity differs from their names.

Up to 32, steps are four percentage points apart. At these levels, a small change makes a noticeable difference to the amount of tint. The three larger steps distinguish how clearly a stroke stands out.

## Three families

Choose a family according to what the color needs to communicate.

**State layers: 4, 8, and 12.** These show how a surface responds to interaction.

| State | Step | Role |
|:---|:---|:---|
| Hover | 4 | `--sf-{role}-state-hover` |
| Selected | 8 | `--sf-{role}-state-select` |
| Pressed | 12 | `--sf-{role}-state-active` |

The opacity stays the same in both themes. The tone changes from 50 in light mode to 90 in dark mode.

**Fills: 12–32.** These tint a container with its role color and distinguish the container's states.

| State | Light | Dark | Role |
|:---|:---|:---|:---|
| Container | 12 | 24 | `--sf-{role}-container` |
| Hovered container | 16 | 28 | `--sf-{role}-container-hover` |
| Pressed container | 20 | 32 | `--sf-{role}-container-active` |

Two rules determine these steps:

- **Add four percentage points** at each successive state.
- **Add twelve percentage points in the dark theme** relative to the same state in the light theme. A tint shows less clearly over a dark surface, so the increase restores its prominence.

Use these rules to derive the fill steps for a new role.

**Strokes: 48, 64, and 80.** These are for marks people need to read or locate.

| Purpose | Light | Dark | Role |
|:---|:---|:---|:---|
| Control boundary | 80 | 48 | `--sf-outline` |
| Disabled text and icons | 80 | 48 | `--sf-on-surface-disabled` |
| Disabled boundary | 48 | 48 | `--sf-outline-disabled` |

Choose stroke opacity by **measuring contrast** against the surface. See [Contrast](/en/guide/colour/contrast/). For example, opaque `--sf-neutral-50` on white gives 4.47:1. At 80% opacity the line is less prominent but still measures 3.1:1. In dark mode, tone 90 at 48% opacity gives a 4.1:1 boundary against the page.

## Neutral surfaces

Translucent neutral surfaces use `neutral-50` in light mode and `neutral-90` in dark mode. The first adds gray to the surface and the second adds near-white. Both produce a subtle tint, so the opacity steps can stay the same across themes:

| Purpose | Step | Role |
|:---|:---|:---|
| Hover | 4 | `--sf-surface-state-hover` |
| Selected | 8 | `--sf-surface-state-select` |
| Pressed | 12 | `--sf-surface-state-active` |
| Container | 16 | `--sf-surface-container` |
| Hovered container | 20 | `--sf-surface-container-hover` |
| Pressed container | 24 | `--sf-surface-container-active` |
| Strong surface overlay | 32 | `--sf-surface-container-strong` |

Each of these roles has its own step. Containers start at 16 to distinguish them from a pressed surface at 12. The strong overlay sits above the strongest container fill because it covers the page, while a container occupies an area on it.

The **veil**, `--sf-surface-veil`, is a separate case. It uses pure black in the light theme and white in the dark theme, both at 8% opacity, to subdue the underlying content. Dialogs and drawers use a **scrim**, `--sf-scrim-color`, which is black at 64% in both themes. See [Scrims and glass](/en/guide/colour/surfaces/#scrims-and-glass).

The region border, `--sf-outline-variant`, is 24% opaque in both themes.

## Neutral alpha values

For a neutral overlay without a semantic role, use `--sf-alpha-*`. Each step uses `--sf-alpha-base`, which switches from black in light mode to white in dark mode. This example applies a subtle tint to a panel:

```css
.project-panel {
  background-color: var(--sf-alpha-4);
}
```

The step controls how strongly the panel contrasts with its background, so the same declaration works in both themes. Only the steps in use are declared: **4, 8, 12, and 16**. For a state, container, or boundary with a specific purpose, use its named role.

## Choose a step for a new role

1. Identify the purpose: interaction feedback, a container fill, or a readable stroke.
2. Choose the step from that family. Use the same opacity in both themes for a state layer. For a tinted container, add twelve points to the light-theme step in dark mode.
3. For a stroke, measure contrast against the surface and verify the threshold.
4. If the required tone and opacity combination does not exist, add a primitive using a step on the scale.

## Common mistakes

- **Reducing opacity for ordinary secondary text or icons.** A translucent mark can look disabled and lets the background show through. Use the opaque `--sf-on-surface-variant` role for secondary content. Reserve translucent `--sf-on-surface-disabled` for disabled content.
- **Stacking two translucent roles to produce a third shade.** The result has no named role or defined contrast check.
- **Sharing one role between borders and text.** A theme should be able to change border colors independently of readable content.

## See also

- [Primitive naming rule](/en/guide/colour/palettes/#primitive-naming-rule) — names of translucent primitives.
- [Color roles](/en/guide/colour/colour-roles/) — roles built on the opacity steps.
- [Contrast](/en/guide/colour/contrast/) — contrast thresholds for strokes.
- [Checks](/en/guide/colour/themes/#checks) — the `alpha-scale` contract.
