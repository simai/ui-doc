---
title: "الفواصل داخل العنصر"
description: "يسمح أو يمنع عنصر من تقسيم عبر الأعمدة أو الصفحات."
---

# الفواصل داخل العنصر

تحدد فئات `break-inside-*` `break-inside` للسماح بتقسيم عنصر عبر الأعمدة أو الصفحات أو تجنب تقسيمه. استخدمها للحفاظ على البطاقات والجداول والأرقام معًا في كتلة متعددة الأعمدة ([`layout-col-*`](/ar/utilities/layout-break/column/)) أو في الطباعة.

## مثال

### إبقاء أجزاء البطاقة معًا

بدون صنف، تنقسم البطاقة الطويلة 2 عبر الأعمدة. مع `break-inside-avoid` أو `break-inside-avoid-column`، ينتقل إلى العمود التالي في قطعة واحدة.

:::example {id="utilities/layout-break/break-inside" label="break-inside-avoid وbreak-inside-avoid-column"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `break-inside-auto` | `-webkit-column-break-inside: auto; -moz-column-break-inside: auto; break-inside: auto` | — |
| `break-inside-avoid` | `-webkit-column-break-inside: avoid; -moz-column-break-inside: avoid; break-inside: avoid` | — |
| `break-inside-avoid-page` | `break-inside: avoid-page` | — |
| `break-inside-avoid-column` | `-webkit-column-break-inside: avoid; -moz-column-break-inside: avoid; break-inside: avoid-column` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:break-inside-auto`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار قيمة

- `break-inside-avoid` يحافظ على العنصر معا عبر كل من الأعمدة والصفحات.
- يتجنب `break-inside-avoid-column` فواصل الأعمدة داخل العنصر. لا يزال بإمكان فاصل الصفحات المطبوع تقسيمه.
- يتجنب `break-inside-avoid-page` فواصل الصفحات داخل العنصر عند الطباعة. لا يزال بإمكان كسر العمود تقسيمه.
- `break-inside-auto` يتيح للمتصفح أن يقرر، تمامًا كما يفعل بدون فصل دراسي.

### بطاقات في أعمدة

```html
<div class="layout-col-3">
  <article class="break-inside-avoid">Card 1</article>
  <article class="break-inside-avoid">Card 2</article>
  <article class="break-inside-avoid">Card 3</article>
</div>
```

### طباعة جدول

```html
<table class="break-inside-avoid-page">
  <!-- صفوف الجدول -->
</table>
```

## القيود

- تنطبق هذه الأصناف فقط داخل كتلة متعددة الأعمدة أو في الطباعة.
- قد لا يزال المتصفح يقسم عنصرًا أطول من العمود أو الصفحة.
- هذه العائلة ليس لديها بادئات الدولة.

## انظر أيضًا

- [فاصل قبل العنصر](/ar/utilities/layout-break/break-before/)
- [فاصل بعد العنصر](/ar/utilities/layout-break/break-after/)
- [الأعمدة](/ar/utilities/layout-break/column/)
