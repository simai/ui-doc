---
title: "فاصل قبل العنصر"
description: "يتحكم فيما إذا كان عنصر ما يبدأ عمودًا أو صفحة جديدة."
---

# فاصل قبل العنصر

تعيين فئات `break-before-*` `break-before` للسماح بعمود أو فاصل صفحة قبل عنصر أو تجنبه أو فرضه. استخدمها في كتلة متعددة الأعمدة ([`layout-col-*`](/ar/utilities/layout-break/column/)) أو في الطباعة عندما يجب أن يبدأ قسم عمودًا أو صفحة جديدة.

## مثال

### فاصل الأعمدة

على اليسار، تملأ الأعمدة تلقائيا. على اليمين، يحتوي العنصر 2 على `break-before-column`، وبالتالي يبدأ العمود الثاني بالعنصر 2 وتتدفق العناصر التالية بعده.

:::example {id="utilities/layout-break/break-before" label="break-before-column"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `break-before-auto` | `-webkit-column-break-before: auto; -moz-column-break-before: auto; break-before: auto` | — |
| `break-before-avoid` | `-webkit-column-break-before: avoid; -moz-column-break-before: avoid; break-before: avoid` | — |
| `break-before-all` | `-webkit-column-break-before: all; -moz-column-break-before: all; break-before: all` | — |
| `break-before-avoid-page` | `-webkit-column-break-before: avoid; -moz-column-break-before: avoid; break-before: avoid-page` | — |
| `break-before-page` | `-webkit-column-break-before: page; -moz-column-break-before: page; break-before: page` | — |
| `break-before-left` | `-webkit-column-break-before: left; -moz-column-break-before: left; break-before: left` | — |
| `break-before-right` | `-webkit-column-break-before: right; -moz-column-break-before: right; break-before: right` | — |
| `break-before-column` | `-webkit-column-break-before: column; -moz-column-break-before: column; break-before: column` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:break-before-auto`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### الأعمدة

يبدأ `break-before-column` عمودًا جديدًا في العنصر حتى إذا كان العمود السابق لا يزال به مساحة.

```html
<div class="layout-col-2">
  <section>الجزء الأول</section>
  <section class="break-before-column">يبدأ الجزء الثاني في عمود جديد</section>
</div>
```

### الطباعة

يبدأ `break-before-page` العنصر في صفحة جديدة. للطباعة على الوجهين، تقدم `break-before-left` و`break-before-right` صفحة أو صفحتين بحيث يبدأ العنصر على الصفحة اليسرى أو اليمنى. يكسر `break-before-all` جميع السياقات المتداخلة في وقت واحد، بما في ذلك العمود والصفحة. عرض النتيجة في معاينة الطباعة.

```html
<section>الفصل الأول</section>
<section class="break-before-page">يبدأ الفصل الثاني في صفحة جديدة</section>
```

### تجنّب الفاصل

يطلب `break-before-avoid` من المتصفح تجنب فواصل الأعمدة والصفحات قبل العنصر، على سبيل المثال قبل التسمية التوضيحية للرقم. يتجنب `break-before-avoid-page` فواصل الصفحات فقط. يتيح `break-before-auto` للمتصفح أن يقرر.

```html
<figure>
  <img src="chart.png" alt="رسم بياني">
  <figcaption class="break-before-avoid">تعليق الرسم البياني</figcaption>
</figure>
```

## القيود

- تنطبق هذه الأصناف فقط داخل كتلة متعددة الأعمدة أو في الطباعة. أنها لا تخلق فواصل في حاويات فليكس أو الشبكة.
- قد يظل المتصفح يدرج فاصلًا إذا كان العنصر غير مناسب. دعم المتصفح لـ `avoid` في الأعمدة غير مكتمل.
- هذه العائلة ليس لديها بادئات الدولة.

## انظر أيضًا

- [فاصل بعد العنصر](/ar/utilities/layout-break/break-after/)
- [الفواصل داخل العنصر](/ar/utilities/layout-break/break-inside/)
- [الأعمدة](/ar/utilities/layout-break/column/)
- [عرض في الطباعة](/ar/utilities/print/display-print/)
