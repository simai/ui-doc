---
title: "محاذاة عنصر شبكة واحد على المحور السطري"
description: "محاذاة عنصر شبكة واحد أفقيا داخل خليته."
---

# محاذاة عنصر شبكة واحد على المحور السطري

تحدد فئات `self-main-*` `justify-self`، التي تضع عنصر شبكة واحد أفقياً داخل خليته بشكل مستقل عن إعداد [`items-main-*`](/ar/utilities/grid-and-flexbox-utilities/justify-items/) للحاوية. استخدمها لمحاذاة عنصر بشكل مختلف عن جيرانها.

## مثال

### القيم

الشبكة لها عمود واحد. العنصر واسع مثل نصه. التسمية فوق كل مثال تظهر صنف العنصر.

:::example {id="utilities/grid-and-flexbox-utilities/justify-self" label="self-main-auto … self-main-stretch"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:--- |:--- |:--- |
| `self-main-auto` | `justify-self: auto` | — |
| `self-main-start` | `justify-self: start` | — |
| `self-main-end` | `justify-self: end` | — |
| `self-main-center` | `justify-self: center` | — |
| `self-main-stretch` | `justify-self: stretch` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:self-main-auto`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار الصنف

- `self-main-auto` يتبع إعداد محاذاة الحاوية. هذا هو الافتراضي. استخدمه لتجاوز `self-main-*` بعرض منفذ عرض مختلف.
- `self-main-start` و `self-main-center` و `self-main-end` يضعون العنصر في بداية أو مركز أو نهاية خليته ويحافظون على عرضه.
- `self-main-stretch` يمدد العنصر لملء عرض الخلية.

### زرّ عند نهاية النموذج

```html
<form class="grid gap-2">
  <label>First name <input type="text"></label>
  <button class="self-main-end" type="submit">إرسال</button>
</form>
```

## القيود

- تنطبق الصنف فقط على الشبكات. تتجاهل حاويات Flex `justify-self`. استخدم هامش `m-inline-start-auto` لدفع عنصر فليكس واحد إلى نهاية الصف.
- تتبع بداية الخلية اتجاه الكتابة. مع `dir="rtl"`، يقوم `self-main-start` بمحاذاة العناصر على الحافة اليمنى.

## انظر أيضًا

- [محاذاة عناصر الشبكة على المحور السطري](/ar/utilities/grid-and-flexbox-utilities/justify-items/)
- [محاذاة عنصر واحد على المحور العرضي](/ar/utilities/grid-and-flexbox-utilities/align-self/)
- [محاذاة عنصر واحد على المحورين](/ar/utilities/grid-and-flexbox-utilities/place-self/)
