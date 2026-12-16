---
title: "محاذاة نقاط التقاط التمرير"
description: "محاذاة عنصر التقط مع بداية أو مركز أو نهاية الحاوية عند توقف التمرير."
---

# محاذاة نقاط التقاط التمرير

`snap-start` و `snap-center` و `snap-end` و `snap-align-none` مجموعة `scroll-snap-align`، والتي تحدد أين محاذاة العنصر داخل الحاوية. تطبيقها على العناصر داخل حاوية مع [نوع التقاط التمرير](/ar/utilities/overscroll/scroll-snap-type/).

## مثال

قم بتمرير الشرائط جانبيًا وإطلاقها. تسمي التسميات التوضيحية الصنف على البطاقات. تتوقف كل بطاقة في بداية أو مركز أو نهاية الشريط.

:::example {id="utilities/overscroll/scroll-snap-align" label="البداية والوسط والنهاية"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `snap-start` | `scroll-snap-align: start` | — |
| `snap-end` | `scroll-snap-align: end` | — |
| `snap-center` | `scroll-snap-align: center` | — |
| `snap-align-none` | `scroll-snap-align: none` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار المحاذاة

| الصنف | حيث تتوقف البطاقة |
|:--- |:--- |
| `snap-start` | في بداية الحاوية، للشرائط تقرأ من اليسار إلى اليمين |
| `snap-center` | في المركز، للدوار التي تركز على بطاقة واحدة في وقت واحد |
| `snap-end` | في نهاية الحاوية. |
| `snap-align-none` | لا المفاجئة. استخدام للعناصر الفردية في قطاع. |

```html
<div class="flex gap-2 overflow-auto snap-x snap-mandatory">
  <figure class="snap-center shrink-none w-f6">…</figure>
  <figure class="snap-center shrink-none w-f6">…</figure>
</div>
```

استخدم [حشو التمرير](/ar/utilities/overscroll/scroll-padding/) و [هامش التمرير](/ar/utilities/overscroll/scroll-margin/) لتعيين الفجوة بين حافة الحاوية والبطاقة.

## القيود

- تتطلب هذه الأصناف نوعًا من التمرير على الحاوية.
- `start` و `end` هي حواف منطقية. يبدأ الشريط الأفقي على اليمين في الكتابة من اليمين إلى اليسار.
- هذه العائلة ليس لديها نقطة توقف أو بادئات الدولة.

## انظر أيضًا

- [نوع التقاط التمرير](/ar/utilities/overscroll/scroll-snap-type/)
- [التوقّف عند نقاط التقاط التمرير](/ar/utilities/overscroll/scroll-snap-stop/)
