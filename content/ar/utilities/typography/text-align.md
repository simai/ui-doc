---
title: "محاذاة النصّ"
description: "محاذاة النص إلى بداية سطر أو مركزه أو نهايته، أو تبريره."
---

# محاذاة النصّ

هذه الأصناف محاذاة أسطر من نص داخل a كتلة `text-start` و `text-end` إتّبع كتابة اتجاه بوصة a يمين إلى يسار مستند سطر يبدأ في يمين استخدام هذه الأصناف لـ اتجاه إدراك محاذاة.

## مثال

### القيم

تبيّن التسمية فوق كل مثال اسم الصنف المستخدم فيه.

:::example {id="utilities/typography/text-align" label="text-start, text-center, text-end, text-justify"}
:::

### اتّجاه الكتابة

قارن نفس الصنف في كتل من اليسار إلى اليمين ومن اليمين إلى اليسار.

:::example {id="utilities/typography/text-align-direction" label="text-start وtext-end مع dir=ltr وdir=rtl"}
:::

### عرض الشاشة

تغيير حجم منفذ العرض. في `md` وأوسع النص محاذاة إلى بداية السطر.

:::example {id="utilities/typography/text-align-responsive" label="text-center md:text-start"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `text-start` | `text-align: start` | — |
| `text-center` | `text-align: center` | — |
| `text-end` | `text-align: end` | — |
| `text-justify` | `text-align: justify` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:text-start`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

تؤثر المحاذاة على المحتوى المضمن داخل الكتلة، بما في ذلك النص والروابط والرموز والكتل المضمنة. لوضع الكتلة نفسها، استخدم التخطيط المرن أو الهوامش.

```html
<td class="text-end num-tabular">1,204.50</td>
<p class="text-center md:text-start">تعليق أسفل البطاقة</p>
```

أرقام محاذاة النهاية في الجداول واستخدام `num-tabular` بحيث خط الأرقام تصل حسب القيمة المكانية.

## القيود

- `text-justify` يمدد المسافات بين الكلمات. هذا يمكن أن يترك فجوات واضحة في الأعمدة الضيقة وعندما لا يمكن كسر الكلمات (`hyphens`).
- من الصعب قراءة مقاطع طويلة من النص المتمركز. احجز `text-center` للعناوين والملصقات القصيرة.

## انظر أيضًا

- [اتجاه الكتابة](/ar/guide/size-and-type/directions/)
- [أشكال الأرقام](/ar/utilities/typography/font-variant-numeric/)
