---
title: "لون الخطوط المتوازية"
description: "تطبيق دور لون موضوع على خطوط خلفية مخططة."
---

# لون الخطوط المتوازية

تحدد فئات `stripe-{color}` لون الخطوط التي ترسمها فئات [نمط شريط](/ar/utilities/stripes/stripes/). استخدم ألوانًا دقيقة لخلفية عنصر نائب وألوان لهجة لمنطقة مميزة.

## مثال

تدرج كل عينة صنف اللون الخاصة بها أدناه. تحدد فئات `stripe-3 stripe-size-4` النمط والتباعد.

:::example {id="utilities/stripes/stripes-color" label="ألوان الخطوط المتوازية"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `stripe-transparent` | `--sf-stripe--color: var(--sf-transparent)` | — |
| `stripe-current` | `--sf-stripe--color: var(--sf-current)` | — |
| `stripe-inherit` | `--sf-stripe--color: var(--sf-inherit)` | — |

للاطّلاع على الأسماء القديمة وبدائلها، انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة).

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-surface-container-strong` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |

## الاستخدام

| مهمة | الأصناف |
|:--- |:--- |
| خطوط بارزة | `stripe-on-surface`, `stripe-primary`, `stripe-secondary`, `stripe-tertiary` |
| خطوط خفية | `stripe-surface-container-strong`, `stripe-primary-container`, `stripe-secondary-container`, `stripe-tertiary-container` |
| لون النصّ | `stripe-current` |
| إخفاء الخطوط مع الحفاظ على صنف النمط | `stripe-transparent` |

الصنف يحدد `--sf-stripe--color`. بدون صنف اللون، خطوط استخدام `surface-inverse`.

```html
<div class="stripe-4 stripe-size-4 stripe-primary-container h-e0"></div>
```

## القيود

- يأخذ `stripe-inherit` قيمة المتغير من الأصل، تمامًا كما يفعل عنصر بدون صنف ألوان.
- هذه العائلة ليس لديها نقطة توقف أو بادئات الدولة.

## انظر أيضًا

- [الخطوط المتوازية](/ar/utilities/stripes/stripes/)
- [حجم الخطوط المتوازية](/ar/utilities/stripes/stripes-size/)
