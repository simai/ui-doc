---
title: "حجم العنوان"
description: "يطبق حجم العنوان مع تباعد خط ضيق على أي عنصر."
---

# حجم العنوان

تستخدم `title-1` إلى `title-12` نفس أحجام الخطوط مثل خطوات `text-*` المقابلة، مع ارتفاعات خط أكثر إحكاما للنص متعدد الخطوط الكبير. `title-7` إلى `title-12` أكبر من `h1` وتوفر أحجام عرض للرايات ومقاطع الأبطال. للحصول على نمط كامل للعنوان مع الحجم والأسرة والوزن والمباعدة، استخدم `sf-h-1` إلى `sf-h-6`.

## مثال

### المقياس

العلامة على اليسار تظهر الطبقة.

:::example {id="utilities/typography/title-size" label="title-1 … title-12"}
:::

### مقارنة بحجم النصّ

أحجام الخط تطابق. `title-5` لديه تباعد خط أكثر إحكاما.

:::example {id="utilities/typography/title-size-compare" label="text-5 وtitle-5"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `title-1` | `font-size: var(--sf-text--size-1); line-height: var(--sf-title--height-1)` | — |
| `title-2` | `font-size: var(--sf-text--size-2); line-height: var(--sf-title--height-2)` | — |
| `title-3` | `font-size: var(--sf-text--size-3); line-height: var(--sf-title--height-3)` | — |
| `title-4` | `font-size: var(--sf-text--size-4); line-height: var(--sf-title--height-4)` | — |
| `title-5` | `font-size: var(--sf-text--size-5); line-height: var(--sf-title--height-5)` | — |
| `title-6` | `font-size: var(--sf-text--size-6); line-height: var(--sf-title--height-6)` | — |
| `title-7` | `font-size: var(--sf-text--size-7); line-height: var(--sf-title--height-7)` | — |
| `title-8` | `font-size: var(--sf-text--size-8); line-height: var(--sf-title--height-8)` | — |
| `title-9` | `font-size: var(--sf-text--size-9); line-height: var(--sf-title--height-9)` | — |
| `title-10` | `font-size: var(--sf-text--size-10); line-height: var(--sf-title--height-10)` | — |
| `title-11` | `font-size: var(--sf-text--size-11); line-height: var(--sf-title--height-11)` | — |
| `title-12` | `font-size: var(--sf-text--size-12); line-height: var(--sf-title--height-12)` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-text--size-1` | `var(--sf-b4)` (من `lg`: `var(--sf-b6)`) |
| `--sf-title--height-1` | `var(--sf-b6)` (من `lg`: `var(--sf-b8)`) |
| `--sf-text--size-2` | `var(--sf-b6)` (من `lg`: `var(--sf-c0)`) |
| `--sf-title--height-2` | `var(--sf-b8)` (من `lg`: `var(--sf-c2)`) |
| `--sf-text--size-3` | `var(--sf-b8)` (من `lg`: `var(--sf-c2)`) |
| `--sf-title--height-3` | `var(--sf-c0)` (من `lg`: `var(--sf-c4)`) |
| `--sf-text--size-4` | `var(--sf-c0)` (من `lg`: `var(--sf-c4)`) |
| `--sf-title--height-4` | `var(--sf-c2)` (من `lg`: `var(--sf-c6)`) |
| `--sf-text--size-5` | `var(--sf-c1)` (من `lg`: `var(--sf-c6)`) |
| `--sf-title--height-5` | `var(--sf-c3)` (من `lg`: `var(--sf-c8)`) |
| `--sf-text--size-6` | `var(--sf-c2)` (من `lg`: `var(--sf-c8)`) |
| `--sf-title--height-6` | `var(--sf-c4)` (من `lg`: `var(--sf-d0)`) |
| `--sf-text--size-7` | `var(--sf-c4)` (من `lg`: `var(--sf-d0)`) |
| `--sf-title--height-7` | `var(--sf-c6)` (من `lg`: `var(--sf-d2)`) |
| `--sf-text--size-8` | `var(--sf-c6)` (من `lg`: `var(--sf-d2)`) |
| `--sf-title--height-8` | `var(--sf-c8)` (من `lg`: `var(--sf-d4)`) |
| `--sf-text--size-9` | `var(--sf-c8)` (من `lg`: `var(--sf-d4)`) |
| `--sf-title--height-9` | `var(--sf-d0)` (من `lg`: `var(--sf-d6)`) |
| `--sf-text--size-10` | `var(--sf-d0)` (من `lg`: `var(--sf-d6)`) |
| `--sf-title--height-10` | `var(--sf-d2)` (من `lg`: `var(--sf-d9)`) |
| `--sf-text--size-11` | `var(--sf-d1)` (من `lg`: `var(--sf-d8)`) |
| `--sf-title--height-11` | `var(--sf-d3)` (من `lg`: `var(--sf-e0)`) |
| `--sf-text--size-12` | `var(--sf-d2)` (من `lg`: `var(--sf-e0)`) |
| `--sf-title--height-12` | `var(--sf-d4)` (من `lg`: `var(--sf-e2)`) |

## الاستخدام

العناوين لها أحجام افتراضية. `h1` تطابق `title-6`، `h2` تطابق `title-5`، `h3` تطابق `title-3`، `h4` تطابق `title-2`، و `h5` و `h6` تطابق `title-1` ([جدول العناوين](/ar/guide/size-and-type/typography/#سلّم-العناوين)). اختر مستوى العنوان لهيكل المستند. استخدم `sf-h-1` من خلال `sf-h-6` لإعطائه مظهرًا لمستوى آخر. يغير `title-*` حجم الخط وارتفاع الخط فقط، كما في عنوان البانر هذا:

```html
<h2 class="title-8 weight-bold">عنوان قسم في صفحة الهبوط</h2>
<p class="sf-h-3">تعليق بتنسيق عنوان من المستوى الثالث</p>
```

تحدد رموز التصميم لـ `--sf-heading-{N}--size` و `--sf-heading-{N}--height` حجم الخط وارتفاع الخط لـ `h1` من خلال `h6`. تجاوز هذه الرموز في السمة لتغيير العناوين عبر المشروع. تطبق الأصناف الأساسية لـ `sf-h-1` من خلال `sf-h-6` نمط العنوان الكامل لكل مستوى، بما في ذلك الحجم والأسرة والوزن والمباعدة.

## القيود

- تغيير مظهر الفصول الدراسية فقط. استخدم `h1` من خلال `h6` لتحديد العناوين لقارئات الشاشة.
- هذه العائلة ليس لديها عرض شاشة أو بادئات الحالة.

## انظر أيضًا

- [حجم النصّ](/ar/utilities/typography/text-size/)
- [ارتفاع السطر](/ar/utilities/typography/line-height/)
- [الخطوط والطباعة](/ar/guide/size-and-type/typography/)
