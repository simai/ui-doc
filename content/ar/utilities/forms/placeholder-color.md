---
title: "لون النصّ الإرشادي"
description: "استخدم دور سمة لتلوين نص العنصر النائب في حقل فارغ، بما في ذلك التمرير والتركيز."
---

# لون النصّ الإرشادي

`placeholder-*` classs set the color of the `::placeholder` text that appeared in a field. استخدمها لإبقاء العناصر النائبة مقروءة على خلفية مخصصة أو لتعكس حالة الحقل.

## مثال

### الأدوار اللونية

يظهر التعليق الموجود أسفل كل حقل صنف العنصر النائب. يستخدم الحقل مع `bg-primary` دور `placeholder-on-primary` المطابق.

:::example {id="utilities/forms/placeholder-color" label="ألوان النصّ الإرشادي بحسب الدور"}
:::

### التحويم والتركيز

بادئة الحالة تحد من اللون لتلك الحالة. مرر فوق الحقل الأول. انقر فوق الحقل الثاني لإخفاء العنصر النائب.

:::example {id="utilities/forms/placeholder-color-states" label="hover:placeholder-* وfocus:placeholder-*"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `placeholder-{value}` | `.placeholder-{value}::-webkit-input-placeholder { color: var(--sf-{value}) }; .placeholder-{value}::-moz-placeholder { color: var(--sf-{value}) }; .placeholder-{value}:-ms-input-placeholder { color: var(--sf-{value}) }; .placeholder-{value}::-ms-input-placeholder { color: var(--sf-{value}) }; .placeholder-{value}::placeholder { color: var(--sf-{value}) }` | `transparent`, `current`, `inherit`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `placeholder-on-{value}` | `.placeholder-on-{value}::-webkit-input-placeholder { color: var(--sf-on-{value}) }; .placeholder-on-{value}::-moz-placeholder { color: var(--sf-on-{value}) }; .placeholder-on-{value}:-ms-input-placeholder { color: var(--sf-on-{value}) }; .placeholder-on-{value}::-ms-input-placeholder { color: var(--sf-on-{value}) }; .placeholder-on-{value}::placeholder { color: var(--sf-on-{value}) }` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `placeholder-on-surface-{value}` | `.placeholder-on-surface-{value}::-webkit-input-placeholder { color: var(--sf-on-surface-{value}) }; .placeholder-on-surface-{value}::-moz-placeholder { color: var(--sf-on-surface-{value}) }; .placeholder-on-surface-{value}:-ms-input-placeholder { color: var(--sf-on-surface-{value}) }; .placeholder-on-surface-{value}::-ms-input-placeholder { color: var(--sf-on-surface-{value}) }; .placeholder-on-surface-{value}::placeholder { color: var(--sf-on-surface-{value}) }` | `fixed`, `variant`, `inverse`, `disabled` |
| `placeholder-on-surface-inverse-fixed` | `.placeholder-on-surface-inverse-fixed::-webkit-input-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed::-moz-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed:-ms-input-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed::-ms-input-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed::placeholder { color: var(--sf-on-surface-inverse-fixed) }` | — |
| `placeholder-on-{value}-container` | `.placeholder-on-{value}-container::-webkit-input-placeholder { color: var(--sf-on-{value}-container) }; .placeholder-on-{value}-container::-moz-placeholder { color: var(--sf-on-{value}-container) }; .placeholder-on-{value}-container:-ms-input-placeholder { color: var(--sf-on-{value}-container) }; .placeholder-on-{value}-container::-ms-input-placeholder { color: var(--sf-on-{value}-container) }; .placeholder-on-{value}-container::placeholder { color: var(--sf-on-{value}-container) }` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `placeholder-on-{value}-container-graphic` | `.placeholder-on-{value}-container-graphic::-webkit-input-placeholder { color: var(--sf-on-{value}-container-graphic) }; .placeholder-on-{value}-container-graphic::-moz-placeholder { color: var(--sf-on-{value}-container-graphic) }; .placeholder-on-{value}-container-graphic:-ms-input-placeholder { color: var(--sf-on-{value}-container-graphic) }; .placeholder-on-{value}-container-graphic::-ms-input-placeholder { color: var(--sf-on-{value}-container-graphic) }; .placeholder-on-{value}-container-graphic::placeholder { color: var(--sf-on-{value}-container-graphic) }` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |

للاطّلاع على الأسماء القديمة وبدائلها، انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة).

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ بادئات الحالات: `focus:`، `hover:`. مثال: `focus:placeholder-transparent`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-fixed` | `var(--sf-neutral-10)` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-on-surface-inverse` | `light-dark(var(--sf-neutral-90), var(--sf-neutral-10))` |
| `--sf-on-surface-inverse-fixed` | `var(--sf-neutral-90)` |
| `--sf-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-on-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-on-primary` | `light-dark(var(--sf-white), var(--sf-primary-20))` |
| `--sf-on-primary-container` | `light-dark(var(--sf-primary-10), var(--sf-primary-90))` |
| `--sf-on-primary-container-graphic` | `light-dark(var(--sf-primary-50), var(--sf-primary-70))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-on-secondary` | `light-dark(var(--sf-white), var(--sf-secondary-20))` |
| `--sf-on-secondary-container` | `light-dark(var(--sf-secondary-10), var(--sf-secondary-90))` |
| `--sf-on-secondary-container-graphic` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-70))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-on-tertiary` | `light-dark(var(--sf-white), var(--sf-tertiary-20))` |
| `--sf-on-tertiary-container` | `light-dark(var(--sf-tertiary-10), var(--sf-tertiary-90))` |
| `--sf-on-tertiary-container-graphic` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-70))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-on-error` | `light-dark(var(--sf-white), var(--sf-error-20))` |
| `--sf-on-error-container` | `light-dark(var(--sf-error-10), var(--sf-error-90))` |
| `--sf-on-error-container-graphic` | `light-dark(var(--sf-error-50), var(--sf-error-70))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-on-warning` | `light-dark(var(--sf-white), var(--sf-warning-20))` |
| `--sf-on-warning-container` | `light-dark(var(--sf-warning-10), var(--sf-warning-90))` |
| `--sf-on-warning-container-graphic` | `light-dark(var(--sf-warning-50), var(--sf-warning-70))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-on-success` | `light-dark(var(--sf-white), var(--sf-success-20))` |
| `--sf-on-success-container` | `light-dark(var(--sf-success-10), var(--sf-success-90))` |
| `--sf-on-success-container-graphic` | `light-dark(var(--sf-success-50), var(--sf-success-70))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |
| `--sf-on-info` | `light-dark(var(--sf-white), var(--sf-info-20))` |
| `--sf-on-info-container` | `light-dark(var(--sf-info-10), var(--sf-info-90))` |
| `--sf-on-info-container-graphic` | `light-dark(var(--sf-info-50), var(--sf-info-70))` |

## الاستخدام

نص عنصر التثبيت هو محتوى ثانوي. استخدم `placeholder-on-surface-variant` على سطح قياسي. اختر الدور المطابق `placeholder-on-*` لحقل أو حاوية مملوءة، مثل `placeholder-on-primary` في `bg-primary` أو `placeholder-on-error-container` في `bg-error-container`.

```html
<input class="bg-surface-area color-on-surface placeholder-on-surface-variant focus:placeholder-transparent"
       placeholder="الاسم الكامل">
```

يخفي `focus:placeholder-transparent` العنصر النائب عندما يتلقى الحقل التركيز. لتعيين التعتيم بشكل منفصل، راجع [عتامة النصّ الإرشادي](/ar/utilities/forms/placeholder-opacity/).

## القيود

- يختفي العنصر النائب مع أنواع المستخدمين، وقد تتخطى قارئات الشاشة ذلك. أعط الحقل تسمية مع `label` أو `aria-label`.
- يمكن أن ينخفض نص العنصر النائب الخفيف على حقل الضوء إلى أقل من نسبة تباين 4.5: 1. تحقق من كلا السمتين.
- هذه العائلة ليس لديها بادئات نقطة توقف

## انظر أيضًا

- [عتامة النصّ الإرشادي](/ar/utilities/forms/placeholder-opacity/)
- [لون النصّ](/ar/utilities/text-formatting/text-color/)
- [حقول الإدخال](/ar/components/forms/inputs/)
