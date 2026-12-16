---
title: "الأحرف اللاتينية الكبيرة المصغّرة"
description: "يعرض الحروف الصغيرة كعواصم صغيرة."
---

# الأحرف اللاتينية الكبيرة المصغّرة

يعرض `small-caps` الحروف الصغيرة كعواصم حول ارتفاع حرف صغير. استخدمه للاختصارات في تشغيل النص أو التسميات التوضيحية أو العناوين في طباعة الكتب. يزيل `small-caps-none` القبعات الصغيرة.

## مثال

`small-caps-none` يستعيد الأحرف الصغيرة العادية داخل نص مجموعة في قبعات صغيرة.

:::example {id="utilities/typography/font-variant" label="small-caps وsmall-caps-none"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `small-caps` | `font-feature-settings: "smcp"; font-variant-caps: small-caps` | — |
| `small-caps-none` | `font-feature-settings: normal; font-variant-caps: normal` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

```html
<p>The document was approved by the <span class="small-caps">mvd</span> and the Ministry of Finance.</p>
```

إذا كان الخط يفتقر إلى أغطية صغيرة، يقوم المتصفح بتقطيع الحروف الكبيرة. هذه يمكن أن تبدو أرق من النص المحيط.

## القيود

- `small-caps-none` أيضا تعطيل كرنينغ (`font-feature-settings: "kern" off`). أزواج الرسائل تتلقى أي تعديلات التباعد.
- هذه العائلة ليس لديها عرض شاشة أو بادئات الحالة.

## انظر أيضًا

- [تنسيق النصّ](/ar/utilities/text-formatting/text-formatting-text/)
- [أشكال الأرقام](/ar/utilities/typography/font-variant-numeric/)
