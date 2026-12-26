---
title: "الرؤية عند الطباعة"
description: "اضبط رؤية العنصر في النسخة المطبوعة مع الحفاظ على ظهوره المعتاد على الشاشة."
---

# الرؤية عند الطباعة

يضبط الصنفان `print-invisible` و`print-visible` الخاصية `visibility` عند الطباعة فقط. يمكنك استخدامهما لإخفاء القوائم والأزرار والشروح على الورق، مع احتفاظ العناصر بمساحتها في التخطيط.

## مثال

### إخفاء عنصر مع حجز مساحته

تظهر جميع العناصر على الشاشة. افتح معاينة الطباعة باستخدام `Ctrl`+`P` أو `Cmd`+`P`. يختفي العنصر الثاني الذي يحمل `print-invisible` ويظلّ مكانه فارغًا. وفي المثال الثاني يُخفى الإطار الذي يحمل `print-invisible`، ويظلّ العنصر المتداخل الذي يحمل `print-visible` ظاهرًا.

:::example {id="utilities/print/display-visibility" label="print-invisible وprint-visible"}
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

### إخفاء عنصر في النسخة المطبوعة

يُخفي `print-hidden` العنصر وكل ما بداخله عند الطباعة. والصنف `print-visible-none` اسم بديل لـ `print-invisible`.

```html
<header>
  <nav class="print-hidden">قائمة الموقع</nav>
</header>
```

### إظهار عنصر متداخل داخل كتلة مخفيّة

يعيد `print-visible` إظهار عنصر متداخل داخل كتلة تحمل `print-invisible`. وعند الطباعة يظهر هذا العنصر وحده من الكتلة.

```html
<aside class="print-invisible">
  <p>ملاحظة تظهر على الشاشة</p>
  <p class="print-visible">تفاصيل للنسخة المطبوعة</p>
</aside>
```

## القيود

- يحتفظ العنصر المخفي باستخدام `visibility` بمكانه في الصفحة. أمّا الأصناف التي تغيّر `display` مثل `print-block` فتُخفي العنصر على الشاشة. انظر [العرض عند الطباعة](/ar/utilities/print/display-print/).
- لا تدعم هذه العائلة بادئات نقاط التوقّف أو الحالات.

## انظر أيضًا

- [العرض عند الطباعة](/ar/utilities/print/display-print/)
- [رؤية العنصر](/ar/utilities/layout/visibility/)
