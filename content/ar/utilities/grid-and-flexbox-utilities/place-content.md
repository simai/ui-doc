---
title: "محاذاة المحتوى على المحورين"
description: "محتوى الموضع أفقياً ورأسياً في شبكة أو حاوية مرنة التفاف مع صنف واحدة."
---

# محاذاة المحتوى على المحورين

تحدد فئات `content-*` `place-content`، بتعيين قيمة واحدة إلى `align-content` و `justify-content`. في الشبكة، يضعون الأعمدة والصفوف. في حاوية فليكس التفاف، يضعون كل من العناصر داخل سطر والخطوط نفسها. استخدم `content-center` لمركز المحتوى في كتلة ذات ارتفاع ثابت.

## مثال

### القيم

تستخدم هذه الحاوية المرنة ذات الارتفاع الثابت `flex-wrap`. يظهر الملصق أعلاه كل مثال صنف الحاوية.

:::example {id="utilities/grid-and-flexbox-utilities/place-content" label="content-start … content-stretch"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:--- |:--- |:--- |
| `content-center` | `align-content: center; justify-content: center; place-content: center` | — |
| `content-start` | `align-content: start; justify-content: start; place-content: start` | — |
| `content-end` | `align-content: end; justify-content: end; place-content: end` | — |
| `content-between` | `align-content: space-between; justify-content: space-between; place-content: space-between` | — |
| `content-around` | `align-content: space-around; justify-content: space-around; place-content: space-around` | — |
| `content-evenly` | `align-content: space-evenly; justify-content: space-evenly; place-content: space-evenly` | — |
| `content-stretch` | `align-content: stretch; justify-content: stretch; place-content: stretch` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:content-center`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار الصنف

- `content-start` و `content-center` و `content-end` محتوى المجموعة في البداية أو المركز أو النهاية على كلا المحورين.
- `content-between` و `content-around` و `content-evenly` توزع مساحة حرة بين العناصر والخطوط على كلا المحورين.
- `content-stretch` تمتد خطوط لتقاسم الارتفاع المتاح. أفقيا، البنود فليكس البقاء في البداية.

### توسيط المحتوى داخل كتلة

```html
<div class="grid content-center h-f0">
  <p>في الوسط على كلا المحورين</p>
</div>
```

استخدم فئتي [`justify-*`](/ar/utilities/grid-and-flexbox-utilities/justify-content/) و[`content-cross-*`](/ar/utilities/grid-and-flexbox-utilities/align-content/) لمحاذاة محور واحد.

## القيود

- بدون [`flex-wrap`](/ar/utilities/flex/flex-wrap/)، لا يكون للجزء الرأسي من الصنف أي تأثير في حاوية مرنة.
- المحاذاة العمودية تتطلب ارتفاعًا إضافيًا. بدون ارتفاع محدد، لا يوجد للكتلة مساحة حرة للتوزيع رأسيًا.
- تخدم `content-*` و `content` أغراضًا مختلفة. هذا الأخير يحدد `display: contents` ويتم توثيقه تحت [عرض العنصر](/ar/utilities/layout/display/).

## انظر أيضًا

- [محاذاة المحتوى على المحور الرئيسي](/ar/utilities/grid-and-flexbox-utilities/justify-content/)
- [محاذاة المحتوى على المحور العرضي](/ar/utilities/grid-and-flexbox-utilities/align-content/)
- [محاذاة العناصر على المحورين](/ar/utilities/grid-and-flexbox-utilities/place-items/)
