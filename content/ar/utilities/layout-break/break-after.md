---
title: "فاصل بعد العنصر"
description: "يتحكم فيما إذا كان عمود جديد أو صفحة جديدة تبدأ بعد عنصر."
---

# فاصل بعد العنصر

تعيين فئات `break-after-*` `break-after` للسماح بعمود أو فاصل صفحة أو تجنبه أو فرضه مباشرة بعد عنصر ما. استخدمها في كتلة متعددة الأعمدة ([`layout-col-*`](/ar/utilities/layout-break/column/)) أو في الطباعة عندما يجب أن ينهي القسم عمودًا أو صفحة.

## مثال

### فاصل الأعمدة

على اليسار، تملأ الأعمدة تلقائيا. على اليمين، يحتوي العنصر 2 على `break-after-column`، لذلك يبدأ العنصر 3 العمود الثاني.

:::example {id="utilities/layout-break/break-after" label="break-after-column"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `break-after-auto` | `-webkit-column-break-after: auto; -moz-column-break-after: auto; break-after: auto` | — |
| `break-after-avoid` | `-webkit-column-break-after: avoid; -moz-column-break-after: avoid; break-after: avoid` | — |
| `break-after-all` | `-webkit-column-break-after: all; -moz-column-break-after: all; break-after: all` | — |
| `break-after-avoid-page` | `-webkit-column-break-after: avoid; -moz-column-break-after: avoid; break-after: avoid-page` | — |
| `break-after-page` | `-webkit-column-break-after: page; -moz-column-break-after: page; break-after: page` | — |
| `break-after-left` | `-webkit-column-break-after: left; -moz-column-break-after: left; break-after: left` | — |
| `break-after-right` | `-webkit-column-break-after: right; -moz-column-break-after: right; break-after: right` | — |
| `break-after-column` | `-webkit-column-break-after: column; -moz-column-break-after: column; break-after: column` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:break-after-auto`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### الأعمدة

`break-after-column` ينهي العمود بعد العنصر. العنصر التالي يبدأ عمود جديد حتى لو كان لا يزال يحتوي على واحد الحالي.

```html
<div class="layout-col-2">
  <section class="break-after-column">الجزء الأول</section>
  <section>يبدأ الجزء الثاني في عمود جديد</section>
</div>
```

### الطباعة

يبدأ `break-after-page` صفحة جديدة بعد العنصر. للطباعة على الوجهين، تقدم `break-after-left` و `break-after-right` صفحة أو صفحتين بحيث تكون الصفحة التالية صفحة يسارية أو يمينية. يكسر `break-after-all` جميع السياقات المتداخلة في وقت واحد، بما في ذلك العمود والصفحة. عرض النتيجة في معاينة الطباعة.

```html
<section class="break-after-page">الفصل الأول</section>
<section>يبدأ الفصل الثاني في صفحة جديدة</section>
```

### تجنّب الفاصل

يطلب `break-after-avoid` من المتصفح تجنب فواصل الأعمدة والصفحات بعد العنصر. استخدمه بعد العنوان للحفاظ على العنوان مع نصه. يتجنب `break-after-avoid-page` فواصل الصفحات فقط. يتيح `break-after-auto` للمتصفح أن يقرر.

```html
<h2 class="break-after-avoid">عنوان القسم</h2>
<p>أول فقرة في القسم</p>
```

## القيود

- تنطبق هذه الأصناف فقط داخل كتلة متعددة الأعمدة أو في الطباعة. أنها لا تخلق فواصل في حاويات فليكس أو الشبكة.
- قد يظل المتصفح يدرج فاصلًا إذا كان العنصر غير مناسب. دعم المتصفح لـ `avoid` في الأعمدة غير مكتمل.
- هذه العائلة ليس لديها بادئات الدولة.

## انظر أيضًا

- [فاصل قبل العنصر](/ar/utilities/layout-break/break-before/)
- [الفواصل داخل العنصر](/ar/utilities/layout-break/break-inside/)
- [الأعمدة](/ar/utilities/layout-break/column/)
- [عرض في الطباعة](/ar/utilities/print/display-print/)
