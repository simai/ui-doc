---
title: "العرض الأقصى للحاوية"
description: "تعيين حد عرض مخصص للحاويات المتداخلة على شاشات واسعة، وتجاوز حدود نقطة التوقف الخاصة بها."
---

# العرض الأقصى للحاوية

تطبيق `max-container-{1–8}` على سلف لتغيير حد العرض للعناصر المتداخلة [`container`](/ar/utilities/layout/container/). استخدمه عندما يجب أن تكون الصفحة أو القسم أضيق أو أوسع من الحاوية المعتادة على شاشات واسعة.

## مثال

يمثل المخطط المتقطع عنصر `max-container-*`. يمثل الملء `container m-inline-auto` المتداخلة. وسع نطاق العرض إلى `lg` أو أعلى لرؤية الحد الأقصى ساري المفعول. تحت `lg`، يكون للحاويات الثلاث نفس العرض.

:::example {id="utilities/layout/max-container" label="container داخل max-container-1 وmax-container-8"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `max-container-1` (`.max-container-1 .container`) | `width: 100%; from lg: max-width: var(--sf-container-1--size-max)` | — |
| `max-container-2` (`.max-container-2 .container`) | `width: 100%; from lg: max-width: var(--sf-container-2--size-max)` | — |
| `max-container-3` (`.max-container-3 .container`) | `width: 100%; from lg: max-width: var(--sf-container-3--size-max)` | — |
| `max-container-4` (`.max-container-4 .container`) | `width: 100%; from lg: max-width: var(--sf-container-4--size-max)` | — |
| `max-container-5` (`.max-container-5 .container`) | `width: 100%; from lg: max-width: var(--sf-container-5--size-max)` | — |
| `max-container-6` (`.max-container-6 .container`) | `width: 100%; from lg: max-width: var(--sf-container-6--size-max)` | — |
| `max-container-7` (`.max-container-7 .container`) | `width: 100%; from lg: max-width: var(--sf-container-7--size-max)` | — |
| `max-container-8` (`.max-container-8 .container`) | `width: 100%; from lg: max-width: var(--sf-container-8--size-max)` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-container-1--size-max` | `from lg: var(--sf-h5)` |
| `--sf-container-2--size-max` | `from lg: var(--sf-h6)` |
| `--sf-container-3--size-max` | `from lg: var(--sf-h8)` |
| `--sf-container-4--size-max` | `from lg: var(--sf-i0)` |
| `--sf-container-5--size-max` | `from lg: var(--sf-i1)` |
| `--sf-container-6--size-max` | `from lg: var(--sf-i2)` |
| `--sf-container-7--size-max` | `from lg: var(--sf-i3)` |
| `--sf-container-8--size-max` | `from lg: var(--sf-i4)` |

## الاستخدام

### كيف يعمل الصنف؟

يعمل `max-container-{N}` على كل عنصر متداخل مع صنف `container`. يترك العنصر الذي يحمل الصنف دون تغيير:

- عند كل عرض للمنفذ، فإنه يحدد `width: 100%`.
- من `lg` إلى الأعلى، فإنه يحدد `max-width: var(--sf-container-{N}--size-max)` بدلاً من حد نقطة التوقف للحاوية.

الحاوية تحافظ على الحشوة. تحت `lg`، فإنه يتبع حجم نقطة التوقف المعتادة.

```html
<body class="max-container-4">
  <header class="container m-inline-auto">…</header>
  <main class="container m-inline-auto">…</main>
</body>
```

### اختيار قيمة

تسمح الأرقام الأعلى بحاويات أوسع. الحد الأدنى لعرض نقطة التوقف للحاوية يضيقها. يسمح الحد الأعلى لها بالنمو إلى ما بعد هذا العرض. `max-container-1` مباريات ال `lg` الحد، `max-container-3` مباريات `xl`—  و `max-container-4` مباريات `xxl`. الحدود الافتراضية هي 60rem ل `1`، 64rem ل `2`72 ريم لـ `3`، 80rem ل `4`88 ريم لـ `5`96 ريم لـ `6`، 104rem ل `7`112rem لـ. `8`. لتغيير هذه الأحجام عبر المشروع، قم بتعيين `--sf-container-{N}--size-max` المتغيرات من الجدول أعلاه في موضوعك.

## القيود

- الصنف تستهدف العناصر مع صنف `container` عادي. ليس له أي تأثير على الحاويات السابقة نقطة التوقف مثل `md:container`.
- لا يوجد في هذه الصنف أي متغيرات لنقطة التوقف أو الحالة. على سبيل المثال، لا يوجد `md:max-container-4`.
- تشير نقطة التوقف `lg` إلى عرض منفذ العرض، بغض النظر عن عرض السلف.

## انظر أيضًا

- [الحاوية](/ar/utilities/layout/container/)
- [العرض الأقصى](/ar/utilities/sizes/max-width/)
