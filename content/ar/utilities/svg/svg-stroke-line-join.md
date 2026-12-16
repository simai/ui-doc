---
title: "شكل وصلات المسار"
description: "تعيين شكل الزوايا حيث تجتمع شرائح السكتة الدماغية SVG."
---

# شكل وصلات المسار

`linejoin-*` فئات تعيين `stroke-linejoin`، شكل زاوية الانضمام SVG قطاعات السكتة الدماغية. استخدام `linejoin-round` لأيقونات خط لينة أو `linejoin-bevel` لقطع زوايا حادة جاحظ.

## مثال

### الأشكال

نفس الزاوية الحادة مع ضربة سميكة.

:::example {id="utilities/svg/svg-stroke-line-join" label="أشكال وصلات المسار"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `linejoin-miter` | `stroke-linejoin: miter` | — |
| `linejoin-arcs` | `stroke-linejoin: arcs` | — |
| `linejoin-bevel` | `stroke-linejoin: bevel` | — |
| `linejoin-miter-clip` | `stroke-linejoin: miter-clip` | — |
| `linejoin-round` | `stroke-linejoin: round` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار الشكل

| الصنف | ركن |
|:--- |:--- |
| `linejoin-miter` | شارب (افتراضي) |
| `linejoin-round` | مدورة |
| `linejoin-bevel` | مشطوف |
| `linejoin-miter-clip` | حاد، مقطعة إذا كانت النقطة تمتد بعيدا جدا |
| `linejoin-arcs` | يمتد منحنيات الشرائح مع الأقواس |

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2 linecap-round linejoin-round" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

العقار موروث. طبق الصنف على `<svg>` للتأثير على كل شكل داخله.

## القيود

- يختلف دعم المتصفح لـ `linejoin-miter-clip` و `linejoin-arcs`. في الكروم ليس لديهم أي تأثير والزاوية تجعل `linejoin-miter`.
- هذه العائلة ليس لديها منظر أو بادئات الدولة.

## انظر أيضًا

- [شكل نهايتي المسار](/ar/utilities/svg/svg-stroke-line-cap/)
- [عرض المسار](/ar/utilities/svg/svg-stroke-width/)
