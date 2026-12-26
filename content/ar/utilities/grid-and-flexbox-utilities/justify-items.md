---
title: "محاذاة عناصر الشبكة على المحور السطري"
description: "محاذاة جميع عناصر الشبكة أفقيا داخل خلاياها."
---

# محاذاة عناصر الشبكة على المحور السطري

تحدد فئات `items-main-*` `justify-items`، التي تضع كل عنصر شبكة في بداية أو مركز أو نهاية خليته أفقيًا، أو تمدده لملء العرض. استخدمها عندما تكون العناصر أضيق من أعمدةها ويجب أن تحتفظ بعرضها.

## مثال

### القيم

الشبكة لها ثلاثة أعمدة. كل عنصر واسع مثل نصه. التسمية فوق كل مثال يظهر صنف الحاوية.

:::example {id="utilities/grid-and-flexbox-utilities/justify-items" label="items-main-start, center, end, stretch"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:--- |:--- |:--- |
| `items-main-start` | `justify-items: start` | — |
| `items-main-end` | `justify-items: end` | — |
| `items-main-center` | `justify-items: center` | — |
| `items-main-stretch` | `justify-items: stretch` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:items-main-start`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار الصنف

- `items-main-stretch` يمدد العناصر لملء عرض الخلية. هذا هو الافتراضي. استخدم الصنف لاستعادتها بعرض منفذ عرض مختلف.
- `items-main-start` و `items-main-center` و `items-main-end` يضعون العناصر في بداية أو مركز أو نهاية خلاياهم ويحافظون على عرضها.

### توسيط الأزرار داخل الأعمدة

```html
<div class="grid grid-col-3 items-main-center gap-2">
  <button type="button">واحد</button>
  <button type="button">اثنان</button>
  <button type="button">ثلاثة</button>
</div>
```

استخدم فئات [`self-main-*`](/ar/utilities/grid-and-flexbox-utilities/justify-self/) لمحاذاة عنصر واحد أو [`items-*`](/ar/utilities/grid-and-flexbox-utilities/place-items/) لمحاذاة كلا المحورين في وقت واحد.

## القيود

- تنطبق هذه الأصناف فقط على الشبكات. تتجاهل حاويات Flex `justify-items`. استخدم فئات [`justify-*`](/ar/utilities/grid-and-flexbox-utilities/justify-content/) لوضع العناصر المرنة على طول المحور الرئيسي.
- تتبع بداية الخلية اتجاه الكتابة. مع `dir="rtl"`، يقوم `items-main-start` بمحاذاة العناصر على الحافة اليمنى.

## انظر أيضًا

- [محاذاة عنصر شبكة واحد على المحور السطري](/ar/utilities/grid-and-flexbox-utilities/justify-self/)
- [محاذاة العناصر على المحور العرضي](/ar/utilities/grid-and-flexbox-utilities/align-items/)
- [محاذاة العناصر على المحورين](/ar/utilities/grid-and-flexbox-utilities/place-items/)
