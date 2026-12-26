---
title: "نهاية عمود الشبكة"
description: "اضبط خط الشبكة حيث ينتهي عنصر."
---

# نهاية عمود الشبكة

تحدد فئات `col-end-*` `grid-column-end`، خط الشبكة حيث ينتهي العنصر. استخدمها مع [`col-start-*`](/ar/utilities/grid/grid-column-start/) عندما يكون من الأسهل تحديد خطوط البداية والنهاية بدلاً من العرض.

## مثال

### رقم خطّ الشبكة

الشبكة لديها ستة أعمدة، مرقمة في الصف العلوي. خط `7` يمثل الحافة اليمنى من العمود السادس، لذلك `col-start-1 col-end-7` يمتد الصف بأكمله.

:::example {id="utilities/grid/grid-column-end" label="col-end-4, col-start-2 col-end-6, col-start-1 col-end-7"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:--- |:--- |:--- |
| `col-end-1` | `grid-column-end: 1` | — |
| `col-end-2` | `grid-column-end: 2` | — |
| `col-end-3` | `grid-column-end: 3` | — |
| `col-end-4` | `grid-column-end: 4` | — |
| `col-end-5` | `grid-column-end: 5` | — |
| `col-end-6` | `grid-column-end: 6` | — |
| `col-end-7` | `grid-column-end: 7` | — |
| `col-end-8` | `grid-column-end: 8` | — |
| `col-end-9` | `grid-column-end: 9` | — |
| `col-end-10` | `grid-column-end: 10` | — |
| `col-end-11` | `grid-column-end: 11` | — |
| `col-end-12` | `grid-column-end: 12` | — |
| `col-end-13` | `grid-column-end: 13` | — |
| `col-end-auto` | `grid-column-end: auto` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:col-end-1`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار الصنف

- `col-end-1` إلى `col-end-13` تحديد الخط حيث ينتهي العنصر. بدون `col-start-*`، يحتل العنصر العمود مباشرة قبل هذا السطر.
- `col-end-auto` يتيح للشبكة اختيار خط النهاية. استخدمه لتجاوز `col-end-*` بعرض منفذ عرض مختلف.

### البداية والنهاية

```html
<div class="grid grid-col-6 gap-2">
  <div class="col-start-2 col-end-6">من العمود الثاني إلى الخامس</div>
</div>
```

## القيود

- يضيف رقم السطر الذي يتجاوز القالب أعمدة إلى يمينه.
- أرقام الأسطر تتبع اتجاه الكتابة. مع `dir="rtl"`، السطر الأخير هو الحافة اليسرى للشبكة.

## انظر أيضًا

- [بداية عمود الشبكة](/ar/utilities/grid/grid-column-start/)
- [امتداد العنصر عبر الأعمدة](/ar/utilities/grid/grid-column/)
- [نهاية صفّ الشبكة](/ar/utilities/grid/grid-row-end/)
