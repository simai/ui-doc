---
title: "الدوران"
description: "تدوير عنصر بمقدار 1 إلى 180 درجة للتسميات الزاوية والأسهم والرموز."
---

# الدوران

تقوم فئات `rotate-*` بتدوير عنصر في اتجاه عقارب الساعة بعدد الدرجات المحدد. استخدمها لتغيير اتجاه الأسهم والشيفرونات أو تسميات الميل أو إعطاء البطاقات إمالة غير رسمية طفيفة.

## مثال

### المقياس

المخطط المتقطع يمثل الموضع الأصلي. كل عينة تدور حول مركزها ويتم تصنيفها مع فئتها.

:::example {id="utilities/transform/transform-rotate" label="زوايا الدوران"}
:::

### عند التحويم

البادئة `hover:` تدور العنصر بينما المؤشر هو أكثر من ذلك. تحوم على العينات. `transition-transform` ينعم الحركة.

:::example {id="utilities/transform/transform-rotate-hover" label="دوران عند التحويم"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `rotate-0` | `transform: rotate(0deg)` | — |
| `rotate-1` | `transform: rotate(1deg)` | — |
| `-rotate-1` | `transform: rotate(-1deg)` | — |
| `rotate-2` | `transform: rotate(2deg)` | — |
| `-rotate-2` | `transform: rotate(-2deg)` | — |
| `rotate-3` | `transform: rotate(3deg)` | — |
| `-rotate-3` | `transform: rotate(-3deg)` | — |
| `rotate-5` | `transform: rotate(5deg)` | — |
| `-rotate-5` | `transform: rotate(-5deg)` | — |
| `rotate-15` | `transform: rotate(15deg)` | — |
| `-rotate-15` | `transform: rotate(-15deg)` | — |
| `rotate-45` | `transform: rotate(45deg)` | — |
| `-rotate-45` | `transform: rotate(-45deg)` | — |
| `rotate-90` | `transform: rotate(90deg)` | — |
| `-rotate-90` | `transform: rotate(-90deg)` | — |
| `rotate-180` | `transform: rotate(180deg)` | — |
| `-rotate-180` | `transform: rotate(-180deg)` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ بادئات الحالات: `hover:`. مثال: `hover:rotate-0`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار الزاوية

`rotate-1` من خلال `rotate-5` تعطي إمالة طفيفة. `rotate-15` و `rotate-45` تعطي إمالة أكثر وضوحا. `rotate-90` و `rotate-180` إعادة توجيه رمز. الرقم في اسم الصنف هو الزاوية بالدرجات.

### تدوير سهم التوسيع

تدوير شيفرون الكشف عند التحويم أو مع صنف تطبيقها من قبل البرنامج النصي:

```html
<span class="sf-icon transition-transform hover:rotate-180" aria-hidden="true">expand_more</span>
```

استخدم فئات [تحويل الأصل](/ar/utilities/transform/transform-origin/) لتعيين نقطة الدوران.

## القيود

- كل صنف من فئات الدوران والقياس والانحراف والترجمة تحدد الخاصية `transform` بأكملها. واحد فقط يسري على عنصر ما، لذلك لا يمكن تطبيق `rotate-45 scale-2` على كل من الدوران والتحجيم. فقط ترجمات `x` و`y` تجمع بين.
- يحول الحفاظ على مواقع التخطيط الأصلي. يمكن لعنصر موسع أو مستدير أن يتداخل مع جيرانه.
- زوايا الدوران السالبة غير متوفرة. حدد الدوران عكس عقارب الساعة في أنماط المشروع.
- البادئة `hover:` فقط متوفرة. لا توجد بادئات في viewport.

## انظر أيضًا

- [منشأ التحويل](/ar/utilities/transform/transform-origin/)
- [التحجيم](/ar/utilities/transform/transform-scale/)
- [الخاصية التي يسري عليها الانتقال](/ar/utilities/animation/animation-transition-property/)
