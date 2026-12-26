---
title: "تدرّج الخلفية"
description: "تعيين ألوان التدرج وقف من الأدوار موضوع باستخدام gr1-، gr2-، وgr3- الأصناف."
---

# تدرّج الخلفية

`gr1-*` و `gr2-*` و `gr3-*` تعيين ألوان التدرج الخلفية الأولى والثانية والثالثة. صنف النوع ترسم التدرج: `gr-line-*` أو `gr-radial-*` أو `gr-conic-*` أو `bg-gradient-to-*`. استخدم هذه الأصناف لأخذ ألوان التوقف من أدوار السمات.

## مثال

### نقطتا توقّف

تظهر كل عينة تدرج خطي `gr-line-2` مع زوج ألوان مختلف. تظهر الأصناف أدناه.

:::example {id="utilities/background/background-gradient-background" label="gr1- وgr2- مع gr-line-2"}
:::

### ثلاث نقاط توقّف

نفس الألوان الثلاثة في التدرجات الخطية والشعاعية والمخروطية.

:::example {id="utilities/background/background-gradient-background-three" label="gr1- وgr2- وgr3- مع تدرّجات بثلاث نقاط توقّف"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|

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
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-surface-area` | `light-dark(var(--sf-neutral-98), var(--sf-neutral-10))` |
| `--sf-surface-2` | `light-dark(var(--sf-neutral-95), var(--sf-neutral-15))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## الاستخدام

### آلية العمل

تحدد صنف اللون متغيرًا يقرأه نوع التدرج:

| صنف اللون | المتغيّر | توقف |
|:--- |:--- |:--- |
| `gr1-*` | `--sf-gradient--color-1` | الأولى |
| `gr2-*` | `--sf-gradient--color-2` | الثانية |
| `gr3-*` | `--sf-gradient--color-3` | الثالثة |

`from-*` و `via-*` و `to-*` يكتبان لنفس المتغيرات. اختر تدوينًا واحدًا واستخدمه باستمرار على الصفحة.

```html
<div class="gr-line-2 gr1-primary gr2-tertiary h-e0"></div>
<div class="gr-radial-3 gr1-primary gr2-warning gr3-success h-e0"></div>
```

### الألوان المتاحة

وتشمل القيم المتاحة `transparent`، `current`، `inherit`، و`surface-0` من خلال `surface-2` الأسطح، `on-surface`، و`primary`، `secondary`، و`tertiary` لهجات وحاوياتها، و`success` و`warning` الحالات.

## القيود

- تتطلب صنف الألوان نوع تدرج لرسم تدرج.
- المتغيرات التدرجية ترث. عنصر متداخل مع نوع التدرج ولكن لا ألوان يستخدم ألوان الأصل.
- هذه العائلة ليس لديها نقطة توقف أو بادئات الدولة.

## انظر أيضًا

- [نوع التدرّج](/ar/utilities/background/background-gradient-type/)
- [نقاط توقّف التدرّج](/ar/utilities/background/background-gradient-stops/)
- [منطقة اقتصاص الخلفية](/ar/utilities/background/background-clip/)
