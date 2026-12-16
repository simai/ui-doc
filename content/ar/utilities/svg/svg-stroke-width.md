---
title: "عرض المسار"
description: "تعيين عرض السكتة الدماغية SVG على مقياس من 0 إلى 10px."
---

# عرض المسار

`stroke-0` من خلال `stroke-10` تعيين `stroke-width` على أشكال SVG. استخدمها لأيقونات الخطوط والرسوم البيانية والرسوم البيانية.

## مثال

### المقياس

يعطي كل رقم خطوة العرض بالبكسل عندما `1rem = 16px`. في المثال، بكسل رسم واحد يساوي بكسل شاشة واحدة.

:::example {id="utilities/svg/svg-stroke-width" label="مقياس عرض المسار"}
:::

### عرض النافذة

تنطبق بادئة منفذ العرض عند العرض المحدد وما فوق. تغيير حجم منفذ العرض: تزداد سمك السكتة الدماغية في `md` ومرة أخرى في `xl`.

:::example {id="utilities/svg/svg-stroke-width-responsive" label="عرض متجاوب للمسار"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `stroke-1` | `stroke-width: var(--sf-line--border)` | — |
| `stroke-2` | `stroke-width: var(--sf-line--indicator)` | — |
| `stroke-3` | `stroke-width: var(--sf-a3)` | — |
| `stroke-4` | `stroke-width: var(--sf-a4)` | — |
| `stroke-5` | `stroke-width: var(--sf-a5)` | — |
| `stroke-6` | `stroke-width: var(--sf-a6)` | — |
| `stroke-7` | `stroke-width: var(--sf-a7)` | — |
| `stroke-8` | `stroke-width: var(--sf-a8)` | — |
| `stroke-9` | `stroke-width: var(--sf-a9)` | — |
| `stroke-10` | `stroke-width: var(--sf-b0)` | — |
| `stroke-0` | `stroke-width: var(--sf-0)` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:stroke-1`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-0` | `0` |

## الاستخدام

### المقياس

| الصنف | رمز التصميم | العرض |
|:--- |:--- | ---: |
| `stroke-0` | `--sf-0` | 0 |
| `stroke-1` … `stroke-9` | `--sf-a1` … `--sf-a9` | 1px ... 9px |
| `stroke-10` | `--sf-b0` | 10px و |

### مقياس الرسم

يستخدم عرض السكتة الدماغية وحدات CSS ولكنه يتم في نظام الإحداثيات SVG. إذا كان `viewBox` نصف حجم العنصر المقدم، تظهر السكتة الدماغية ضعف سمكها. رمز 48px مع `viewBox="0 0 24 24"` و `stroke-2` يجعل خط 4px.

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

## القيود

- هذه العائلة ليس لديها بادئات الدولة.

## انظر أيضًا

- [لون المسار](/ar/utilities/svg/svg-stroke-color/)
- [شكل نهايتي المسار](/ar/utilities/svg/svg-stroke-line-cap/)
- [شكل وصلات المسار](/ar/utilities/svg/svg-stroke-line-join/)
