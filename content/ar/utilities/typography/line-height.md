---
title: "ارتفاع السطر"
description: "يعيّن ارتفاع الخط باستخدام مضاعف بحجم الخط أو قيمة مقياس."
---

# ارتفاع السطر

`line-*` فئات تعيين ارتفاع الخط. القيم المسماة مثل `line-tight` و `line-relaxed` مضاعفة حجم الخط. القيم الرقمية من `line-1` إلى `line-12` حدد خطوة على مقياس النص. استخدام تباعد أكثر تشددا في العناوين ومساحة أكبر في الفقرات الطويلة.

## مثال

### المضاعف

جداول ارتفاع الخط مع حجم الخط. تظهر الخلفية ارتفاع الخط.

:::example {id="utilities/typography/line-height" label="line-none … line-loose"}
:::

### المقياس

خطوة المقياس تحدد ارتفاع خط مستقل عن حجم خط العنصر.

:::example {id="utilities/typography/line-height-scale" label="line-1/2 … line-8"}
:::

### عرض الشاشة

تغيير حجم منفذ العرض. في `md` وأوسع خطوط تتحرك أبعد بعيدا.

:::example {id="utilities/typography/line-height-responsive" label="line-tight md:line-loose"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `line-1/4` | `line-height: var(--sf-text--height-1/4)` | — |
| `line-1/3` | `line-height: var(--sf-text--height-1/3)` | — |
| `line-1/2` | `line-height: var(--sf-text--height-1/2)` | — |
| `line-1` | `line-height: var(--sf-text--height-1)` | — |
| `line-2` | `line-height: var(--sf-text--height-2)` | — |
| `line-3` | `line-height: var(--sf-text--height-3)` | — |
| `line-4` | `line-height: var(--sf-text--height-4)` | — |
| `line-5` | `line-height: var(--sf-text--height-5)` | — |
| `line-6` | `line-height: var(--sf-text--height-6)` | — |
| `line-7` | `line-height: var(--sf-text--height-7)` | — |
| `line-8` | `line-height: var(--sf-text--height-8)` | — |
| `line-9` | `line-height: var(--sf-text--height-9)` | — |
| `line-10` | `line-height: var(--sf-text--height-10)` | — |
| `line-11` | `line-height: var(--sf-text--height-11)` | — |
| `line-12` | `line-height: var(--sf-text--height-12)` | — |

للاطّلاع على الأسماء القديمة وبدائلها، انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة).

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:line-1/4`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-text--height-1/4` | `0.75rem` (من `lg`: `var(--sf-b2)`) |
| `--sf-text--height-1/3` | `1rem` (من `lg`: `var(--sf-b6)`) |
| `--sf-text--height-1/2` | `1rem` (من `lg`: `1.25rem`) |
| `--sf-text--height-1` | `var(--sf-c0)` (من `lg`: `var(--sf-c2)`) |
| `--sf-text--height-2` | `var(--sf-c2)` (من `lg`: `var(--sf-c4)`) |
| `--sf-text--height-3` | `var(--sf-c2)` (من `lg`: `var(--sf-c8)`) |
| `--sf-text--height-4` | `var(--sf-c4)` (من `lg`: `var(--sf-d0)`) |
| `--sf-text--height-5` | `var(--sf-c6)` (من `lg`: `var(--sf-d2)`) |
| `--sf-text--height-6` | `var(--sf-c8)` (من `lg`: `var(--sf-d3)`) |
| `--sf-text--height-7` | `var(--sf-d0)` (من `lg`: `var(--sf-d5)`) |
| `--sf-text--height-8` | `var(--sf-d2)` (من `lg`: `var(--sf-d8)`) |
| `--sf-text--height-9` | `var(--sf-d3)` (من `lg`: `var(--sf-e0)`) |
| `--sf-text--height-10` | `var(--sf-d5)` (من `lg`: `var(--sf-e2)`) |
| `--sf-text--height-11` | `var(--sf-d6)` (من `lg`: `var(--sf-e3)`) |
| `--sf-text--height-12` | `var(--sf-d8)` (من `lg`: `var(--sf-e5)`) |
| `--sf-text-height-1/4` | `var(--sf-text--height-1\/4)` |
| `--sf-text-height-1/3` | `var(--sf-text--height-1\/3)` |
| `--sf-text-height-1/2` | `var(--sf-text--height-1\/2)` |
| `--sf-text-height-1` | `var(--sf-text--height-1)` |
| `--sf-text-height-2` | `var(--sf-text--height-2)` |
| `--sf-text-height-3` | `var(--sf-text--height-3)` |
| `--sf-text-height-4` | `var(--sf-text--height-4)` |
| `--sf-text-height-5` | `var(--sf-text--height-5)` |
| `--sf-text-height-6` | `var(--sf-text--height-6)` |
| `--sf-text-height-7` | `var(--sf-text--height-7)` |
| `--sf-text-height-8` | `var(--sf-text--height-8)` |
| `--sf-text-height-9` | `var(--sf-text--height-9)` |
| `--sf-text-height-10` | `var(--sf-text--height-10)` |
| `--sf-text-height-11` | `var(--sf-text--height-11)` |
| `--sf-text-height-12` | `var(--sf-text--height-12)` |

الهروب من المائل في CSS: `var(--sf-text--height-1\/4)`.

## الاستخدام

| الصنف | المضاعف | حالة الاستخدام |
|:---|:---|:---|
| `line-none` | 1 | خطوط مفردة، بما في ذلك الرموز والأرقام والأزرار |
| `line-tight` | 1,25 | عناوين كبيرة |
| `line-snug` | 1,375 | العناوين الفرعية |
| `line-normal` | 1,5 | نص الجسم |
| `line-relaxed` | 1,625 | فقرات طويلة |
| `line-loose` | 2 | نص فضفاضة فضفاضة والتعليقات مع غرفة إضافية |

تحدد صنف الحجم `text-*` ارتفاع الخط إلى جانب حجم الخط. تعطي خطوة `line-*` بنفس الرقم نفس ارتفاع الخط مثل `text-*`.

```html
<h1 class="text-10 line-tight">عنوان متعدد الأسطر</h1>
<p class="line-relaxed measure">فقرة طويلة في المقالة…</p>
```

## القيود

- `text-*` و `line-*` تعيين `line-height` في نفس طبقة التعاقب. على نفس القدر من الدقة، تفوز القاعدة اللاحقة. بالنسبة للعناوين ذات المسافات الضيقة، استخدم `title-*` أو `text-* heading`.
- تتزامن بعض خطوات المقياس. يتشارك `line-1/3` و `line-1/2` ارتفاع سطر واحد، ويتشارك `line-2` و `line-3` آخر.

## انظر أيضًا

- [حجم النصّ](/ar/utilities/typography/text-size/)
- [حجم العنوان](/ar/utilities/typography/title-size/)
- [الخطوط والطباعة](/ar/guide/size-and-type/typography/)
