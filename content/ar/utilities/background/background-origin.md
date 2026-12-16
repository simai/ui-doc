---
title: "منشأ الخلفية"
description: "اختر الحافة المرجعية لموضع الصورة الخلفية وحجمها: الحدود أو الحشو أو المحتوى."
---

# منشأ الخلفية

`bg-origin-*` يحدد `background-origin`، المنطقة المستخدمة لوضع وحجم صورة الخلفية. استخدمها لبدء صورة أسفل الحدود أو محاذاة مع المحتوى المبطن.

## مثال

كل عينة لها حدود متقطعة، حشو، وصورة واحدة غير متكررة في الجزء العلوي الأيسر. يتغير الأصل فقط.

:::example {id="utilities/background/background-origin" label="bg-origin-border, bg-origin-padding، وbg-origin-content"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `bg-origin-border` | `background-origin: border-box` | — |
| `bg-origin-padding` | `background-origin: padding-box` | — |
| `bg-origin-content` | `background-origin: content-box` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:bg-origin-border`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

| الصنف | منشأ الخلفية |
|:--- |:--- |
| `bg-origin-border` | حافة الحدود الخارجية |
| `bg-origin-padding` | حافة الحدود الداخلية (المتصفح الافتراضي) |
| `bg-origin-content` | حافة المحتوى |

الأصل يؤثر على صور الخلفية بدلاً من ملء الألوان. يكون أكثر وضوحًا مع صورة غير متكررة أو حجم النسبة المئوية: `bg-size-100` مع `bg-origin-content` يناسب عرض الصورة إلى منطقة المحتوى.

```html
<div class="p-4 border-2 bg-origin-content bg-repeat-none bg-size-100"
     style="background-image: url(/images/pattern.svg)">…</div>
```

تنطبق بادئة نقطة التوقف من هذا العرض لأعلى، على سبيل المثال `md:bg-origin-border`.

## القيود

- لرؤية الصورة أسفل الحدود، اسمح للخلفية بالرسم هناك. مع `bg-clip-padding` أو `bg-clip-content`، يقوم `bg-origin-border` بتحويل الصورة ولكن يقوم بقص الجزء الموجود أسفل الحدود.
- هذه العائلة ليس لديها بادئات الدولة.

## انظر أيضًا

- [منطقة اقتصاص الخلفية](/ar/utilities/background/background-clip/)
- [موضع الخلفية](/ar/utilities/background/background-position/)
- [حجم الخلفية](/ar/utilities/background/background-size/)
