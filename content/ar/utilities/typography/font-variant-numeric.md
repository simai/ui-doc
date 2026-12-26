---
title: "أشكال الأرقام"
description: "تمكين ميزات الخط الرقمي مثل الأرقام المجحالة والكسور والأصفار المقطوعة."
---

# أشكال الأرقام

تمكن فئات `num-*` ميزات OpenType للأرقام. استخدم `num-tabular` في الجداول والعدادات لمحاذاة الأرقام حسب القيمة المكانية. المتغيرات الأخرى مفيدة للكسور والتراتبية والرمز.

## مثال

### الأشكال المتاحة

يظهر الملصق الموجود فوق كل مثال فئته. يتغير المثال فقط إذا كان الخط يدعم هذه الميزة.

:::example {id="utilities/typography/font-variant-numeric" label="أشكال الأرقام"}
:::

### الأرقام النسبية ومتساوية العرض

مع `num-tabular`، جميع الأرقام لها نفس العرض والخطوط في الأعمدة.

:::example {id="utilities/typography/font-variant-numeric-tabular" label="num-proportional وnum-tabular"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `num-ordinal` | `font-feature-settings: var(--sf-text-num-ordinal); font-variant-numeric: var(--sf-text-num-ordinal)` | — |
| `num-slashed-zero` | `font-feature-settings: var(--sf-text-num-slashed-zero); font-variant-numeric: var(--sf-text-num-slashed-zero)` | — |
| `num-lining` | `font-feature-settings: var(--sf-text-num-lining); font-variant-numeric: var(--sf-text-num-lining)` | — |
| `num-oldstyle` | `font-feature-settings: var(--sf-text-num-oldstyle); font-variant-numeric: var(--sf-text-num-oldstyle)` | — |
| `num-proportional` | `font-feature-settings: var(--sf-text-num-proportional); font-variant-numeric: var(--sf-text-num-proportional)` | — |
| `num-tabular` | `font-feature-settings: var(--sf-text-num-tabular); font-variant-numeric: var(--sf-text-num-tabular)` | — |
| `num-diagonal` | `font-feature-settings: var(--sf-text-num-diagonal); font-variant-numeric: var(--sf-text-num-diagonal)` | — |
| `num-stacked-fractions` | `font-feature-settings: var(--sf-text-num-stacked-fractions); font-variant-numeric: var(--sf-text-num-stacked-fractions)` | — |
| `num-normal` | `font-feature-settings: var(--sf-text-num-normal); font-variant-numeric: var(--sf-text-num-normal)` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

| الصنف | التأثير |
|:---|:---|
| `num-tabular` | أرقام متساوية العرض للجداول والأسعار وأجهزة ضبط الوقت |
| `num-proportional` | أرقام متغيرة العرض لنص الجسم |
| `num-lining` | أرقام طويلة مثل الحروف الكبيرة |
| `num-oldstyle` | أرقام الارتفاع الأصغر مع الصاعدين والنازلين |
| `num-slashed-zero` | (أ) صفر مقطّع، يختلف عن الحرف O |
| `num-ordinal` | اللواحق الترتيبية العليا (الأولى) |
| `num-diagonal` | كسور مع شريط قطري |
| `num-stacked-fractions` | كسور مع شريط أفقي |
| `num-normal` | تعطيل المتغيرات الرقمية |

```html
<td class="text-end num-tabular">1,204.50</td>
```

## القيود

- كل صنف تحدد خاصية `font-variant-numeric` بالكامل، وبالتالي فإن آخر واحدة في السلسلة التعاقبية تفوز. للجمع بين ميزات مثل الأرقام المجحالة والصفر المقطع، حدد صنف مخصصة:

  ```css
  .num-code {
    font-variant-numeric: tabular-nums slashed-zero;
  }
  ```

- يجب أن يدعم الخط الميزة. وإلا فإنه يعرض الأرقام العادية.
- هذه العائلة ليس لديها عرض شاشة أو بادئات الحالة.

## انظر أيضًا

- [عائلة الخطوط](/ar/utilities/typography/font-family/)
- [محاذاة النصّ](/ar/utilities/typography/text-align/)
