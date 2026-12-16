---
title: "محاذاة العناصر على المحور العرضي"
description: "محاذاة العناصر المرن أو الشبكة في بداية أو مركز أو نهاية أو خطّ الأساس للمحور المتقاطع، أو تمديدها لملء الارتفاع المتاح."
---

# محاذاة العناصر على المحور العرضي

تحدد فئات `items-cross-*` `align-items`، التي تضبط العناصر على طول المحور العرضي. في صف مرن، تصطف العناصر عموديًا. في الشبكة، تصطف العناصر رأسيًا داخل خلاياها. استخدم هذه الأصناف لوضع رمز بجانب الملصق أو الحفاظ على البطاقات من التمدد إلى ارتفاع جيرانها.

## مثال

### القيم

هذه الحاوية المرنة لها ارتفاع ثابت. يحتوي العنصر الثاني على سطرين من النص. يظهر الملصق الموجود فوق كل مثال صنف الحاوية.

:::example {id="utilities/grid-and-flexbox-utilities/align-items" label="items-cross-start, center, end, stretch"}
:::

### خطّ الأساس

النص له أحجام خطوط مختلفة. محاذاة المركز تصطف فوق مراكز العناصر. محاذاة الخطّ الأساسي تصطف النص داخلها.

:::example {id="utilities/grid-and-flexbox-utilities/align-items-baseline" label="items-cross-center وitems-cross-baseline"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:--- |:--- |:--- |
| `items-cross-start` | `align-items: start` | — |
| `items-cross-end` | `align-items: end` | — |
| `items-cross-center` | `align-items: center` | — |
| `items-cross-baseline` | `align-items: baseline` | — |
| `items-cross-stretch` | `align-items: stretch` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:items-cross-start`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار الصنف

- `items-cross-stretch` يمدد العناصر لملء ارتفاع الخط. هذا هو الافتراضي. استخدم الصنف لاستعادتها بعرض منفذ عرض مختلف.
- `items-cross-start` و `items-cross-center` و `items-cross-end` تضع العناصر في البداية أو المركز أو النهاية والحفاظ على ارتفاعاتها.
- `items-cross-baseline` يصطف خطوط أساس النص. استخدمه لتسمية بجانب عدد كبير أو حقول النموذج التي تستخدم تسمياتها أحجام خطوط مختلفة.

### الأيقونة والتسمية

```html
<a class="flex items-cross-center gap-1" href="/profile">
  <img class="w-c0 h-c0" src="profile.svg" alt="">
  الملف الشخصي
</a>
```

استخدم فئات [`self-cross-*`](/ar/utilities/grid-and-flexbox-utilities/align-self/) لمحاذاة عنصر واحد. استخدم فئات [`items-*`](/ar/utilities/grid-and-flexbox-utilities/place-items/) لتعيين المحاذاة على كلا المحورين في وقت واحد.

## القيود

- مع [`flex-col`](/ar/utilities/flex/flex-direction/)، يكون المحور العرضي أفقيًا وتقوم هذه الأصناف بمحاذاة العناصر عبر العرض.
- لا يمكن لـ `items-cross-stretch` أن يمد عنصرًا بارتفاع واضح.

## انظر أيضًا

- [محاذاة عنصر واحد على المحور العرضي](/ar/utilities/grid-and-flexbox-utilities/align-self/)
- [محاذاة المحتوى على المحور الرئيسي](/ar/utilities/grid-and-flexbox-utilities/justify-content/)
- [محاذاة العناصر على المحورين](/ar/utilities/grid-and-flexbox-utilities/place-items/)
