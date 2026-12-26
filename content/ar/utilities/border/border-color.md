---
title: "لون الحدود"
description: "تعيين لون الحدود عنصر مع دور السمة الذي يتكيف مع مواضيع الضوء والظلام."
---

# لون الحدود

تقوم فئات `border-{color}` بتعيين `border-color` باستخدام أدوار لون السمة. استخدم `border-outline-variant` للحدود الفاصلة الدقيقة، و `border-outline` لحدود الإدخال، وأدوار التمييز أو الحالة للاختيار والأخطاء والنجاح.

## مثال

### الأدوار

كل عينة تظهر دور لون الحدود، مع الطبقة تحتها. `border-4` يحدد العرض.

:::example {id="utilities/border/border-color" label="الأدوار اللونية للحدود"}
:::

### الألوان الهادئة وألوان الأسطح

`-container` و `-transparent-overlay` تنتج حدود شاحبة في ألوان الأدوار الخاصة بكل منها. ألوان السطح تطابق خلفية الصفحة وتبدو وكأنها قواطع مقابل منطقة مليئة.

:::example {id="utilities/border/border-color-soft" label="‎-container و-transparent-overlay وألوان الأسطح"}
:::

### الحالات

البادئة تنطبق اللون فقط في الحالة المقابلة. مرر فوق الإدخال، ثم انقر داخله. اضغط مع الاستمرار على الزر.

:::example {id="utilities/border/border-color-states" label="hover:, focus:، وactive:"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `border-{value}` | `border-color: var(--sf-{value})` | `transparent`, `current`, `outline` |
| `border-outline-variant` | `border-color: var(--sf-outline-variant)` | — |
| `border-surface-{value}` | `border-color: var(--sf-surface-{value})` | `page`, `area`, `veil`, `inverse` |
| `border-{value}-container` | `border-color: var(--sf-{value}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `border-{value}-container-strong` | `border-color: var(--sf-{value}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `border-on-surface` | `border-color: var(--sf-on-surface)` | — |
| `border-on-surface-variant` | `border-color: var(--sf-on-surface-variant)` | — |
| `border-{value}` | `border-color: var(--sf-{value}-outline)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |

للاطّلاع على الأسماء القديمة وبدائلها، انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة).

الأصناف الأخرى المدرجة في إدخال سجل التغيير `utility-c17-legacy-palette-classes` مهجورة وتعمل حتى 2027-01-01. بالنسبة للعلامات الجديدة، اختر الدور الأقرب في النغمة، مثل `border-on-surface` ([كيفية تحديث مشروع](/ar/guide/connection/updating/)).

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ بادئات الحالات: `active:`، `focus:`، `hover:`. مثال: `active:border-transparent`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-surface-area` | `light-dark(var(--sf-neutral-98), var(--sf-neutral-10))` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-surface-container` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |
| `--sf-surface-veil` | `light-dark(var(--sf-black--alfa-8), var(--sf-white--alfa-8))` |
| `--sf-surface-container-strong` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-surface-inverse` | `light-dark(var(--sf-neutral-20), var(--sf-neutral-90))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-primary-outline` | `light-dark(var(--sf-primary-50), var(--sf-primary-60))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-primary-container-strong` | `light-dark(var(--sf-primary-50--alfa-24), var(--sf-primary-90--alfa-24))` |
| `--sf-secondary-outline` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-60))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-secondary-container-strong` | `light-dark(var(--sf-secondary-50--alfa-24), var(--sf-secondary-90--alfa-24))` |
| `--sf-tertiary-outline` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-60))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |
| `--sf-tertiary-container-strong` | `light-dark(var(--sf-tertiary-50--alfa-24), var(--sf-tertiary-90--alfa-24))` |
| `--sf-error-outline` | `light-dark(var(--sf-error-50), var(--sf-error-60))` |
| `--sf-error-container` | `light-dark(var(--sf-error-50--alfa-12), var(--sf-error-50--alfa-24))` |
| `--sf-error-container-strong` | `light-dark(var(--sf-error-50--alfa-24), var(--sf-error-90--alfa-24))` |
| `--sf-warning-outline` | `light-dark(var(--sf-warning-50), var(--sf-warning-60))` |
| `--sf-warning-container` | `light-dark(var(--sf-warning-50--alfa-12), var(--sf-warning-50--alfa-24))` |
| `--sf-warning-container-strong` | `light-dark(var(--sf-warning-50--alfa-24), var(--sf-warning-90--alfa-24))` |
| `--sf-success-outline` | `light-dark(var(--sf-success-50), var(--sf-success-60))` |
| `--sf-success-container` | `light-dark(var(--sf-success-50--alfa-12), var(--sf-success-50--alfa-24))` |
| `--sf-success-container-strong` | `light-dark(var(--sf-success-50--alfa-24), var(--sf-success-90--alfa-24))` |
| `--sf-info-outline` | `light-dark(var(--sf-info-50), var(--sf-info-60))` |
| `--sf-info-container` | `light-dark(var(--sf-info-50--alfa-12), var(--sf-info-50--alfa-24))` |
| `--sf-info-container-strong` | `light-dark(var(--sf-info-50--alfa-24), var(--sf-info-90--alfa-24))` |
| `--sf-hue-outline` | تحدّدها السمة |

## الاستخدام

### اختيار الأداة المساعدة

| حالة الاستخدام | الصنف |
|:--- |:--- |
| الحدود بطاقة خفية أو فاصل | `border-outline-variant` |
| حدود الإدخال أو مخطط بارز | `border-outline` |
| عنصر أو تركيز محدد | `border-primary` |
| خطأ أو تحذير أو نجاح أو معلومات | `border-error`, `border-warning`, `border-success`, `border-info` |
| الحدود مطابقة النص | `border-current` |
| انقطاع حول الصورة الرمزية على خلفية مليئة | `border-surface-area`, `border-surface-page` |
| الحدود غير المرئية التي تحتفظ بمساحة | `border-transparent` |

تحتاج فئات الألوان إلى حدود بعرض. اضبطها بصنف [عرض الحدود](/ar/utilities/border/border-width/). تضيف صنف `border` الأساسية حدود 1px `outline-variant`. تتجاوز صنف الألوان لونها.

```html
<div class="border border-primary radius-surface p-3">الخطة المحدّدة</div>
<input class="border-1 border-outline hover:border-on-surface-variant focus:border-primary">
```

### حدود تحافظ على التخطيط

بالنسبة للحدود التي تظهر فقط في حالة معينة، امنح العنصر حدودًا شفافة أولاً للحفاظ على حجمه مستقرًا.

```html
<button class="border-2 border-transparent hover:border-primary">التخطيط</button>
```

## القيود

- تدعم هذه العائلة بادئات الحالة `hover:` و `focus:` و `active:`. لا يوجد لديه بادئات عرض منفذ العرض.
- لا يمكن للتكنولوجيا المساعدة استنتاج الحالة من لون حدي. اربط حقلًا غير صالح بنص رسالة الخطأ الخاصة به.

## انظر أيضًا

- [عرض الحدود](/ar/utilities/border/border-width/)
- [نمط الحدود](/ar/utilities/border/border-style/)
- [نصف قطر الزوايا](/ar/utilities/border/border-radius/)
- [الحدود](/ar/guide/size-and-type/borders-and-radii/#الحدود)
