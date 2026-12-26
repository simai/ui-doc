---
title: "المحاذاة الرأسية"
description: "يُحاذي عنصر مضمن مع خطّ الأساس أو أعلى أو وسط أو أسفل سطر من النص."
---

# المحاذاة الرأسية

هذه الأصناف تعيين الوضع الرأسي لعنصر مضمن أو خلية الجدول. محاذاة مع خطّ الأساس, أعلى, وسط, أو أسفل, أو استخدام الفوق أو وضع subscript. استخدامها لرموز مضمنة والصور أو لخلايا الجدول.

## مثال

### الموضع داخل السطر

المربع هو عنصر مضمن في سطر من النص. الخلفية تظهر ارتفاع الخط.

:::example {id="utilities/typography/vertical-align" label="text-baseline, text-top, text-middle, text-bottom"}
:::

### الكتابة الفوقية والتحتية

`text-sup` يثير عنصر مثل النص الفائق. `text-sub` يخفضه مثل النازل.

:::example {id="utilities/typography/vertical-align-indices" label="text-sup وtext-sub"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `text-baseline` | `vertical-align: baseline` | — |
| `text-top` | `vertical-align: top` | — |
| `text-middle` | `vertical-align: middle` | — |
| `text-bottom` | `vertical-align: bottom` | — |
| `text-sup` | `vertical-align: super` | — |
| `text-sub` | `vertical-align: sub` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

تطبيق الصنف مباشرة إلى عنصر مضمنة:

```html
<p>Saved <span class="sf-icon text-middle" aria-hidden="true">check</span></p>
<td class="text-top">خلية محاذاة إلى أعلى صفّ الجدول</td>
```

استخدم `sup` و `sub` للنسخ الفائقة والخطوط الفرعية ذات المعنى في الصيغ أو الوحدات. استخدم `text-sup` و `text-sub` لتحديد المواقع البصرية.

## القيود

- تنطبق هذه الأصناف على العناصر المضمنة وخلايا الجدول. استخدم `items-*` و `self-*` لمحاذاة العناصر في حاويات المرن والشبكة.
- `text-sup` و `text-sub` الحفاظ على حجم الخط. إضافة `text-1/2` لجعل النص أصغر.
- هذه العائلة ليس لديها عرض شاشة أو بادئات الحالة.

## انظر أيضًا

- [محاذاة النصّ](/ar/utilities/typography/text-align/)
