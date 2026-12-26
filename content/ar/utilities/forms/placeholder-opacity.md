---
title: "عتامة النصّ الإرشادي"
description: "اضبط عتامة العنصر النائب للحقل الفارغ دون تغيير لونه."
---

# عتامة النصّ الإرشادي

تحدد فئات `placeholder-opacity-*` عتامة نص `::placeholder` على مقياس من `0` إلى `full`. استخدمها لكتم عنصر نائب أو إخفائه في حالة معينة مع الحفاظ على لون دوره.

## مثال

### المقياس

يستخدم كل حقل `placeholder-primary` في عتامة مختلفة. يظهر التعليق صنف التعتيم.

:::example {id="utilities/forms/placeholder-opacity" label="مقياس عتامة النصّ الإرشادي"}
:::

### التحويم والتركيز

مرر المفتاح فوق الحقل الأول لجعل العنصر النائب معتمًا. انقر فوق الحقل الثاني لتتلاشى العنصر النائب.

:::example {id="utilities/forms/placeholder-opacity-states" label="hover:placeholder-opacity-* وfocus:placeholder-opacity-*"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `placeholder-opacity-1` | `.placeholder-opacity-1::-webkit-input-placeholder { opacity: var(--sf-opacity-10, 0.1) }; .placeholder-opacity-1::-moz-placeholder { opacity: var(--sf-opacity-10, 0.1) }; .placeholder-opacity-1:-ms-input-placeholder { opacity: var(--sf-opacity-10, 0.1) }; .placeholder-opacity-1::-ms-input-placeholder { opacity: var(--sf-opacity-10, 0.1) }; .placeholder-opacity-1::placeholder { opacity: var(--sf-opacity-10, 0.1) }` | — |
| `placeholder-opacity-2` | `.placeholder-opacity-2::-webkit-input-placeholder { opacity: var(--sf-opacity-20, 0.2) }; .placeholder-opacity-2::-moz-placeholder { opacity: var(--sf-opacity-20, 0.2) }; .placeholder-opacity-2:-ms-input-placeholder { opacity: var(--sf-opacity-20, 0.2) }; .placeholder-opacity-2::-ms-input-placeholder { opacity: var(--sf-opacity-20, 0.2) }; .placeholder-opacity-2::placeholder { opacity: var(--sf-opacity-20, 0.2) }` | — |
| `placeholder-opacity-3` | `.placeholder-opacity-3::-webkit-input-placeholder { opacity: var(--sf-opacity-30, 0.3) }; .placeholder-opacity-3::-moz-placeholder { opacity: var(--sf-opacity-30, 0.3) }; .placeholder-opacity-3:-ms-input-placeholder { opacity: var(--sf-opacity-30, 0.3) }; .placeholder-opacity-3::-ms-input-placeholder { opacity: var(--sf-opacity-30, 0.3) }; .placeholder-opacity-3::placeholder { opacity: var(--sf-opacity-30, 0.3) }` | — |
| `placeholder-opacity-4` | `.placeholder-opacity-4::-webkit-input-placeholder { opacity: var(--sf-opacity-40, 0.4) }; .placeholder-opacity-4::-moz-placeholder { opacity: var(--sf-opacity-40, 0.4) }; .placeholder-opacity-4:-ms-input-placeholder { opacity: var(--sf-opacity-40, 0.4) }; .placeholder-opacity-4::-ms-input-placeholder { opacity: var(--sf-opacity-40, 0.4) }; .placeholder-opacity-4::placeholder { opacity: var(--sf-opacity-40, 0.4) }` | — |
| `placeholder-opacity-5` | `.placeholder-opacity-5::-webkit-input-placeholder { opacity: var(--sf-opacity-50, 0.5) }; .placeholder-opacity-5::-moz-placeholder { opacity: var(--sf-opacity-50, 0.5) }; .placeholder-opacity-5:-ms-input-placeholder { opacity: var(--sf-opacity-50, 0.5) }; .placeholder-opacity-5::-ms-input-placeholder { opacity: var(--sf-opacity-50, 0.5) }; .placeholder-opacity-5::placeholder { opacity: var(--sf-opacity-50, 0.5) }` | — |
| `placeholder-opacity-6` | `.placeholder-opacity-6::-webkit-input-placeholder { opacity: var(--sf-opacity-60, 0.6) }; .placeholder-opacity-6::-moz-placeholder { opacity: var(--sf-opacity-60, 0.6) }; .placeholder-opacity-6:-ms-input-placeholder { opacity: var(--sf-opacity-60, 0.6) }; .placeholder-opacity-6::-ms-input-placeholder { opacity: var(--sf-opacity-60, 0.6) }; .placeholder-opacity-6::placeholder { opacity: var(--sf-opacity-60, 0.6) }` | — |
| `placeholder-opacity-7` | `.placeholder-opacity-7::-webkit-input-placeholder { opacity: var(--sf-opacity-70, 0.7) }; .placeholder-opacity-7::-moz-placeholder { opacity: var(--sf-opacity-70, 0.7) }; .placeholder-opacity-7:-ms-input-placeholder { opacity: var(--sf-opacity-70, 0.7) }; .placeholder-opacity-7::-ms-input-placeholder { opacity: var(--sf-opacity-70, 0.7) }; .placeholder-opacity-7::placeholder { opacity: var(--sf-opacity-70, 0.7) }` | — |
| `placeholder-opacity-8` | `.placeholder-opacity-8::-webkit-input-placeholder { opacity: var(--sf-opacity-80, 0.8) }; .placeholder-opacity-8::-moz-placeholder { opacity: var(--sf-opacity-80, 0.8) }; .placeholder-opacity-8:-ms-input-placeholder { opacity: var(--sf-opacity-80, 0.8) }; .placeholder-opacity-8::-ms-input-placeholder { opacity: var(--sf-opacity-80, 0.8) }; .placeholder-opacity-8::placeholder { opacity: var(--sf-opacity-80, 0.8) }` | — |
| `placeholder-opacity-9` | `.placeholder-opacity-9::-webkit-input-placeholder { opacity: var(--sf-opacity-90, 0.9) }; .placeholder-opacity-9::-moz-placeholder { opacity: var(--sf-opacity-90, 0.9) }; .placeholder-opacity-9:-ms-input-placeholder { opacity: var(--sf-opacity-90, 0.9) }; .placeholder-opacity-9::-ms-input-placeholder { opacity: var(--sf-opacity-90, 0.9) }; .placeholder-opacity-9::placeholder { opacity: var(--sf-opacity-90, 0.9) }` | — |
| `placeholder-opacity-full` | `.placeholder-opacity-full::-webkit-input-placeholder { opacity: 1 }; .placeholder-opacity-full::-moz-placeholder { opacity: 1 }; .placeholder-opacity-full:-ms-input-placeholder { opacity: 1 }; .placeholder-opacity-full::-ms-input-placeholder { opacity: 1 }; .placeholder-opacity-full::placeholder { opacity: 1 }` | — |
| `placeholder-opacity-0` | `.placeholder-opacity-0::-webkit-input-placeholder { opacity: 0 }; .placeholder-opacity-0::-moz-placeholder { opacity: 0 }; .placeholder-opacity-0:-ms-input-placeholder { opacity: 0 }; .placeholder-opacity-0::-ms-input-placeholder { opacity: 0 }; .placeholder-opacity-0::placeholder { opacity: 0 }` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ بادئات الحالات: `focus:`، `hover:`. مثال: `focus:placeholder-opacity-1`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-opacity-10` | `10%` |
| `--sf-opacity-20` | `20%` |
| `--sf-opacity-30` | `30%` |
| `--sf-opacity-40` | `40%` |
| `--sf-opacity-50` | `50%` |
| `--sf-opacity-60` | `60%` |
| `--sf-opacity-70` | `70%` |
| `--sf-opacity-80` | `80%` |
| `--sf-opacity-90` | `90%` |

## الاستخدام

`placeholder-opacity-{n}` يحدد العتامة إلى `n × 10%`. على سبيل المثال، يعطي `3` 30٪ و `6` 60٪. `placeholder-opacity-full` يعطي 100٪، و `placeholder-opacity-0` يخفي العنصر النائب.

```html
<input class="placeholder-primary placeholder-opacity-6 focus:placeholder-opacity-3"
       placeholder="البحث في الفهرس">
```

[لون النصّ الإرشادي](/ar/utilities/forms/placeholder-color/) يحدد اللون الأساسي. التعتيم ينطبق على هذا اللون.

## القيود

- توفر المتصفحات عتامة العنصر النائب الافتراضية الخاصة بها. تتجاوز هذه الأصناف ذلك، لذلك يمكن أن تجعل `placeholder-opacity-full` العنصر النائب أكثر غموضًا من الافتراضي.
- التعتيم السفلي يقلل التباين. أسفل الخطوة `6`، يمكن أن يكون من الصعب تمييز نص العنصر النائب عن الخلفية.
- هذه العائلة ليس لديها بادئات نقطة توقف

## انظر أيضًا

- [لون النصّ الإرشادي](/ar/utilities/forms/placeholder-color/)
- [العتامة](/ar/utilities/filters/opacity/)
