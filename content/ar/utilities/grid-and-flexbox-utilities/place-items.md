---
title: "محاذاة العناصر على المحورين"
description: "محاذاة عناصر الشبكة أفقيا ورأسيا داخل خلاياها مع صنف واحدة."
---

# محاذاة العناصر على المحورين

تحدد فئات `items-*` `place-items`، بتعيين قيمة واحدة إلى `align-items` و`justify-items` لمحاذاة كل عنصر داخل خلية الشبكة. استخدم `items-center` لمركز محتويات الخلية.

## مثال

### القيم

هذه الشبكة ذات الارتفاع الثابت لها ثلاثة أعمدة. الملصق فوق كل مثال يظهر صنف الحاوية.

:::example {id="utilities/grid-and-flexbox-utilities/place-items" label="items-start, items-center, items-end, items-stretch"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:--- |:--- |:--- |
| `items-start` | `align-items: start; justify-items: start; place-items: start` | — |
| `items-end` | `align-items: end; justify-items: end; place-items: end` | — |
| `items-center` | `align-items: center; justify-items: center; place-items: center` | — |
| `items-stretch` | `align-items: stretch; justify-items: stretch; place-items: stretch` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:items-start`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار الصنف

- `items-start` و `items-center` و `items-end` يضعون عناصر في بداية أو مركز أو نهاية خلاياهم على طول كلا المحورين ويحافظون على أحجامها.
- `items-stretch` يمد العناصر لملء خلاياها. هذا هو الافتراضي الشبكة.

### توسيط الأيقونات داخل الخلايا

```html
<div class="grid grid-col-4 auto-rows-fr items-center gap-1">
  <img src="1.svg" alt="الأول">
  <img src="2.svg" alt="الثاني">
  <img src="3.svg" alt="الثالث">
  <img src="4.svg" alt="الرابع">
</div>
```

استخدم فئتي [`items-cross-*`](/ar/utilities/grid-and-flexbox-utilities/align-items/) و[`items-main-*`](/ar/utilities/grid-and-flexbox-utilities/justify-items/) لمحاذاة محور واحد.

## القيود

- في حاوية مرنة، فقط جزء المحور العرضي يصبح ساري المفعول. `flex items-center` يضبط العناصر على طول المحور العرضي مثل `items-cross-center`. استخدم فئات [`justify-*`](/ar/utilities/grid-and-flexbox-utilities/justify-content/) لوضع العناصر على طول المحور الرئيسي.

## انظر أيضًا

- [محاذاة العناصر على المحور العرضي](/ar/utilities/grid-and-flexbox-utilities/align-items/)
- [محاذاة عناصر الشبكة على المحور السطري](/ar/utilities/grid-and-flexbox-utilities/justify-items/)
- [محاذاة عنصر واحد على المحورين](/ar/utilities/grid-and-flexbox-utilities/place-self/)
