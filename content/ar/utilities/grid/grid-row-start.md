---
title: "بداية صفّ الشبكة"
description: "ضع عنصر شبكة في صف مرقم."
---

# بداية صفّ الشبكة

تحدد فئات `row-start-*` `grid-row-start`، خط الشبكة الأفقي حيث يبدأ عنصر. استخدمها لوضع عنصر في صف معين بغض النظر عن ترتيب الترميز.

## مثال

### رقم خطّ الشبكة

الشبكة تحتوي على ثلاثة أعمدة. الخط `1` يمثل الجزء العلوي من الصف الأول، لذلك يضع `row-start-2` العنصر في الصف الثاني. تتدفق العناصر الأخرى حوله.

:::example {id="utilities/grid/grid-row-start" label="row-start-2 وrow-start-3 col-start-2"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:--- |:--- |:--- |
| `row-start-1` | `grid-row-start: 1` | — |
| `grid-row-start-1` | `grid-row-start: 1` | — |
| `row-start-2` | `grid-row-start: 2` | — |
| `grid-row-start-2` | `grid-row-start: 2` | — |
| `row-start-3` | `grid-row-start: 3` | — |
| `grid-row-start-3` | `grid-row-start: 3` | — |
| `row-start-4` | `grid-row-start: 4` | — |
| `grid-row-start-4` | `grid-row-start: 4` | — |
| `row-start-5` | `grid-row-start: 5` | — |
| `grid-row-start-5` | `grid-row-start: 5` | — |
| `row-start-6` | `grid-row-start: 6` | — |
| `grid-row-start-6` | `grid-row-start: 6` | — |
| `row-start-7` | `grid-row-start: 7` | — |
| `grid-row-start-7` | `grid-row-start: 7` | — |
| `row-start-auto` | `grid-row-start: auto` | — |
| `grid-row-start-auto` | `grid-row-start: auto` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:row-start-1`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار الصنف

- `row-start-1` إلى `row-start-7` تحديد الخط حيث يبدأ العنصر.
- `row-start-auto` يتيح للشبكة اختيار موضع. استخدمه لتجاوز `row-start-*` بعرض منفذ عرض مختلف.

استخدم `row-span-*` لتحديد خط البداية والمدى، أو [`row-end-*`](/ar/utilities/grid/grid-row-end/) لتحديد خطوط البداية والنهاية. ادمجه مع [`col-start-*`](/ar/utilities/grid/grid-column-start/) لوضع عنصر في خلية محددة.

### تحديد موضع العنصر بالصفّ والعمود

```html
<div class="grid grid-col-3 gap-2">
  <div class="row-start-2 col-start-3">الصفّ الثاني والعمود الثالث</div>
</div>
```

### الأسماء البديلة

لكل صنف أيضًا اسم مستعار مع البادئة `grid-`، مثل `grid-row-start-2` أو `grid-row-start-auto`. القيم متطابقة. استخدم الأسماء القصيرة في الترميز لمطابقة فئات الأعمدة `col-start-*`.

## القيود

- يضيف رقم السطر الذي يتجاوز الصفوف في القالب صفوفًا فارغة إلى هذا السطر.
- تضع الشبكة عنصرًا مع صف صريح قبل العناصر الأخرى. وبالتالي يمكن أن يختلف الترتيب المرئي عن ترتيب الترميز الذي تتبعه قارئات لوحة المفاتيح وقارئات الشاشة.

## انظر أيضًا

- [نهاية صفّ الشبكة](/ar/utilities/grid/grid-row-end/)
- [امتداد العنصر عبر الصفوف](/ar/utilities/grid/grid-row/)
- [بداية عمود الشبكة](/ar/utilities/grid/grid-column-start/)
