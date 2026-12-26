---
title: "موضع الكائن"
description: "يختار الجزء المرئي من صورة أو فيديو عندما تختلف أبعاده عن مربع العنصر."
---

# موضع الكائن

تحدد فئات `object-*` `object-position`، وهي النقطة التي تصطف فيها صورة أو فيديو داخل صندوقها. ادمجها مع `object-cover` أو `object-none` للحفاظ على الجزء المطلوب من الإطار مرئيًا عند الاقتصاص.

## مثال

### نقاط الارتكاز

تظهر الصورة نفسها بحجمها الأصلي (`object-none`) في مربعات متطابقة. تحدد صنف الموضع الجزء المرئي. تعرض العلامة الموجودة فوق كل مثال صنف الموضع.

:::example {id="utilities/objects/object-position" label="تسع نقاط ارتكاز"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `object-bottom` | `object-position: bottom` | — |
| `object-center` | `object-position: center` | — |
| `object-inline-start` | `object-position: left` | — |
| `object-inline-start-bottom` | `object-position: left bottom` | — |
| `object-inline-start-top` | `object-position: left top` | — |
| `object-inline-end` | `object-position: right` | — |
| `object-inline-end-bottom` | `object-position: right bottom` | — |
| `object-inline-end-top` | `object-position: right top` | — |
| `object-top` | `object-position: top` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:object-bottom`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

الموضع الافتراضي هو مركز الصندوق، أي ما يعادل `object-center`. يصبح الموضع واضحًا عندما تتجاوز الصورة المربع على طول محور واحد على الأقل. مع `object-cover`، فإنه يحدد الحافة التي سيتم اقتصاصها. مع `object-none`، فإنه يحدد الجزء المرئي.

```html
<img class="w-full h-e6 object-cover object-top" src="portrait.jpg" alt="صورة شخصية">
<img class="w-e6 h-e6 object-none object-inline-start-bottom" src="map.png" alt="خريطة">
```

تغير بادئة نقطة التوقف الموضع من هذا العرض لأعلى، كما هو الحال في `object-center md:object-top`.

## القيود

- `inline-start` و `inline-end` هي جوانب منطقية. وهي تتوافق مع الحواف اليسرى واليمنى في النص من اليسار إلى اليمين وتبديل الجانبين مع `dir="rtl"`. `object-inline-start` محاذاة الصورة إلى بداية السطر.
- تنطبق هذه الأصناف على عناصر مستبدلة مثل `<img>` و `<video>`. مع `object-fill`، لا يكون للموضع أي تأثير لأن الصورة تملأ المربع بأكمله.
- هذه العائلة ليس لديها بادئات الدولة.

## انظر أيضًا

- [ملاءمة الكائن](/ar/utilities/objects/object-fit/)
