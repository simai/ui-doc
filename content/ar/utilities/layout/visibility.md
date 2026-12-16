---
title: "رؤية العنصر"
description: "يخفي عنصرًا مع الحفاظ على مكانه في التخطيط، أو يجعله مرئيًا مرة أخرى."
---

# رؤية العنصر

تم تعيين فئات `visible` و `invisible` `visibility`. لا يتم طلاء عنصر غير مرئي ولا يمكن النقر عليه، ولكنه يشغل مساحة، لذلك يبقى جيرانه في مكانه. استخدم هذه الأصناف لتبديل الرؤية دون تغيير التخطيط.

## مثال

في كل مثال، تحتوي الكتلة الثانية على الصنف الموضحة في الملصق. للمقارنة، يستخدم المثال الثالث [`hidden`](/ar/utilities/layout/display/)، الذي يزيل العنصر ومساحة كل منهما.

:::example {id="utilities/layout/visibility" label="visible, invisible، وhidden"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `visible` | `visibility: visible` | — |
| `invisible` | `visibility: hidden` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:visible`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### إخفاء عنصر من دون إزاحة العناصر المجاورة

`invisible` يترك مساحة العنصر فارغة. استخدمه عندما يجب أن يظل التخطيط ثابتًا، مثل الزر الذي يظهر بعد قيام المستخدم بتحديد.

```html
<button type="button" class="invisible">حفظ</button>
```

### إظهار عنصر عند نقاط توقّف محدّدة

`visible` يتجاوز `invisible`. البادئة نقطة توقف تطبق الصنف من عرض منفذ العرض هذا لأعلى:

```html
<div class="invisible md:visible">يظهر ابتداءً من md</div>
```

### الاختيار بين invisible وhidden وsr-only

- `invisible` يخفي العنصر ويحافظ على مساحته.
- [`hidden`](/ar/utilities/layout/display/) يخفي العنصر ويزيل مساحته.
- يخفي [`sr-only`](/ar/utilities/interactivity/sr-only/) العنصر بصريًا مع إبقائه متاحًا لقارئات الشاشة.

## القيود

- يخفي `invisible` أيضًا العنصر من قارئات الشاشة ويمنع تركيز لوحة المفاتيح.
- يبقى سليل `visible` مرئيًا داخل أحد العنصر الأبين مع `invisible`.
- هذه العائلة ليس لديها تنويعات الحالة مثل `hover:visible`.

## انظر أيضًا

- [عرض العنصر](/ar/utilities/layout/display/)
- [إخفاء المحتوى بصريًا](/ar/utilities/interactivity/sr-only/)
- [العتامة](/ar/utilities/filters/opacity/)
