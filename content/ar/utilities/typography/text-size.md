---
title: "حجم النصّ"
description: "تعيين حجم الخط وارتفاع الخط معا باستخدام مقياس النص."
---

# حجم النصّ

تحدد فئات `text-*` حجم الخط وارتفاع الخط معًا على مقياس من `text-1/4` إلى `text-12`. `text-1` يطابق نص الجسم العادي.

## مثال

### مقياس النصّ

العلامة على اليسار تظهر الطبقة.

:::example {id="utilities/typography/text-size" label="text-1/4 … text-12"}
:::

### العنوان

زوج `heading` مع `text-1` من خلال `text-12` لاستخدام ارتفاع خط العنوان أكثر تشددا لتلك الخطوة.

:::example {id="utilities/typography/text-size-heading" label="text-6 والعنوان text-6 heading"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `text-1/4` | `font-size: var(--sf-text--size-1/4); line-height: var(--sf-text--height-1/4)` | — |
| `text-1/3` | `font-size: var(--sf-text--size-1/3); line-height: var(--sf-text--height-1/3)` | — |
| `text-1/2` | `font-size: var(--sf-text--size-1/2); line-height: var(--sf-text--height-1/2)` | — |
| `text-1` | `font-size: var(--sf-text--size-1); line-height: var(--sf-text--height-1); .text-1.heading { line-height: var(--sf-title--height-1) }` | — |
| `text-2` | `font-size: var(--sf-text--size-2); line-height: var(--sf-text--height-2); .text-2.heading { line-height: var(--sf-title--height-2) }` | — |
| `text-3` | `font-size: var(--sf-text--size-3); line-height: var(--sf-text--height-3); .text-3.heading { line-height: var(--sf-title--height-3) }` | — |
| `text-4` | `font-size: var(--sf-text--size-4); line-height: var(--sf-text--height-4); .text-4.heading { line-height: var(--sf-title--height-4) }` | — |
| `text-5` | `font-size: var(--sf-text--size-5); line-height: var(--sf-text--height-5); .text-5.heading { line-height: var(--sf-title--height-5) }` | — |
| `text-6` | `font-size: var(--sf-text--size-6); line-height: var(--sf-text--height-6); .text-6.heading { line-height: var(--sf-title--height-6) }` | — |
| `text-7` | `font-size: var(--sf-text--size-7); line-height: var(--sf-text--height-7); .text-7.heading { line-height: var(--sf-title--height-7) }` | — |
| `text-8` | `font-size: var(--sf-text--size-8); line-height: var(--sf-text--height-8); .text-8.heading { line-height: var(--sf-title--height-8) }` | — |
| `text-9` | `font-size: var(--sf-text--size-9); line-height: var(--sf-text--height-9); .text-9.heading { line-height: var(--sf-title--height-9) }` | — |
| `text-10` | `font-size: var(--sf-text--size-10); line-height: var(--sf-text--height-10); .text-10.heading { line-height: var(--sf-title--height-10) }` | — |
| `text-11` | `font-size: var(--sf-text--size-11); line-height: var(--sf-text--height-11); .text-11.heading { line-height: var(--sf-title--height-11) }` | — |
| `text-12` | `font-size: var(--sf-text--size-12); line-height: var(--sf-text--height-12); .text-12.heading { line-height: var(--sf-title--height-12) }` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-text--size-1/4` | `0.625rem` (من `lg`: `var(--sf-b0)`) |
| `--sf-text--height-1/4` | `0.75rem` (من `lg`: `var(--sf-b2)`) |
| `--sf-text--size-1/3` | `0.75rem` (من `lg`: `var(--sf-b2)`) |
| `--sf-text--height-1/3` | `1rem` (من `lg`: `var(--sf-b6)`) |
| `--sf-text--size-1/2` | `0.75rem` (من `lg`: `0.875rem`) |
| `--sf-text--height-1/2` | `1rem` (من `lg`: `1.25rem`) |
| `--sf-text--size-1` | `var(--sf-b4)` (من `lg`: `var(--sf-b6)`) |
| `--sf-text--height-1` | `var(--sf-c0)` (من `lg`: `var(--sf-c2)`) |
| `--sf-text--size-2` | `var(--sf-b6)` (من `lg`: `var(--sf-c0)`) |
| `--sf-text--height-2` | `var(--sf-c2)` (من `lg`: `var(--sf-c4)`) |
| `--sf-text--size-3` | `var(--sf-b8)` (من `lg`: `var(--sf-c2)`) |
| `--sf-text--height-3` | `var(--sf-c2)` (من `lg`: `var(--sf-c8)`) |
| `--sf-text--size-4` | `var(--sf-c0)` (من `lg`: `var(--sf-c4)`) |
| `--sf-text--height-4` | `var(--sf-c4)` (من `lg`: `var(--sf-d0)`) |
| `--sf-text--size-5` | `var(--sf-c1)` (من `lg`: `var(--sf-c6)`) |
| `--sf-text--height-5` | `var(--sf-c6)` (من `lg`: `var(--sf-d2)`) |
| `--sf-text--size-6` | `var(--sf-c2)` (من `lg`: `var(--sf-c8)`) |
| `--sf-text--height-6` | `var(--sf-c8)` (من `lg`: `var(--sf-d3)`) |
| `--sf-text--size-7` | `var(--sf-c4)` (من `lg`: `var(--sf-d0)`) |
| `--sf-text--height-7` | `var(--sf-d0)` (من `lg`: `var(--sf-d5)`) |
| `--sf-text--size-8` | `var(--sf-c6)` (من `lg`: `var(--sf-d2)`) |
| `--sf-text--height-8` | `var(--sf-d2)` (من `lg`: `var(--sf-d8)`) |
| `--sf-text--size-9` | `var(--sf-c8)` (من `lg`: `var(--sf-d4)`) |
| `--sf-text--height-9` | `var(--sf-d3)` (من `lg`: `var(--sf-e0)`) |
| `--sf-text--size-10` | `var(--sf-d0)` (من `lg`: `var(--sf-d6)`) |
| `--sf-text--height-10` | `var(--sf-d5)` (من `lg`: `var(--sf-e2)`) |
| `--sf-text--size-11` | `var(--sf-d1)` (من `lg`: `var(--sf-d8)`) |
| `--sf-text--height-11` | `var(--sf-d6)` (من `lg`: `var(--sf-e3)`) |
| `--sf-text--size-12` | `var(--sf-d2)` (من `lg`: `var(--sf-e0)`) |
| `--sf-text--height-12` | `var(--sf-d8)` (من `lg`: `var(--sf-e5)`) |
| `--sf-title--height-1` | `var(--sf-b6)` (من `lg`: `var(--sf-b8)`) |
| `--sf-title--height-2` | `var(--sf-b8)` (من `lg`: `var(--sf-c2)`) |
| `--sf-title--height-3` | `var(--sf-c0)` (من `lg`: `var(--sf-c4)`) |
| `--sf-title--height-4` | `var(--sf-c2)` (من `lg`: `var(--sf-c6)`) |
| `--sf-title--height-5` | `var(--sf-c3)` (من `lg`: `var(--sf-c8)`) |
| `--sf-title--height-6` | `var(--sf-c4)` (من `lg`: `var(--sf-d0)`) |
| `--sf-title--height-7` | `var(--sf-c6)` (من `lg`: `var(--sf-d2)`) |
| `--sf-title--height-8` | `var(--sf-c8)` (من `lg`: `var(--sf-d4)`) |
| `--sf-title--height-9` | `var(--sf-d0)` (من `lg`: `var(--sf-d6)`) |
| `--sf-title--height-10` | `var(--sf-d2)` (من `lg`: `var(--sf-d9)`) |
| `--sf-title--height-11` | `var(--sf-d3)` (من `lg`: `var(--sf-e0)`) |
| `--sf-title--height-12` | `var(--sf-d4)` (من `lg`: `var(--sf-e2)`) |

الهروب من المائل في CSS: `var(--sf-text--size-1\/4)`.

## الاستخدام

خطوات مقياس النص:

| الصنف | حالة الاستخدام |
|:---|:---|
| `text-1/4` … `text-1/2` | العلامات الصغيرة، عدادات، والحواشي |
| `text-1` | نص الجسم |
| `text-2` … `text-4` | نص كبير وعناوين فرعية |
| `text-5` … `text-8` | العناوين الرئيسية |
| `text-9` … `text-12` | عناوين وأرقام كبيرة على واجهات المتاجر |

اضبط حجم الخط وارتفاع الخط والوزن معًا للعناوين:

```html
<h2 class="text-6 heading weight-bold">عنوان القسم</h2>
<p class="text-1">نصّ عادي للفقرة.</p>
<span class="text-1/2 color-on-surface-variant">تعليق</span>
```

لتغيير المقياس عبر المشروع، قم بتجاوز `--sf-text--size-*` و`--sf-text--height-*` في السمة.

## القيود

- `text-*` لا يوجد لديه بادئات عرض الشاشة. لا يوجد صنف `md:text-6`.
- `text-1/3` و `text-1/2` لهما أحجام خطوط متطابقة وارتفاعات خط.
- `text-*` و `line-*` تعيين `line-height` في نفس طبقة التعاقب. عند الجمع، تفوز القاعدة اللاحقة.

## انظر أيضًا

- [حجم العنوان](/ar/utilities/typography/title-size/)
- [ارتفاع السطر](/ar/utilities/typography/line-height/)
- [الخطوط والطباعة](/ar/guide/size-and-type/typography/)
- [مقياس الحجم](/ar/guide/size-and-type/scales/#الوحدة-الأساسية-والسلّم-الأساسي)
