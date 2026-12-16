---
title: "نوع علامة القائمة"
description: "يعرض رصاصة أو رقم كعلامة قائمة، أو يزيلها."
---

# نوع علامة القائمة

استخدم `list-disc` للرصاص أو `list-decimal` للأرقام أو `list-none` لإخفاء العلامة. استخدم `list-none` للقوائم المصممة كقوائم أو علامات أو بطاقات.

## مثال

تغير الصنف العلامة بشكل مستقل عن العلامة. يوضح المثال `ol` مع الرصاص و `ul` مع الأرقام.

:::example {id="utilities/typography/list-style-type" label="list-disc, list-decimal, list-none"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `list-none` | `list-style-type: none` | — |
| `list-disc` | `list-style-type: disc` | — |
| `list-decimal` | `list-style-type: decimal` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

اختر العلامة لمعناها. استخدم `ol` عندما يكون الأمر مهمًا و `ul` خلاف ذلك. يغير الفصل مظهر العلامة فقط.

```html
<ul class="list-none p-0 flex gap-2">
  <li>الرئيسية</li>
  <li>الفهرس</li>
</ul>
```

يحتفظ `list-none` بالحشوة المخصصة للعلامة. إزالته مع `p-0`.

## القيود

- لا يعلن Safari باستخدام VoiceOver عن قائمة تحتوي على `list-style-type: none` كقائمة. أضف `role="list"` إلى `ul` أو `ol` إذا كان هذا الإعلان مهمًا.
- هذه العائلة ليس لديها عرض شاشة أو بادئات الحالة.

## انظر أيضًا

- [موضع علامة القائمة](/ar/utilities/typography/list-style-position/)
