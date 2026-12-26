---
title: "محاذاة المحتوى على المحور العرضي"
description: "خطوط الموضع في حاوية أو صفوف مرنة التفاف في الشبكة عندما يكون هناك مساحة إضافية على طول المحور الصليب."
---

# محاذاة المحتوى على المحور العرضي

تحدد فئات `content-cross-*` `align-content`، التي تضع الخطوط في حاوية أو صفوف مرنة للتغليف في شبكة، وتوزع مساحة إضافية عندما تكون الحاوية أطول من محتوياتها. استخدمها لكتل ذات ارتفاع ثابت مع عناصر التفاف.

## مثال

### القيم

تستخدم هذه الحاوية المرنة ذات الارتفاع الثابت `flex-wrap`. خمسة عناصر التفاف على سطرين. يظهر الملصق أعلاه كل مثال صنف الحاوية.

:::example {id="utilities/grid-and-flexbox-utilities/align-content" label="content-cross-start … content-cross-stretch"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:--- |:--- |:--- |
| `content-cross-start` | `align-content: flex-start` | — |
| `content-cross-end` | `align-content: flex-end` | — |
| `content-cross-center` | `align-content: center` | — |
| `content-cross-between` | `align-content: space-between` | — |
| `content-cross-around` | `align-content: space-around` | — |
| `content-cross-evenly` | `align-content: space-evenly` | — |
| `content-cross-stretch` | `align-content: stretch` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:content-cross-start`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار الصنف

- خطوط مجموعة `content-cross-start` و `content-cross-center` و `content-cross-end` في البداية أو المركز أو النهاية.
- `content-cross-between` و `content-cross-around` و `content-cross-evenly` توزع المساحة بين الخطوط بنفس طريقة [`justify-between`، `justify-around`، و `justify-evenly`](/ar/utilities/grid-and-flexbox-utilities/justify-content/).
- `content-cross-stretch` تمتد خطوط لتقاسم الارتفاع المتاح. هذا هو الافتراضي حاوية فليكس.

### وسوم داخل كتلة ثابتة الارتفاع

```html
<div class="flex flex-wrap content-cross-start gap-1 h-f0">
  <span>التسمية</span>
  <span>التسمية</span>
  <span>التسمية</span>
</div>
```

## القيود

- في حاوية مرنة، تتطلب الصنف [`flex-wrap`](/ar/utilities/flex/flex-wrap/) أو `flex-wrap-reverse`.
- تتطلب المحاذاة ارتفاعًا إضافيًا. بدون ارتفاع محدد، تتناسب الحاوية مع خطوطها دون مساحة حرة للتوزيع.
- تنقل فئات `content-cross-*` خطوطًا كاملة. استخدم فئات [`items-cross-*`](/ar/utilities/grid-and-flexbox-utilities/align-items/) لمحاذاة العناصر داخل سطر.

## انظر أيضًا

- [محاذاة العناصر على المحور العرضي](/ar/utilities/grid-and-flexbox-utilities/align-items/)
- [محاذاة المحتوى على المحورين](/ar/utilities/grid-and-flexbox-utilities/place-content/)
- [التفاف عناصر Flexbox](/ar/utilities/flex/flex-wrap/)
