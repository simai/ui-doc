---
title: "محاذاة عنصر واحد على المحورين"
description: "محاذاة عنصر شبكة واحدة أفقيا ورأسيا داخل خليته مع صنف واحدة."
---

# محاذاة عنصر واحد على المحورين

تحدد فئات `self-*` `place-self`، بتعيين قيمة واحدة إلى `align-self` و `justify-self` لوضع عنصر شبكة واحد بشكل مستقل عن إعداد [`items-*`](/ar/utilities/grid-and-flexbox-utilities/place-items/) للحاوية. استخدمها لوضع عنصر في زاوية أو في وسط خليته.

## مثال

### القيم

الشبكة لها خلية واحدة ثابتة الارتفاع. التسمية فوق كل مثال يظهر صنف العنصر.

:::example {id="utilities/grid-and-flexbox-utilities/place-self" label="self-auto … self-stretch"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:--- |:--- |:--- |
| `self-auto` | `align-self: auto; justify-self: auto; place-self: auto` | — |
| `self-start` | `align-self: start; justify-self: start; place-self: start` | — |
| `self-end` | `align-self: end; justify-self: end; place-self: end` | — |
| `self-center` | `align-self: center; justify-self: center; place-self: center` | — |
| `self-stretch` | `align-self: stretch; justify-self: stretch; place-self: stretch` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:self-auto`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار الصنف

- `self-auto` يتبع إعداد محاذاة الحاوية. هذا هو الافتراضي. استخدمه لتجاوز `self-*` بعرض منفذ عرض مختلف.
- `self-start` و `self-center` و `self-end` يضعان العنصر في البداية أو المركز أو النهاية على كلا المحورين ويحافظان على حجمه.
- `self-stretch` يمدد العنصر لملء خليته.

### وسم في زاوية البطاقة

```html
<div class="grid">
  <img class="row-start-1 col-start-1" src="photo.jpg" alt="صورة">
  <span class="row-start-1 col-start-1 self-start">جديد</span>
</div>
```

## القيود

- في حاوية مرنة، فقط جزء `align-self` يصبح ساري المفعول. تقوم الصنف بمحاذاة العنصر على طول المحور العرضي مثل [`self-cross-*`](/ar/utilities/grid-and-flexbox-utilities/align-self/).
- تطبيق الصنف على العنصر نفسه.

## انظر أيضًا

- [محاذاة العناصر على المحورين](/ar/utilities/grid-and-flexbox-utilities/place-items/)
- [محاذاة عنصر واحد على المحور العرضي](/ar/utilities/grid-and-flexbox-utilities/align-self/)
- [محاذاة عنصر شبكة واحد على المحور السطري](/ar/utilities/grid-and-flexbox-utilities/justify-self/)
