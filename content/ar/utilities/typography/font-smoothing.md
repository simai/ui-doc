---
title: "تنعيم الخطّ"
description: "يختار الخط الرمادي أو الافتراضي للنظام على macOS."
---

# تنعيم الخطّ

تتحكم هذه الأصناف في تجانس الخط في متصفحات macOS. استخدم `antialiased` للنص الخفيف على خلفية داكنة. يجعل التنعيم الرمادي الشكل يبدو أرق وأكثر وضوحًا.

## مثال

يظهر نفس النص الخفيف على خلفية داكنة في كلا المثالين. الفرق مرئي في متصفحات macOS. على الأنظمة الأخرى تبدو الأمثلة متطابقة.

:::example {id="utilities/typography/font-smoothing" label="antialiased وsmoothing"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `antialiased` | `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale` | — |
| `smoothing` | `-webkit-font-smoothing: auto; -moz-osx-font-smoothing: auto` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

`antialiased` تمكن من تمهيد تدرج الرمادي. `smoothing` يستعيد الافتراضي للمتصفح. العناصر الأبناء يرثون الإعداد، حتى تتمكن من تطبيقه على حاوية مثل لوحة مظلمة:

```html
<aside class="bg-surface-inverse color-on-surface-inverse antialiased">…</aside>
```

## القيود

- يعمل `-webkit-font-smoothing` و `-moz-osx-font-smoothing` فقط على macOS. لا تؤثر الأصناف على Windows أو Linux أو iOS أو Android.
- هذه العائلة ليس لديها عرض شاشة أو بادئات الحالة.

## انظر أيضًا

- [وزن الخطّ](/ar/utilities/typography/font-weight/)
