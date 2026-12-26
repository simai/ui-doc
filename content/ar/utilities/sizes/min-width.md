---
title: "العرض الأدنى"
description: "احتفظ بعنصر على الأقل بنفس اتساع الأصل أو المحتوى، أو قم بإزالة الحد الأدنى التلقائي للعرض في تخطيط مرن."
---

# العرض الأدنى

تعيين فئات العرض الدنيا `min-width`. يمكن أن ينمو العنصر على نطاق أوسع من القيمة المحددة. الخيار الشائع هو `min-w-0`، والذي يتيح لأداة مرنة تقليص النص الطويل بحيث يمكن اقتطاع النص مع الإلصاق.

## أمثلة

### اقتطاع النصّ داخل صفّ Flexbox

افتراضيا، لن ينكمش العنصر المرن تحت عرض المحتوى. يبقى اسم الملف الطويل بطول كامل ويدفع التسمية إلى ما بعد الحافة. مع `min-w-0`، يتقلص العنصر ويقتطع النص بحذف.

:::example {id="utilities/sizes/min-width" label="min-w-0 داخل صفّ Flexbox"}
:::

### عرض المحتوى وعرض العنصر الأب

المخطط المتقطع يشير إلى العنصر الأب. جميع العينات تستخدم `w-0`، لذلك يحدد الحد الأدنى لعرضها. `min-w-min` يناسب أطول كلمة. `min-w-max` يناسب الخط بأكمله حتى لو كان يمتد إلى ما بعد العنصر الأب. `min-w-fit` يناسب الخط حتى عرض العنصر الأب. `min-w-full` يطابق عرض العنصر الأب.

:::example {id="utilities/sizes/min-width-content" label="min-w-min, min-w-max, min-w-fit وmin-w-full"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `min-w-min` | `min-width: -webkit-min-content; min-width: -moz-min-content; min-width: min-content` | — |
| `min-w-max` | `min-width: -webkit-max-content; min-width: -moz-max-content; min-width: max-content` | — |
| `min-w-fit` | `min-width: -webkit-fit-content; min-width: -moz-fit-content; min-width: fit-content` | — |
| `min-w-full` | `min-width: 100%` | — |
| `min-w-0` | `min-width: 0` | — |
| `min-w-measure-20` | `min-width: var(--sf-measure-20)` | — |
| `min-w-measure-28` | `min-width: var(--sf-measure-28)` | — |
| `min-w-measure-36` | `min-width: var(--sf-measure-36)` | — |
| `min-w-measure-44` | `min-width: var(--sf-measure-44)` | — |
| `min-w-measure-52` | `min-width: var(--sf-measure-52)` | — |
| `min-w-measure-64` | `min-width: var(--sf-measure-64)` | — |
| `min-w-measure-80` | `min-width: var(--sf-measure-80)` | — |
| `min-w-measure-96` | `min-width: var(--sf-measure-96)` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:min-w-min`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |

## الاستخدام

### اختيار قيمة

- استخدم `min-w-0` لعنصر مرن أو شبكي يحتوي على نص يجب لفه أو اقتطاعه.
- استخدم `min-w-max` للزر أو التسمية التي يجب أن يبقى نصها على سطر واحد.
- استخدم `min-w-full` لعنصر يجب أن يكون على الأقل عريضًا مثل الأصل، مثل جدول في غلاف التمرير.

```html
<div class="flex items-center gap-2">
  <img class="w-c0 h-c0" src="file.svg" alt="">
  <div class="flex-1 min-w-0">
    <p class="truncate">اسم ملف طويل جدًا.pdf</p>
  </div>
  <span>PDF</span>
</div>

<div class="overflow-x-auto">
  <table class="min-w-full">…</table>
</div>
```

### قيم دنيا متجاوبة

البادئة نقطة توقف ينطبق على الصنف من عرض هذا viewport إلى أعلى.

```html
<div class="min-w-0 md:min-w-max">…</div>
```

## القيود

- هذه العائلة ليس لديها خطوات على مقياس الحجم. استخدم [عرض الطبقات](/ar/utilities/sizes/width/) لتعيين عرض معين.
- الحد الأدنى للعرض له الأسبقية على العرض والعرض الأقصى.
- يمكن أن يجعل `min-w-max` و `min-w-full` عنصرًا أوسع من الأصل، مما يتسبب في التمرير الأفقي على الشاشات الضيقة.
- هذه العائلة ليس لديها بادئات الدولة.

## انظر أيضًا

- [العرض](/ar/utilities/sizes/width/)
- [العرض الأقصى](/ar/utilities/sizes/max-width/)
- [الارتفاع الأدنى](/ar/utilities/sizes/min-height/)
- [تجاوز النصّ](/ar/utilities/typography/text-overflow/)
- [المرونة](/ar/utilities/flex/flexibility/)
