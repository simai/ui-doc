---
title: "لون الفاصل"
description: "استخدم دور لون السمة للخطوط بين العناصر الأبناء المجاورين في الحاوية."
---

# لون الفاصل

تطبيق `divider-{color}` على حاوية لتلوين الخطوط التي رسمها فئات [عرض المقسم](/ar/utilities/divider/divider-width/). استخدم `divider-outline-variant` للفواصل القائمة الخفية، و `divider-outline` للخطوط الأكثر بروزًا، وأدوار اللهجة أو الحالة عندما ينقل الخط المعنى.

## مثال

### الأدوار

تستخدم كل قائمة `divider-y-2` وتظهر صنف الألوان أدناه.

:::example {id="utilities/divider/divider-color" label="الأدوار اللونية للفواصل"}
:::

### التحويم

مع البادئة `hover:`، يتغير اللون عندما يحوم المؤشر فوق الحاوية. مرر الماوس فوق القائمة لتجربته.

:::example {id="utilities/divider/divider-color-hover" label="hover:divider-primary"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `divide-transparent` (`.divide-transparent > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-transparent) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-current` (`.divide-current > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-current) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-outline` (`.divide-outline > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-outline-variant` (`.divide-outline-variant > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-outline-variant) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-primary` (`.divide-primary > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-primary-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-secondary` (`.divide-secondary > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-secondary-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-tertiary` (`.divide-tertiary > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-tertiary-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-error` (`.divide-error > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-error-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-warning` (`.divide-warning > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-warning-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-success` (`.divide-success > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-success-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-info` (`.divide-info > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-info-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |

للاطّلاع على الأسماء القديمة وبدائلها، انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة).

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ بادئات الحالات: `hover:`. مثال: `hover:divider-transparent`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-divider--alfa` | `1` |
| `--sf-current` | `currentColor` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-primary-outline` | `light-dark(var(--sf-primary-50), var(--sf-primary-60))` |
| `--sf-secondary-outline` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-60))` |
| `--sf-tertiary-outline` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-60))` |
| `--sf-error-outline` | `light-dark(var(--sf-error-50), var(--sf-error-60))` |
| `--sf-warning-outline` | `light-dark(var(--sf-warning-50), var(--sf-warning-60))` |
| `--sf-success-outline` | `light-dark(var(--sf-success-50), var(--sf-success-60))` |
| `--sf-info-outline` | `light-dark(var(--sf-info-50), var(--sf-info-60))` |

## الاستخدام

| حالة الاستخدام | الصنف |
|:--- |:--- |
| قائمة خفية أو فواصل القائمة | `divider-outline-variant` |
| خطوط بارزة | `divider-outline` |
| التمييز | `divider-primary`, `divider-secondary`, `divider-tertiary` |
| الحالة | `divider-error`, `divider-warning`, `divider-success` |
| لون نص الحاوية | `divider-current` |
| خط غير مرئي | `divider-transparent` |

زوج صنف اللون مع صنف العرض لرسم الخط.

```html
<ul class="flex flex-col divider-y-1 divider-outline-variant">
  <li class="p-y-2">الوارد</li>
  <li class="p-y-2">المُرسل</li>
</ul>
```

كل صنف لها اسم مستعار `divide-`. على سبيل المثال، `divide-primary` يعادل `divider-primary`. استخدم `divider-` في الترميز.

## القيود

- يستجيب `hover:` للمرّر المؤشّر فوق الحاوية ككل.
- هذه العائلة ليس لديها بادئات عرض عرض.

## انظر أيضًا

- [عرض الفاصل](/ar/utilities/divider/divider-width/)
- [عتامة الفاصل](/ar/utilities/divider/divider-opacity/)
- [لون الحدود](/ar/utilities/border/border-color/)
