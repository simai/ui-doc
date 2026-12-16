---
title: "اتجاه Flexbox"
description: "ترتيب العناصر المرنة في صف أو عمود، بترتيب إلى الأمام أو العكس."
---

# اتجاه Flexbox

`flex-row` و `flex-col` فئات تعيين `flex-direction`، المحور الرئيسي للحاوية المرن، إلى صف أو عمود. المتغيرات مع `-reverse` عكس ترتيب البند. استخدامها مع [`flex`](/ar/utilities/layout/display/) لضبط الاتجاه أو تغييره في عرض عرض عرض مختلفة.

## مثال

### الصفّ والعمود

جميع العناصر الثلاثة لها نفس ترتيب الترميز في كل مثال. يوضح الملصق الموجود فوق كل مثال صنف الحاوية.

:::example {id="utilities/flex/flex-direction" label="flex-row, flex-row-reverse, flex-col, flex-col-reverse"}
:::

### عرض النافذة

بادئة العرض تطبق الصنف في عرض منفذ العرض هذا وما فوقه. تغيير حجم منفذ العرض. العناصر تشكل عمودا على شاشات ضيقة و صف من `md` حتى.

:::example {id="utilities/flex/flex-direction-responsive" label="flex-col md:flex-row"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:--- |:--- |:--- |
| `flex-row` | `flex-direction: row` | — |
| `flex-col` | `flex-direction: column` | — |
| `flex-row-reverse` | `flex-direction: row-reverse` | — |
| `flex-col-reverse` | `flex-direction: column-reverse` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:flex-row`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار الصنف

- `flex-row` هو الاتجاه الافتراضي للحاوية المرنة. استخدمه لاستعادة صف بعد `flex-col` بعرض عرض مختلف.
- `flex-col` يكدس العناصر عموديا، كما هو الحال في شكل، قائمة، أو قائمة بطاقة على الهاتف.
- `flex-row-reverse` و `flex-col-reverse` عكس النظام البصري. يبقى أمر الترميز كما هو.

### عمود على الهواتف وصفّ على الشاشات الأعرض

```html
<div class="flex flex-col md:flex-row gap-2">
  <aside class="md:basis-1/4">عوامل التصفية</aside>
  <main class="md:basis-3/4">قائمة</main>
</div>
```

الاتجاه يحدد أيضا كيفية عمل الأصناف الأخرى. مع `flex-col`، تقوم فئات [`justify-*`](/ar/utilities/grid-and-flexbox-utilities/justify-content/) بمحاذاة العناصر رأسياً وتقوم فئات [`items-cross-*`](/ar/utilities/grid-and-flexbox-utilities/align-items/) بمحاذاةها أفقياً.

## القيود

- `flex-row` يتبع اتجاه الكتابة. مع `dir="rtl"`، يعمل الصف من اليمين إلى اليسار، ويعمل `flex-row-reverse` من اليسار إلى اليمين.
- المتغيرات مع `-reverse` تغيير النظام البصري. التركيز لوحة المفاتيح وقارئات الشاشة متابعة ترتيب الترميز. إذا كان النظام يؤثر على معنى، تغيير الترميز.

## انظر أيضًا

- [عرض العنصر](/ar/utilities/layout/display/)
- [التفاف عناصر Flexbox](/ar/utilities/flex/flex-wrap/)
- [ترتيب العناصر](/ar/utilities/grid-and-flexbox-utilities/order/)
- [محاذاة المحتوى على المحور الرئيسي](/ar/utilities/grid-and-flexbox-utilities/justify-content/)
