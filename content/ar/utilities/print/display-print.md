---
title: "العرض عند الطباعة"
description: "أخفِ العنصر على الشاشة وأظهره في النسخة المطبوعة فقط."
---

# العرض عند الطباعة

تُخفي أصناف العرض من عائلة `print-{value}` العنصر على الشاشة باستخدام `display: none`، ثم تطبّق عليه قيمة `display` المختارة عند الطباعة. استخدمها لإضافة معلومات إلى النسخة المطبوعة فقط، مثل عنوان الصفحة أو بيانات المنشأة أو خانة التوقيع.

## مثال

### محتوى يظهر عند الطباعة فقط

يعرض كل إطار على الشاشة شرحًا، بينما يبقى محتوى الطباعة مخفيًا. افتح معاينة الطباعة باستخدام `Ctrl`+`P` أو `Cmd`+`P`. تختفي الشروح التي تحمل `print-hidden` وتظهر العناصر ذات الأصناف `print-block` و`print-inline` و`print-flex` و`print-table`.

:::example {id="utilities/print/display-print" label="print-block وprint-inline وprint-flex وprint-table"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `print-visible` | عند الطباعة: `visibility: visible` | — |
| `print-hidden` | عند الطباعة: `display: none` | — |
| `print-invisible` | عند الطباعة: `visibility: hidden` | — |
| `print-only` | على الشاشة: `display: none` | — |

للاطّلاع على الأسماء القديمة وبدائلها، انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة).

[الشروط](/ar/guide/utilities/conditions/): لا تُضاف بادئات لنقاط التوقّف أو للحالات.

مصدر هذه الأصناف والمتغيّرات هو ملف CSS الصادر مع الإطار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار قيمة العرض

تحدّد القيمة بعد `print-` نوع عرض العنصر في النسخة المطبوعة. استخدم `print-block` لكتلة، و`print-inline` أو `print-inline-block` لجزء من سطر، و`print-flex` أو `print-inline-flex` لصفّ من العناصر، و`print-table` لتخطيط جدولي.

```html
<footer class="print-block">طُبع المستند من example.com</footer>

<p>عنوان الصفحة<span class="print-inline">: https://example.com/order/42</span></p>
```

### إخفاء محتوى عند الطباعة

تضبط الأصناف `print-visible` و`print-invisible` و`print-visible-none` خاصية `visibility` في النسخة المطبوعة فقط. وتظلّ طريقة عرض العنصر على الشاشة على حالها. انظر [الرؤية عند الطباعة](/ar/utilities/print/display-visibility/).

```html
<nav class="print-hidden">قائمة الموقع</nav>
```

## القيود

- تُخفي أصناف العرض العنصر دائمًا على الشاشة. لا يمكن استخدامها لعرض العنصر نفسه على الشاشة والورق بقيمتين مختلفتين لخاصية `display`.
- استخدم `print-hidden` لحذف العنصر من التخطيط المطبوع. واستخدم `print-invisible` لإخفائه مع إبقاء مكانه فارغًا.
- لا تستطيع قارئات الشاشة الوصول إلى المحتوى المخفي باستخدام `display: none`.
- لا تدعم هذه العائلة بادئات نقاط التوقّف أو الحالات.

## انظر أيضًا

- [الرؤية عند الطباعة](/ar/utilities/print/display-visibility/)
- [عرض العنصر](/ar/utilities/layout/display/)
- [فاصل قبل العنصر](/ar/utilities/layout-break/break-before/)
