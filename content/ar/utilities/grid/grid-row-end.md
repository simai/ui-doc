---
title: "نهاية صفّ الشبكة"
description: "اضبط خط الشبكة الأفقي حيث ينتهي عنصر."
---

# نهاية صفّ الشبكة

تحدد فئات `row-end-*` `grid-row-end`، خط الشبكة الأفقي حيث ينتهي العنصر. استخدمها مع [`row-start-*`](/ar/utilities/grid/grid-row-start/) عندما يكون من الأسهل تحديد خطوط البداية والنهاية من الارتفاع.

## مثال

### البداية والنهاية

الشبكة لديها ثلاثة أعمدة. العنصر مع `row-start-1 row-end-3` يمتد الصفين الأولين. يمثل الخط `3` الحافة السفلية للصف الثاني.

:::example {id="utilities/grid/grid-row-end" label="row-start-1 row-end-3 وrow-start-2 row-end-4"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:--- |:--- |:--- |
| `row-end-1` | `grid-row-end: 1` | — |
| `grid-row-end-1` | `grid-row-end: 1` | — |
| `row-end-2` | `grid-row-end: 2` | — |
| `grid-row-end-2` | `grid-row-end: 2` | — |
| `row-end-3` | `grid-row-end: 3` | — |
| `grid-row-end-3` | `grid-row-end: 3` | — |
| `row-end-4` | `grid-row-end: 4` | — |
| `grid-row-end-4` | `grid-row-end: 4` | — |
| `row-end-5` | `grid-row-end: 5` | — |
| `grid-row-end-5` | `grid-row-end: 5` | — |
| `row-end-6` | `grid-row-end: 6` | — |
| `grid-row-end-6` | `grid-row-end: 6` | — |
| `row-end-7` | `grid-row-end: 7` | — |
| `grid-row-end-7` | `grid-row-end: 7` | — |
| `row-end-auto` | `grid-row-end: auto` | — |
| `grid-row-end-auto` | `grid-row-end: auto` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:row-end-1`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار الصنف

- `row-end-1` إلى `row-end-7` تحديد الخط حيث ينتهي العنصر. بدون `row-start-*`، يحتل العنصر الصف مباشرة قبل هذا الخط.
- `row-end-auto` يتيح للشبكة اختيار خط النهاية. استخدمه لتجاوز `row-end-*` بعرض منفذ عرض مختلف.

### شريط جانبي يمتدّ عبر ثلاثة صفوف

```html
<div class="grid grid-col-3 gap-2">
  <aside class="row-start-1 row-end-4">الشريط الجانبي</aside>
  <div>1</div>
  <div>2</div>
  <div>3</div>
  <div>4</div>
  <div>5</div>
  <div>6</div>
</div>
```

### الأسماء البديلة

لكل صنف أيضًا اسم مستعار مع البادئة `grid-`، مثل `grid-row-end-3` أو `grid-row-end-auto`. القيم متطابقة. استخدم الأسماء القصيرة في الترميز لمطابقة فئات الأعمدة `col-end-*`.

## القيود

- يضيف رقم السطر الذي يتجاوز الصفوف في القالب صفوفًا فارغة إلى هذا السطر.

## انظر أيضًا

- [بداية صفّ الشبكة](/ar/utilities/grid/grid-row-start/)
- [امتداد العنصر عبر الصفوف](/ar/utilities/grid/grid-row/)
- [نهاية عمود الشبكة](/ar/utilities/grid/grid-column-end/)
