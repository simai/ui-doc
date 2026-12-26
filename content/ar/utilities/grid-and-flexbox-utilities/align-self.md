---
title: "محاذاة عنصر واحد على المحور العرضي"
description: "محاذاة واحد فليكس أو عنصر الشبكة بشكل مستقل عن جيرانها على طول المحور الصليب."
---

# محاذاة عنصر واحد على المحور العرضي

تحدد فئات `self-cross-*` `align-self`، التي تضع عنصرًا واحدًا على طول المحور العرضي بشكل مستقل عن إعداد [`items-cross-*`](/ar/utilities/grid-and-flexbox-utilities/align-items/) للحاوية. استخدمها لوضع عنصر واحد بشكل مختلف، مثل زر في أسفل البطاقة أو رمز في الزاوية العلوية.

## مثال

### القيم

الحاوية تستخدم `items-cross-stretch`. تمتد العناصر الخارجية إلى الارتفاع الكامل، بينما يستخدم العنصر الأوسط صنف المحاذاة الخاصة به.

:::example {id="utilities/grid-and-flexbox-utilities/align-self" label="self-cross-auto … self-cross-baseline"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:--- |:--- |:--- |
| `self-cross-auto` | `align-self: auto` | — |
| `self-cross-start` | `align-self: start` | — |
| `self-cross-end` | `align-self: end` | — |
| `self-cross-center` | `align-self: center` | — |
| `self-cross-stretch` | `align-self: stretch` | — |
| `self-cross-baseline` | `align-self: baseline` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:self-cross-auto`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار الصنف

- `self-cross-auto` يتبع إعداد محاذاة الحاوية. هذا هو الافتراضي. استخدمه لتجاوز `self-cross-*` بعرض منفذ عرض مختلف.
- `self-cross-start` و `self-cross-center` و `self-cross-end` يضعون العنصر في البداية أو المركز أو النهاية ويحافظون على ارتفاعه.
- `self-cross-stretch` تمتد العنصر لملء ارتفاع الخط.
- `self-cross-baseline` يوفق خط أساس نص العنصر مع خطّ الأساس لجيرانه.

### زرّ يحتفظ بحجمه

```html
<div class="flex gap-2">
  <p>وصف طويل يمتدّ على عدة أسطر.</p>
  <button class="self-cross-start" type="button">مزيد من المعلومات</button>
</div>
```

## القيود

- تنطبق الصنف على طفل مباشر من حاوية مرنة أو شبكة.
- مع [`flex-col`](/ar/utilities/flex/flex-direction/)، يكون المحور العرضي أفقيًا وتقوم الصنف بمحاذاة العنصر عبر العرض.

## انظر أيضًا

- [محاذاة العناصر على المحور العرضي](/ar/utilities/grid-and-flexbox-utilities/align-items/)
- [محاذاة عنصر شبكة واحد على المحور السطري](/ar/utilities/grid-and-flexbox-utilities/justify-self/)
- [محاذاة عنصر واحد على المحورين](/ar/utilities/grid-and-flexbox-utilities/place-self/)
