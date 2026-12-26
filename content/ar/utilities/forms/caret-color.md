---
title: "لون مؤشّر إدراج النصّ"
description: "استخدم دورًا موضوعًا لتلوين النص الوامض في إدخالات ومناطق النص."
---

# لون مؤشّر إدراج النصّ

ضبط فئات `caret-*` على `caret-color`، لون مؤشر إدخال النص الوامض. استخدمها لمطابقة لهجة الحقل أو إبراز حقل به خطأ.

## مثال

انقر في حقل لرؤية وامض كيرت في لونه المعين. `caret-transparent` يخفيه.

:::example {id="utilities/forms/caret-color" label="لون مؤشّر إدراج النص"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `caret-transparent` | `caret-color: var(--sf-transparent)` | — |
| `caret-current` | `caret-color: var(--sf-current)` | — |
| `caret-on-surface` | `caret-color: var(--sf-on-surface)` | — |
| `caret-primary` | `caret-color: var(--sf-primary)` | — |
| `caret-secondary` | `caret-color: var(--sf-secondary)` | — |
| `caret-tertiary` | `caret-color: var(--sf-tertiary)` | — |
| `caret-error` | `caret-color: var(--sf-error)` | — |
| `caret-warning` | `caret-color: var(--sf-warning)` | — |
| `caret-success` | `caret-color: var(--sf-success)` | — |
| `caret-info` | `caret-color: var(--sf-info)` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## الاستخدام

يتطابق caret عادة مع لون التركيز أو لون الحالة في الحقل:

```html
<input class="border border-error caret-error" aria-invalid="true">
```

افتراضياً، يستخدم الـ caret لون نص الحقل. اضبط `caret-current` لطلب هذا اللون صراحة، على سبيل المثال داخل كتلة بلون مخصص.

## القيود

- هذه العائلة ليس لها نقطة توقف أو بادئات حالة. يظهر الـ caret فقط في الحقل المركز، لذا لا يحتاج إلى بادئة `focus:`.
- يخفي `caret-transparent` نقطة الإدراج. استخدمه فقط عندما يظهر مؤشر آخر الموضع، كما هو الحال في حقل به عناية مخصصة.

## انظر أيضًا

- [لون تمييز عناصر التحكّم](/ar/utilities/forms/accent-color/)
- [لون النصّ الإرشادي](/ar/utilities/forms/placeholder-color/)
- [حقول الإدخال](/ar/components/forms/inputs/)
