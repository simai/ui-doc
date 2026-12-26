---
title: "لون ظلّ الصندوق"
description: "يتم سحب ظلال العناصر الملونة في 2027-01-01. تعلم كيفية استخدام الظلال المحايدة بدلاً من ذلك."
---

# لون ظلّ الصندوق

SIMAI Framework تقاعد `shadow-{color}` بعد **2027-01-01** دون استبدال. يستخدم نظام الظل ظلال محايدة. يشير التوهج الملون إلى التركيز أو الحالة، لذا استخدم [خاتم](/ar/utilities/outline/ring/) للتركيز ولون العنصر الخاص للحالة. حتى ذلك التاريخ، لا تزال الطبقة تلون طبقتي الظل المرسومتين بواسطة فئات [عنصر الظل](/ar/utilities/shadows/element-shadow/). تجنب هذه الأصناف الملونة في الترميز الجديد.

## مثال

### تلوين ظلّ السطح

كل عينة تسرد صنف اللون الخاصة بها تحتها. الطبقة `shadow-overlay` ترسم الظل.

:::example {id="utilities/shadows/element-color" label="ألوان الظلال"}
:::

### الحالات

البادئة تغير لون الظل فقط في الحالة المطابقة. مرر فوق الزر، ثم اضغط عليه واضغط عليه.

:::example {id="utilities/shadows/element-color-states" label="hover: وactive:"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `shadow-primary` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-primary) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-primary) var(--sf-shadow--alfa-shade))` | — |
| `shadow-secondary` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-secondary) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-secondary) var(--sf-shadow--alfa-shade))` | — |
| `shadow-tertiary` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-tertiary) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-tertiary) var(--sf-shadow--alfa-shade))` | — |
| `shadow-error` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-error) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-error) var(--sf-shadow--alfa-shade))` | — |
| `shadow-warning` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-warning) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-warning) var(--sf-shadow--alfa-shade))` | — |
| `shadow-success` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-success) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-success) var(--sf-shadow--alfa-shade))` | — |
| `shadow-info` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-info) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-info) var(--sf-shadow--alfa-shade))` | — |
| `shadow-on-surface` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-on-surface) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-on-surface) var(--sf-shadow--alfa-shade))` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ بادئات الحالات: `active:`، `hover:`. مثال: `active:shadow-primary`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-shadow--alfa-fill` | `24%` |
| `--sf-shadow--alfa-shade` | `8%` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |

## الاستخدام

اختر علاجًا للغرض الذي يخدمه الظل الملون:

| الغرض | العلاج |
|:--- |:--- |
| تسليط الضوء على بطاقة مختارة | `primary-container` ملء أو الحدود في لون دور |
| التركيز على الإشارة | [خاتم](/ar/utilities/outline/ring/) |
| الحالة (خطأ أو نجاح) | لون خلفية العنصر أو حدوده أو أيقونته |
| رفع زر لهجة | محايد `shadow-raised` الظل |

للحصول على جدول ترحيل صنف الظل، انظر [كيفية تحديث مشروع](/ar/guide/connection/updating/#أسماء-الظلال-الجديدة).

## القيود

- هذا الصنف يغير فقط `--sf-shadow-key-color` و `--sf-shadow-ambient-color` على العنصر. إقرانه مع صنف ظل لرسم الظل.
- هذا اللون لا يؤثر على [إسقاط الظلال](/ar/utilities/shadows/drop-shadow/). يتم سحب فئات الألوان المنفصلة في نفس التاريخ.

## انظر أيضًا

- [ظلّ الصندوق](/ar/utilities/shadows/element-shadow/)
- [الأسطح والظلال](/ar/guide/colour/elevation/)
