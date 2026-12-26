---
title: "لون المسار"
description: "تعيين ألوان السكتة الدماغية SVG باستخدام أدوار الحدود موضوع."
---

# لون المسار

`stroke-*` فئات تعيين `stroke`, لون الخطوط العريضة للأشكال SVG, استخدام الأدوار الحدود موضوع. استخدامها لرموز الخط, الرسوم البيانية, والرسوم البيانية.

## مثال

### الأدوار

:::example {id="utilities/svg/svg-stroke-color" label="ألوان المسار"}
:::

### عند التحويم

قم بالتمرير فوق الدائرة لتغيير سكتة دماغية إلى لون `primary`.

:::example {id="utilities/svg/svg-stroke-color-hover" label="hover:stroke-primary"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `stroke-transparent` | `stroke: var(--sf-transparent)` | — |
| `stroke-current` | `stroke: var(--sf-current)` | — |
| `stroke` | `stroke: var(--sf-outline-variant)` | — |
| `stroke-outline` | `stroke: var(--sf-outline)` | — |
| `stroke-outline-variant` | `stroke: var(--sf-outline-variant)` | — |
| `stroke-primary` | `stroke: var(--sf-primary)` | — |
| `stroke-secondary` | `stroke: var(--sf-secondary)` | — |
| `stroke-tertiary` | `stroke: var(--sf-tertiary)` | — |
| `stroke-error` | `stroke: var(--sf-error)` | — |
| `stroke-warning` | `stroke: var(--sf-warning)` | — |
| `stroke-success` | `stroke: var(--sf-success)` | — |
| `stroke-info` | `stroke: var(--sf-info)` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ بادئات الحالات: `hover:`. مثال: `hover:stroke-transparent`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## الاستخدام

### اختيار الدور

| الصنف | الدور |
|:--- |:--- |
| `stroke`, `stroke-outline-variant` | الحدود الخفية: `--sf-outline-variant` |
| `stroke-outline` | الحدود البارزة: `--sf-outline` |
| `stroke-primary`, `stroke-secondary`, `stroke-tertiary` | حدود دور التمييز، مثل `--sf-primary-outline` |
| `stroke-error`, `stroke-warning`, `stroke-success` | دور الوضع الحدود |
| `stroke-current` | لون النصّ |
| `stroke-transparent` | لا السكتة الدماغية مرئية |

تستخدم ألوان السكتة الدماغية أدوار الحدود (`--sf-outline-*`). على سبيل المثال، يتطابق `stroke-primary` مع حدود حقل لهجة، والذي يمكن أن يختلف عن `fill-primary`.

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

## القيود

- هذه العائلة ليس لديها بادئات في منفذ المشاهد

## انظر أيضًا

- [عرض المسار](/ar/utilities/svg/svg-stroke-width/)
- [لون التعبئة](/ar/utilities/svg/svg-fill-color/)
- [لون الحدود](/ar/utilities/border/border-color/)
