---
title: "حجم الخطوط المتوازية"
description: "اضبط التباعد بين خطوط الخلفية من 2 إلى 5 بكسل."
---

# حجم الخطوط المتوازية

تحدد فئات `stripe-size-{n}` الفاصل الزمني المتكرر لـ [أنماط شريطية](/ar/utilities/stripes/stripes/)، الذي يتم قياسه من سطر إلى آخر. يبقى كل سطر 1px واسعة. استخدم تباعدًا أوسع لشبكة بارزة وتباعدًا أضيق لملمس كثيف.

## مثال

### المقياس

تسرد كل عينة صنف التباعد الخاصة بها أسفلها. تحدد فئات `stripe-1 stripe-primary` النمط واللون.

:::example {id="utilities/stripes/stripes-size" label="stripe-size-1 … stripe-size-4"}
:::

### عرض النافذة

بادئة منفذ العرض تطبق الصنف عند نقطة التوقف المحددة وما فوقها. أعد تحجيم المعاينة: يزيد تباعد الشبكة عند `md`.

:::example {id="utilities/stripes/stripes-size-responsive" label="تباعد متجاوب بين الخطوط"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `stripe-size-1` | `--sf-stripe--size: var(--sf-space-1/4)` | — |
| `stripe-size-2` | `--sf-stripe--size: var(--sf-space-1/3)` | — |
| `stripe-size-3` | `--sf-stripe--size: var(--sf-space-1/2)` | — |
| `stripe-size-4` | `--sf-stripe--size: var(--sf-space-1)` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:stripe-size-1`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-space-1/4` | `0.25rem; from breakpoint lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; from breakpoint lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; from breakpoint lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); from breakpoint lg: var(--sf-b6)` |

الهروب من المائل في اسم المتغير CSS: `var(--sf-space-1\/4)`.

## الاستخدام

| الصنف | التباعد في `1rem = 16px` |
|:--- |:--- |
| `stripe-size-1` | 2px و |
| `stripe-size-2` | 3px و |
| `stripe-size-3` | 4px و |
| `stripe-size-4` | 5px و |

يستخدم التباعد `rem` وينمو مع حجم خط الجذر. تحدد الصنف `--sf-stripe--size`.

```html
<div class="stripe-3 stripe-size-4 stripe-surface-container-strong h-f0"></div>
```

## القيود

- بدون صنف تباعد، تساوي الفاصل التكراري عرض خط 1px وتندمج الخطوط في تعبئة صلبة.
- هذه العائلة ليس لديها بادئات الدولة.

## انظر أيضًا

- [الخطوط المتوازية](/ar/utilities/stripes/stripes/)
- [لون الخطوط المتوازية](/ar/utilities/stripes/stripes-color/)
