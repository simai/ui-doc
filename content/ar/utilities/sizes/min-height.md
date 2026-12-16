---
title: "الارتفاع الأدنى"
description: "احتفظ بعنصر على الأقل بطوله مثل الأصل أو منفذ العرض أو محتواه أو قم بإزالة الحد الأدنى التلقائي للارتفاع في تخطيط مرن."
---

# الارتفاع الأدنى

`min-height`. يمكن أن ينمو العنصر أطول من القيمة المحددة. استخدمها عندما يجب أن تملأ الكتلة ارتفاع الأصل أو منفذ العرض على الأقل ولا تزال تنمو مع محتواها.

## أمثلة

### ارتفاع العنصر الأب

يمثل المخطط المتقطع أحد العنصر الأبين بارتفاع `h-e6`. مع `min-h-full`، يملأ العنصر ارتفاع العنصر الأب على الرغم من تعيين ارتفاعه إلى `h-c0`.

:::example {id="utilities/sizes/min-height" label="min-h-full"}
:::

### ارتفاع المحتوى

كل عينة لديها ارتفاع `h-a8`، أقل من احتياجات النص. بدون الحد الأدنى، يمتد النص إلى ما وراء الخلفية. `min-h-min` و `min-h-max` و `min-h-fit` توسع العنصر إلى ارتفاع المحتوى.

:::example {id="utilities/sizes/min-height-content" label="min-h-min, min-h-max وmin-h-fit"}
:::

### التمرير في عمود Flexbox

افتراضياً، لن ينكمش العنصر المرن إلى ما دون ارتفاع المحتوى، لذا يتم قص القائمة المتداخلة في الإطار بدلاً من التمرير. إضافة `min-h-0` يزيل الحد الأدنى. يأخذ العنصر المساحة المتبقية وتنتقل القائمة داخله.

:::example {id="utilities/sizes/min-height-flex" label="min-h-0 داخل عمود Flexbox"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `min-h-full` | `min-height: 100%` | — |
| `min-h-screen` | `min-height: 100vh` | — |
| `min-h-min` | `min-height: -webkit-min-content; min-height: -moz-min-content; min-height: min-content` | — |
| `min-h-max` | `min-height: -webkit-max-content; min-height: -moz-max-content; min-height: max-content` | — |
| `min-h-fit` | `min-height: -webkit-fit-content; min-height: -moz-fit-content; min-height: fit-content` | — |
| `min-h-0` | `min-height: 0` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:min-h-full`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار قيمة

- استخدم `min-h-screen` لصفحة أو قسم تمهيدي يجب أن يكون على الأقل بطول منفذ العرض وينمو مع محتواه.
- استخدم `min-h-full` للكتلة التي يجب أن تكون على الأقل بطول أحد العنصر الأبين بارتفاع محدد.
- استخدم `min-h-0` لعنصر مرن أو شبكة مع محتوى قابل للتمرير.
- استخدم `min-h-fit` لعنصر ذي ارتفاع ثابت يجب أن يتوسع لتجنب نص القطع.

```html
<body class="flex flex-col min-h-screen">
  <header>…</header>
  <main class="flex-1">…</main>
  <footer>…</footer>
</body>

<div class="flex flex-col h-screen">
  <header>…</header>
  <div class="flex-1 min-h-0 flex flex-col">
    <div class="flex-1 overflow-auto">منطقة قابلة للتمرير</div>
  </div>
</div>
```

### قيم دنيا متجاوبة

البادئة نقطة توقف ينطبق على الصنف من عرض هذا viewport إلى أعلى.

```html
<section class="md:min-h-screen">القسم التمهيدي</section>
```

## القيود

- لا يوجد لهذه العائلة أي خطوات على مقياس الحجم. استخدم [ارتفاع الطبقات](/ar/utilities/sizes/height/) لتعيين ارتفاع معين.
- `min-h-full` يتطلب أحد العنصر الأبين مع ارتفاع محدد.
- `min-h-screen` يساوي ارتفاع منفذ العرض (`100vh`). في متصفحات الجوال، يمكن أن يتجاوز هذا المنطقة المرئية أثناء عرض شريط العنوان.
- الحد الأدنى للارتفاع له الأسبقية على الارتفاع والحد الأقصى للارتفاع.
- هذه العائلة ليس لديها بادئات الدولة.

## انظر أيضًا

- [الارتفاع](/ar/utilities/sizes/height/)
- [الارتفاع الأقصى](/ar/utilities/sizes/max-height/)
- [العرض الأدنى](/ar/utilities/sizes/min-width/)
- [تجاوز المحتوى](/ar/utilities/layout/overflow/)
