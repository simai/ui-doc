---
title: "امتداد العنصر عبر الصفوف"
description: "اضبط عدد الصفوف التي تمتد إليها الشبكة."
---

# امتداد العنصر عبر الصفوف

تعيين فئات `row-span-*` `grid-row`، عدد صفوف الشبكة يمتد عنصر. استخدامها لتمديد بطاقة أو صورة أو شريط جانبي إلى ارتفاع عدة عناصر مجاورة.

## مثال

### عدد الصفوف

الشبكة لها ثلاثة أعمدة. العنصر المميز يظهر فئته. استخدم `row-span-full` في شبكة مع قالب صف، مثل `grid-row-3` في هذا المثال.

:::example {id="utilities/grid/grid-row" label="row-span-2, row-span-3، وrow-span-full"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:--- |:--- |:--- |
| `row-auto` | `grid-row: auto` | — |
| `row-span-1` | `grid-row: span 1 / span 1` | — |
| `row-span-2` | `grid-row: span 2 / span 2` | — |
| `row-span-3` | `grid-row: span 3 / span 3` | — |
| `row-span-4` | `grid-row: span 4 / span 4` | — |
| `row-span-5` | `grid-row: span 5 / span 5` | — |
| `row-span-6` | `grid-row: span 6 / span 6` | — |
| `row-span-full` | `grid-row: 1 / -1` | — |

للاطّلاع على الأسماء القديمة وبدائلها، انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة).

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:row-auto`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار الصنف

- `row-span-1` إلى `row-span-6` تحديد عدد الصفوف التي يمتد العنصر من الموضع الذي تعينه الشبكة.
- يمتد `row-span-full` من الصف الأول إلى الصف الأخير في قالب [`grid-row-*`](/ar/utilities/grid/grid-template-rows/).
- `row-auto` يعيد تعيين فترة إلى صف واحد.

استخدم [`row-start-*`](/ar/utilities/grid/grid-row-start/) و [`row-end-*`](/ar/utilities/grid/grid-row-end/) لتعيين خطوط البداية والنهاية للعنصر.

### بطاقة كبيرة في معرض

```html
<div class="grid grid-col-3 gap-2">
  <figure class="row-span-2">الصورة الرئيسية</figure>
  <figure>صورة</figure>
  <figure>صورة</figure>
  <figure>صورة</figure>
  <figure>صورة</figure>
</div>
```

### الأسماء البديلة

لكل صنف أيضًا اسم مستعار مع البادئة `grid-`، مثل `grid-row-span-2` أو `grid-row-span-full` أو `grid-row-auto`. القيم متطابقة. استخدم الأسماء القصيرة في الترميز لمطابقة فئات الأعمدة `col-span-*`.

## القيود

- `row-span-full` يمتد فقط الصفوف في القالب. في شبكة بدون قالب، يحتل العنصر صفًا واحدًا.
- `row-span-2` يحدد مدى عنصر. وبالمثل المسمى `grid-row-2` يحدد قالب الصف على الحاوية.

## انظر أيضًا

- [قالب صفوف الشبكة](/ar/utilities/grid/grid-template-rows/)
- [بداية صفّ الشبكة](/ar/utilities/grid/grid-row-start/)
- [نهاية صفّ الشبكة](/ar/utilities/grid/grid-row-end/)
- [امتداد العنصر عبر الأعمدة](/ar/utilities/grid/grid-column/)
