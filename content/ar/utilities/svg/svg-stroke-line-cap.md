---
title: "شكل نهايتي المسار"
description: "تعيين نهايات خطوط SVG مفتوحة إلى بعقب، جولة، أو قبعات مربعة."
---

# شكل نهايتي المسار

`linecap-*` فئات تعيين `stroke-linecap`، شكل في كل نهاية من خط SVG مفتوحة. استخدام `linecap-round` لتليين الرموز خط.

## مثال

### الأشكال

الخطوط الحمراء تحدد نهاية المسار.

:::example {id="utilities/svg/svg-stroke-line-cap" label="أشكال نهايتي المسار"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `linecap-butt` | `stroke-linecap: butt` | — |
| `linecap-round` | `stroke-linecap: round` | — |
| `linecap-square` | `stroke-linecap: square` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار الشكل

| الصنف | نهاية الخط |
|:--- |:--- |
| `linecap-butt` | قطع تدفق مع نقطة النهاية المسار (افتراضي) |
| `linecap-round` | تقريب ويمتد نصف عرض السكتة الدماغية خارج نقطة النهاية |
| `linecap-square` | مربع ويمتد نصف عرض السكتة الدماغية خارج نقطة النهاية |

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2 linecap-round linejoin-round" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

العقار موروث. طبق الصنف على `<svg>` للتأثير على كل سطر داخله.

## القيود

- لا تظهر القبعات إلا على الخطوط المفتوحة. المسارات المغلقة ليس لها نقاط نهاية.
- هذه العائلة ليس لديها منظر أو بادئات الدولة.

## انظر أيضًا

- [شكل وصلات المسار](/ar/utilities/svg/svg-stroke-line-join/)
- [عرض المسار](/ar/utilities/svg/svg-stroke-width/)
