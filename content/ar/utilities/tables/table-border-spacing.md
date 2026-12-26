---
title: "حدود الجدول والمسافات بينها"
description: "دمج حدود الخلايا المجاورة أو إبقاء الخلايا منفصلة وتعيين المسافة بينهما."
---

# حدود الجدول والمسافات بينها

استخدم `border-collapse` أو `border-separate` لاختيار ما إذا كانت الخلايا المجاورة تشترك في حدود. استخدم `border-spacing-*` لتعيين الفجوة على مقياس التباعد. اختر الحدود المشتركة لشبكة مستمرة أو حدود منفصلة للخلايا المحددة بشكل فردي مع وجود ثغرات.

## مثال

### الحدود المدمجة والمنفصلة

كل خلية لها حدود. مع `border-collapse`، تندمج الحدود المجاورة في سطر واحد. مع `border-separate`، تحتفظ كل خلية بحدودها الخاصة.

:::example {id="utilities/tables/table-border-spacing" label="border-collapse وborder-separate"}
:::

### مقياس التباعد

يعرض كل جدول خطوة واحدة على مقياس التباعد. يظهر فئتها أسفله.

:::example {id="utilities/tables/table-border-spacing-scale" label="مقياس border-spacing"}
:::

### التباعد على محور واحد

يفصل `border-spacing-x-*` الأعمدة ويفصل `border-spacing-y-*` الصفوف.

:::example {id="utilities/tables/table-border-spacing-axis" label="border-spacing-x وborder-spacing-y"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `border-collapse` | `border-collapse: collapse` | — |
| `border-separate` | `border-collapse: separate` | — |
| `border-spacing-{value}` | `border-spacing: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `border-spacing-x-0` | `border-spacing: var(--sf-space-0) 0` | — |
| `border-spacing-y-0` | `border-spacing: 0 var(--sf-space-0)` | — |
| `border-spacing-x-{value}` | `border-spacing: var(--sf-space-{value}) 0` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `border-spacing-y-{value}` | `border-spacing: 0 var(--sf-space-{value})` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; at lg and up: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; at lg and up: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; at lg and up: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); at lg and up: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); at lg and up: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); at lg and up: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); at lg and up: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); at lg and up: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); at lg and up: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); at lg and up: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); at lg and up: var(--sf-e0)` |

الهروب من مائل في CSS كما هو الحال في `var(--sf-space-1\/4)`.

## الاستخدام

يتطلب تباعد الخلايا حدودًا منفصلة. الجمع بين `border-spacing-*` مع `border-separate`:

```html
<table class="border-separate border-spacing-2">…</table>
```

عندما تحتوي صفحة على جدول يحتوي على الصنف الموضحة في [التنسيق الافتراضي للجدول](/ar/utilities/tables/tables-default-parameters/)، تتلقى جميع عناصر `table` الموجودة في تلك الصفحة `border-collapse: collapse`. استخدم `border-separate` لتبديل جدول إلى حدود منفصلة.

يتبع تباعد الخلايا نفس مقياس الحشو والهوامش. تزداد الخطوات على الشاشات الأوسع:

| الصنف | أقل من `lg` | في `lg` وما فوق |
|:--- | ---: | ---: |
| `border-spacing-0` | 0 | 0 |
| `border-spacing-1/4` | 4px و | 4px و |
| `border-spacing-1/3` | 8px 8 بكسل | 8px 8 بكسل |
| `border-spacing-1/2` | 8px 8 بكسل | 12px 12 بكسل |
| `border-spacing-1` | 12px 12 بكسل | 16 بكسل |
| `border-spacing-2` | 16 بكسل | 20px 20 بكسل |
| `border-spacing-3` | 16 بكسل | 24px 24 بكسل |
| `border-spacing-4` | 24px 24 بكسل | 32px و |
| `border-spacing-5` | 32px و | 40px و |
| `border-spacing-6` | 32px و | 48px و |
| `border-spacing-7` | 40px و | 56px و |
| `border-spacing-8` | 48px و | 64 بكسل |

هذه القيم تفترض `1rem = 16px`.

## القيود

- `border-spacing-x-*` يحدد التباعد الأفقي ويعيد تعيين التباعد الرأسي إلى الصفر. `border-spacing-y-*` يفعل العكس. إذا قمت بتطبيق `border-spacing-x-4 border-spacing-y-2`، فإن صنف واحدة فقط تصبح نافذة المفعول. لتعيين فجوات مختلفة على كل محور، اكتب إعلان `border-spacing`.
- أقل من `lg`، ينتج كل من هذه الأزواج نفس التباعد: `1/3` و `1/2` و `2` و `3` و `5` و `6`.
- تنطبق هذه الأصناف على الجداول والعناصر التي تحتوي على `display: table` أو `inline-table`.
- هذه العائلات ليس لديها نقطة توقف أو بادئات الدولة.

## انظر أيضًا

- [حدود الجدول](/ar/utilities/tables/table-border/)
- [التنسيق الافتراضي للجدول](/ar/utilities/tables/tables-default-parameters/)
- [تخطيط الجدول](/ar/utilities/tables/table-layout/)
