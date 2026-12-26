---
title: "تجاوز النصّ"
description: "نص مقاطع لا يلائم سطرًا واحدًا عند حافة الكتلة أو يضيف illipsis."
---

# تجاوز النصّ

تتحكم هذه الأصناف في كيفية انتهاء السطر عندما يفيض نصه. استخدم `truncate` لإظهار ellipsis لأسماء الأسطر الفردية والعناوين وأسماء الملفات.

## مثال

`truncate` ينطبق على جميع الإعدادات الثلاثة في وقت واحد. `t-ellipsis` و `t-clip` تتطلب كل من `overflow-hidden` و `wrap-none` لمنع التفاف.

:::example {id="utilities/typography/text-overflow" label="truncate, t-ellipsis, t-clip"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `truncate` | `overflow: hidden; white-space: nowrap; text-overflow: ellipsis` | — |

للاطّلاع على الأسماء القديمة وبدائلها، انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة).

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

`truncate` يمنع التفاف، يخفي تجاوز، ويضيف الشص:

```html
<p class="truncate">اسم ملف التقرير الطويل جدًا.xlsx</p>
```

`t-ellipsis` و `t-clip` تعيين فقط `text-overflow`. استخدامها عندما فئات أخرى أو أنماط مكون السيطرة بالفعل تجاوز والتفاف.

عادة لا يمكن أن ينكمش العنصر المرن دون حجم المحتوى، مما يمنع الاقتطاع. اعطها `min-w-0`:

```html
<div class="flex gap-2">
  <span class="sf-icon" aria-hidden="true">description</span>
  <span class="truncate min-w-0">اسم ملف التقرير الطويل جدًا.xlsx</span>
</div>
```

## القيود

- تظهر الشصية فقط في نهاية سطر واحد. استخدم `line-clamp-*` لخطوط متعددة.
- يبقى النص المخفي في الترميز. إذا احتاج القراء إلى القيمة الكاملة، فأعرضها في تلميح أداة أو على صفحة منفصلة.
- هذه العائلة ليس لديها عرض شاشة أو بادئات الحالة.

## انظر أيضًا

- [تحديد عدد الأسطر](/ar/utilities/typography/line-clamp/)
- [المسافات البيضاء](/ar/utilities/typography/white-space/)
- [تجاوز المحتوى](/ar/utilities/layout/overflow/)
