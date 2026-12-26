---
title: "مدة الحركة"
description: "استخدم رموز توقيت السمة لتعيين رسوم متحركة سريعة أو طبيعية أو بطيئة للمدخل."
---

# مدة الحركة

تحدد فئات `animation-duration-*` مدة الرسوم المتحركة CSS باستخدام واحدة من ثلاث رموز توقيت. ادمجها مع [`animation`](/ar/utilities/animation/animation-type/) لمدخل أسرع أو أبطأ.

## مثال

نفس المدخل الأيسر يتكرر بثلاث سرعات. كل عينة تحمل علامة صنف مدتها وتستخدم أيضًا `animation` و `animation-from-left` و `infinite`.

:::example {id="utilities/animation/animation-duration" label="ثلاث مدد للحركة"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `animation-duration-fast` | `animation-duration: var(--sf-duration-fast); (prefers-reduced-motion: reduce): animation-duration: 0.01ms` | — |
| `animation-duration-normal` | `animation-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): animation-duration: 0.01ms` | — |
| `animation-duration-slow` | `animation-duration: var(--sf-duration-slow); (prefers-reduced-motion: reduce): animation-duration: 0.01ms` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-duration-fast` | `0.1S` |
| `--sf-duration-normal` | `0.3S` |
| `--sf-duration-slow` | `0.5S` |

## الاستخدام

### اختيار المدّة

| الصنف | رمز التصميم | القيمة |
|:--- |:--- |:--- |
| `animation-duration-fast` | `--sf-duration-fast` | 0.1 ثانية |
| `animation-duration-normal` | `--sf-duration-normal` | 0.3 ثانية |
| `animation-duration-slow` | `--sf-duration-slow` | 0.5 ثانية |

يستخدم `animation` بالفعل `--sf-duration-normal`. استخدم `animation-duration-normal` فقط لاستعادة المدة العادية بعد التجاوز. تناسب الفترات القصيرة عناصر صغيرة مثل تلميحات الأدوات والرموز. فترات أطول تناسب كتل أكبر تسافر أبعد.

```html
<div class="animation animation-from-bottom animation-duration-slow">
  كتلة كبيرة
</div>
```

### مدّة موحّدة للمشروع

تقرأ الفصول رموز التوقيت. لتسريع أو إبطاء جميع الرسوم المتحركة والانتقالات للمشروع معًا، قم بتغيير الرموز في السمة.

## القيود

- تؤثر هذه الأصناف على الرسوم المتحركة CSS (`animation-duration`). بالنسبة للانتقالات الحوامة والتركيز، استخدم فئات [مدة الانتقال](/ar/utilities/animation/animation-transition-duration/).
- هذه العائلة ليس لديها منظر أو بادئات الدولة.

## انظر أيضًا

- [نوع الحركة](/ar/utilities/animation/animation-type/)
- [مدة الانتقال](/ar/utilities/animation/animation-transition-duration/)
