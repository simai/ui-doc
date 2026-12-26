---
title: "تكرار الخلفية"
description: "اختر ما إذا كانت صورة الخلفية تتكرر أفقياً أو رأسياً في كلا الاتجاهين أم لا على الإطلاق."
---

# تكرار الخلفية

`bg-repeat*` يحدد `background-repeat`. استخدم هذه الأصناف لتكرار بلاطة أو عرض صورة واحدة دون تكرار.

## مثال

العينات تستخدم نفس البلاط. لا ينقسم عرضه بالتساوي إلى عرض العينة. `bg-repeat` مقاطع البلاط حافة، `bg-repeat-space` مسافات البلاط كله بعيدا، و `bg-repeat-round` قشور لهم.

:::example {id="utilities/background/background-repeat" label="أصناف تكرار الخلفية"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `bg-repeat` | `background-repeat: repeat` | — |
| `bg-repeat-none` | `background-repeat: no-repeat` | — |
| `bg-repeat-x` | `background-repeat: repeat-x` | — |
| `bg-repeat-y` | `background-repeat: repeat-y` | — |
| `bg-repeat-round` | `background-repeat: round` | — |
| `bg-repeat-space` | `background-repeat: space` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:bg-repeat`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار الأداة المساعدة

| الصنف | سلوك الإمالة |
|:--- |:--- |
| `bg-repeat` | كرر على كلا المحورين، قطع البلاط حافة (المتصفح الافتراضي) |
| `bg-repeat-x` | صف أفقي واحد |
| `bg-repeat-y` | عمود عمودي واحد |
| `bg-repeat-none` | صورة واحدة دون تكرار |
| `bg-repeat-space` | البلاط كله مع فجوات متساوية |
| `bg-repeat-round` | البلاط كله تحجيم لملء العنصر |

### صورة واحدة

للحصول على رسم توضيحي أو رمز، ادمج `bg-repeat-none` مع فئات الموضع والحجم:

```html
<div class="bg-repeat-none bg-center bg-contain h-f0"
     style="background-image: url(/images/empty-state.svg)"></div>
```

تنطبق بادئة نقطة التوقف من هذا العرض لأعلى، على سبيل المثال `md:bg-repeat-none`.

## القيود

- إذا كانت الصورة أكبر من العنصر، فإن `bg-repeat` و`bg-repeat-space` ينتجان بلاطة مقطعة واحدة.
- هذه العائلة ليس لديها بادئات الدولة.

## انظر أيضًا

- [حجم الخلفية](/ar/utilities/background/background-size/)
- [موضع الخلفية](/ar/utilities/background/background-position/)
- [نمط الخلفية](/ar/utilities/background/background-pattern/)
