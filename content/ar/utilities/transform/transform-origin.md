---
title: "منشأ التحويل"
description: "اضبط النقطة التي يدور حولها عنصر أو جداول أو انحرافات: مركزه أو جانبه أو زاوية."
---

# منشأ التحويل

`origin-*` فئات تعيين `transform-origin`، النقطة التي تبقى ثابتة أثناء الدوران، التحجيم، أو الانحراف. الأصل الافتراضي هو المركز. استخدام هذه الأصناف لتدوير عنصر حول زاوية أو توسيعه من حافة، مثل فتحة المنسدلة من الزناد.

## مثال

### الدوران

يتم تدوير كل عينة 15 درجة (`rotate-15`). المخطط المتقطع يشير إلى موضعه الأصلي. كل تسمية يعطي صنف الأصل للزاوية أو الجانب الذي يبقى ثابتًا.

:::example {id="utilities/transform/transform-origin" label="مركز الدوران"}
:::

### التحجيم

كل عينة جداول أسفل (`scale-1/4`) نحو أصل مختلف.

:::example {id="utilities/transform/transform-origin-scale" label="مركز التحجيم"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `origin-center` | `transform-origin: center` | — |
| `origin-top` | `transform-origin: top` | — |
| `origin-top-inline-end` | `transform-origin: top right` | — |
| `origin-inline-end` | `transform-origin: right` | — |
| `origin-bottom-inline-end` | `transform-origin: bottom right` | — |
| `origin-bottom` | `transform-origin: bottom` | — |
| `origin-bottom-inline-start` | `transform-origin: bottom left` | — |
| `origin-inline-start` | `transform-origin: left` | — |
| `origin-top-inline-start` | `transform-origin: top left` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار المنشأ

| الصنف | المنشأ |
|:--- |:--- |
| `origin-center` | المركز (الافتراضي) |
| `origin-top`, `origin-bottom` | نقطة الوسط للحافة العلوية أو السفلية |
| `origin-inline-start`, `origin-inline-end` | نقطة الوسط للحافة اليمنى أو اليسرى |
| `origin-top-inline-start`, `origin-top-inline-end` | أعلى الزاوية اليسرى أو اليمنى العليا |
| `origin-bottom-inline-start`, `origin-bottom-inline-end` | أسفل الزاوية اليمنى أو اليسرى السفلى |

### فتح قائمة بدءًا من الزرّ الذي يطلقها

قم بتوسيع قائمة أسفل الزناد من الحافة العلوية بحيث تنمو لأسفل من الزر:

```html
<div class="origin-top transition-transform scale-1/2">…</div>
```

## القيود

- يستخدم `inline-start` و `inline-end` الجانبين الفيزيائيين `left` و `right`. يحتفظون بهذه المواقع في تخطيطات من اليمين إلى اليسار.
- الأصل وحده لا يحرك العنصر. ادمجه مع الدوران أو التحجيم أو الانحراف.
- هذه العائلة ليس لديها منظر أو بادئات الدولة.

## انظر أيضًا

- [الدوران](/ar/utilities/transform/transform-rotate/)
- [التحجيم](/ar/utilities/transform/transform-scale/)
- [الإمالة](/ar/utilities/transform/transform-skew/)
