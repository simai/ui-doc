---
title: "ارتفاع صفوف الشبكة الضمنية"
description: "اضبط ارتفاع الصفوف التي تنشئها الشبكة خارج القالب."
---

# ارتفاع صفوف الشبكة الضمنية

تحدد فئات `auto-rows-*` `grid-auto-rows`، ارتفاع الصفوف التي تنشئها الشبكة خارج القالب الخاص بها عند إضافة العناصر. استخدمها لإعطاء صفوف متساوية الارتفاعات أو منعها من التمدد لملء الحاوية.

## مثال

### ارتفاع الصفّ

هذه الشبكة ذات الأعمدة الثلاثة لها ارتفاع ثابت. يحتوي العنصر الثاني على سطرين من النص. يوضح الملصق الموجود فوق كل مثال صنف الحاوية.

:::example {id="utilities/grid/grid-auto-rows" label="auto-rows, auto-rows-min, auto-rows-max, auto-rows-fr"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:--- |:--- |:--- |
| `auto-rows` | `grid-auto-rows: auto` | — |
| `auto-rows-min` | `grid-auto-rows: -webkit-min-content; grid-auto-rows: min-content` | — |
| `auto-rows-max` | `grid-auto-rows: -webkit-max-content; grid-auto-rows: max-content` | — |
| `auto-rows-fr` | `grid-auto-rows: minmax(0, 1fr)` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:auto-rows`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار الصنف

- `auto-rows` أحجام الصفوف إلى محتواها ويوزع ارتفاع الحاوية الحرة فيما بينها. هذا هو الافتراضي.
- صفوف مقاس `auto-rows-min` و `auto-rows-max` إلى محتواها دون تمديدها. تبقى المساحة الحرة أدناه.
- `auto-rows-fr` يعطي جميع الصفوف ارتفاع أطول صف.

### بطاقات متساوية الارتفاع

```html
<div class="grid grid-col-1 md:grid-col-3 auto-rows-fr gap-2">
  <article>بطاقة قصيرة</article>
  <article>بطاقة بوصف طويل يمتدّ على عدة أسطر</article>
  <article>بطاقة</article>
</div>
```

## القيود

- تنطبق هذه الأصناف فقط على الصفوف خارج قالب [`grid-row-*`](/ar/utilities/grid/grid-template-rows/).

## انظر أيضًا

- [عرض أعمدة الشبكة الضمنية](/ar/utilities/grid/grid-auto-columns/)
- [قالب صفوف الشبكة](/ar/utilities/grid/grid-template-rows/)
- [التوزيع التلقائي في الشبكة](/ar/utilities/grid/grid-auto-flow/)
