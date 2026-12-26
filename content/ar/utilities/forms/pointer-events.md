---
title: "أحداث المؤشّر"
description: "دع أحداث الماوس واللمس تمر عبر عنصر أو استعادة استجابتها للمؤشر."
---

# أحداث المؤشّر

`pointer-events-none` و `pointer-events-auto` تعيين `pointer-events`. العنصر إما يمر النقرات، تحوم، ولمس من خلال إلى العنصر أدناه أو يتلقى تلك الأحداث نفسها. استخدام هذه الأصناف للطبقات الزخرفية على الأزرار والروابط.

## مثال

كل زر لديه تراكب شفاف. مرر فوقه. الطبقة مع `pointer-events-none` تسمح للمؤشر بالوصول إلى الزر. واحد مع `pointer-events-auto` يعترض ذلك.

:::example {id="utilities/forms/pointer-events" label="طبقة متراكبة فوق زرّ"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `pointer-events-none` | `pointer-events: none` | — |
| `pointer-events-auto` | `pointer-events: auto` | — |

للاطّلاع على الأسماء القديمة وبدائلها، انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة).

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

دع أحداث المؤشر تمر عبر طبقات زخرفية مثل التدرجات والنقاط البارزة والحدود بحيث لا تزال الروابط والأزرار أدناه تعمل:

```html
<div class="relative">
  <a href="/catalog/">الفهرس</a>
  <div class="absolute inset-0 pointer-events-none bg-primary-container-strong"></div>
</div>
```

`pointer-events-none` موروث. ضع `pointer-events-auto` على سليل للسماح لهذا العنصر بتلقي أحداث المؤشر مرة أخرى.

اسم الصنف يطابق الخاصية CSS: `pointer-events-*`. الأسماء القديمة `pointer-event-none` و `pointer-event-auto` العمل حتى 2027-01-01.

## القيود

- يبقى العنصر لوحة المفاتيح يمكن الوصول إليها مع علامة التبويب وأدخل. استخدم `disabled` لزر معطل أو `inert` للكتلة.
- كما يفقد العنصر الذي يحتوي على `pointer-events-none` أنماط `hover:` ومؤشر `cursor-*`.
- هذه العائلة ليس لديها نقطة توقف أو بادئات الدولة.

## انظر أيضًا

- [مؤشّر الفأرة](/ar/utilities/interactivity/cursor/)
- [إيماءات اللمس](/ar/utilities/interactivity/touch-action/)
- [العتامة](/ar/utilities/filters/opacity/)
