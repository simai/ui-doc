---
title: "التفاف النصّ"
description: "ضوابط التفاف لعناوين متوازنة وفقرات قابلة للقراءة."
---

# التفاف النصّ

تتحكم هذه الأصناف في كيفية التفاف نص المتصفح. استخدم `text-balance` للعناوين ذات الأسطر ذات الطول المماثل، و `text-pretty` للفقرات لتجنب كلمة واحدة في السطر الأخير، و `text-nowrap` للحفاظ على النص على سطر واحد.

## مثال

يظهر الملصق الموجود فوق كل مثال فئته. تحافظ الأصناف على الترميز والنص المنسوخ دون إدراج أحرف كسر الأسطر.

:::example {id="utilities/typography/text-wrap" label="text-wrap, text-balance, text-pretty, text-nowrap"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `text-wrap` | `text-wrap: wrap` | — |
| `text-nowrap` | `text-wrap: nowrap` | — |
| `text-balance` | `text-wrap: balance` | — |
| `text-pretty` | `text-wrap: pretty` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

| الصنف | حالة الاستخدام |
|:---|:---|
| `text-wrap` | التفاف عادي على حافة الكتلة |
| `text-balance` | عناوين قصيرة ونص تمهيدي يمتد على بضعة أسطر |
| `text-pretty` | الفقرات |
| `text-nowrap` | أزرار، تسميات، أوامر، وخطوط التعليمات البرمجية |

```html
<h2 class="text-balance">عنوان طويل يمتدّ على عدة أسطر</h2>
<p class="text-pretty">فقرة يتوازن سطرها الأخير مع بقية الأسطر…</p>
<code class="text-nowrap overflow-auto">npm run build -- --configuration production</code>
```

تجاوز المقبض على الخطوط مع `text-nowrap` عن طريق إضافة التمرير مع `overflow-auto` أو الاقتطاع مع `truncate`.

## القيود

- المتصفحات تطبق `text-balance` فقط على الكتل التي تمتد على بضعة أسطر. أنها لا توازن الممرات الطويلة.
- المتصفحات التي تدعم `text-balance` و `text-pretty` تطبقها. المتصفحات الأخرى التفاف النص بشكل طبيعي.
- هذه العائلة ليس لديها عرض شاشة أو بادئات الحالة.

## انظر أيضًا

- [المسافات البيضاء](/ar/utilities/typography/white-space/)
- [تقسيم الكلمات](/ar/utilities/typography/word-break/)
- [تجاوز النصّ](/ar/utilities/typography/text-overflow/)
