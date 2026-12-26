---
title: "بداية عمود الشبكة"
description: "ضع عنصر شبكة في عمود مرقم."
---

# بداية عمود الشبكة

تعيين فئات `col-start-*` `grid-column-start`، خط الشبكة حيث يبدأ عنصر. استخدمها لنقل عنصر إلى اليمين وترك أعمدة فارغة على اليسار، أو لوضعه في عمود معين بغض النظر عن ترتيب الترميز.

## مثال

### رقم خطّ الشبكة

الشبكة لديها ستة أعمدة، مرقمة في الصف العلوي. الخط `1` يمثل الحافة اليسرى من العمود الأول، لذلك `col-start-3` يضع العنصر في العمود الثالث.

:::example {id="utilities/grid/grid-column-start" label="col-start-3, col-start-2 col-span-4, col-start-5 col-span-2"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:--- |:--- |:--- |
| `col-start-1` | `grid-column-start: 1` | — |
| `col-start-2` | `grid-column-start: 2` | — |
| `col-start-3` | `grid-column-start: 3` | — |
| `col-start-4` | `grid-column-start: 4` | — |
| `col-start-5` | `grid-column-start: 5` | — |
| `col-start-6` | `grid-column-start: 6` | — |
| `col-start-7` | `grid-column-start: 7` | — |
| `col-start-8` | `grid-column-start: 8` | — |
| `col-start-9` | `grid-column-start: 9` | — |
| `col-start-10` | `grid-column-start: 10` | — |
| `col-start-11` | `grid-column-start: 11` | — |
| `col-start-12` | `grid-column-start: 12` | — |
| `col-start-13` | `grid-column-start: 13` | — |
| `col-start-auto` | `grid-column-start: auto` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:col-start-1`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار الصنف

- `col-start-1` من خلال `col-start-13` تحديد الخط حيث يبدأ البند. شبكة اثني عشر عمود لديها ثلاثة عشر خطوط.
- `col-start-auto` يتيح للشبكة اختيار موضع. استخدمه لتجاوز `col-start-*` بعرض منفذ عرض مختلف.

استخدم `col-span-*` لتحديد خط البداية والمدى، أو [`col-end-*`](/ar/utilities/grid/grid-column-end/) لتحديد خطوط البداية والنهاية.

### توسيط كتلة داخل شبكة

```html
<div class="grid grid-col-12 gap-2">
  <article class="col-span-12 md:col-start-3 md:col-span-8">نصّ المقالة</article>
</div>
```

## القيود

- يضيف رقم السطر الذي يتجاوز القالب أعمدة إلى يمينه.
- أرقام الخطوط تتبع اتجاه الكتابة. مع `dir="rtl"`، الخط `1` هو الحافة اليمنى للشبكة.

## انظر أيضًا

- [نهاية عمود الشبكة](/ar/utilities/grid/grid-column-end/)
- [امتداد العنصر عبر الأعمدة](/ar/utilities/grid/grid-column/)
- [بداية صفّ الشبكة](/ar/utilities/grid/grid-row-start/)
