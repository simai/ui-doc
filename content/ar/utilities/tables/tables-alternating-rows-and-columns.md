---
title: "التناوب بين الصفوف والأعمدة"
description: "الظل كل صف أو عمود آخر لمساعدة القراء على متابعة البيانات."
---

# التناوب بين الصفوف والأعمدة

ظلال `table-stripe` صفوف الجسم الفردية. ظلال `table-stripe-col` أعمدة ذات أرقام زوجية. استخدمها في طاولات طويلة أو واسعة حيث يمكن للقراء أن يفقدوا مكانهم بسهولة.

## مثال

يحتوي الجدول الأيسر على صفوف مخططة. يحتوي الجدول الأيمن على أعمدة مخططة.

:::example {id="utilities/tables/tables-alternating-rows-and-columns" label="table-stripe وtable-stripe-col"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `table-stripe` | `.table-stripe > tbody > tr:nth-of-type(odd) > * { --sf-table-accent-bg: var(--sf-table-stripe-bg); color: var(--sf-table-stripe-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe > tbody > tr:nth-of-type(odd):hover > * { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe > tbody > tr[aria-selected=true]:nth-of-type(odd) > * { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |
| `table-stripe-col` | `.table-stripe-col > :not(caption) > tr > :nth-child(2n) { --sf-table-accent-bg: var(--sf-table-stripe-bg); color: var(--sf-table-stripe-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe-col > tbody > tr:hover > :nth-child(2n) { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe-col > tbody > tr[aria-selected=true] > :nth-child(2n) { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-table-stripe-bg` | تحدّدها السمة |
| `--sf-table-stripe-color` | تحدّدها السمة |
| `--sf-surface-place-solid` | `var(--sf-surface-page)` |
| `--sf-surface-state-active` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |

## الاستخدام

طبق هذه الأصناف على الجدول إلى جانب `table`. ترسم صنف `table` خلفية الخلية وتغير فئات الخطوط متغيرها.

```html
<table class="table table-stripe">…</table>
```

| الصنف | الخلايا المظللة |
|:--- |:--- |
| `table-stripe` | الصفوف الأولى والثالثة والخامسة واللاحقة `tbody` الفردية. يبقى الرأس غير مظلل. |
| `table-stripe-col` | الثاني والرابع والأعمدة اللاحقة حتى في كل صف، بما في ذلك رأس |

`--sf-table-stripe-bg` يحدد خلفية الشريط. الافتراضي، `var(--sf-surface-state-hover)`، هو تراكب تحوم 4٪. `--sf-table-stripe-color` يحدد لون النص. تعمل الخلفية الشفافة على أي سطح في أي موضوع.

## القيود

- تتجاوز الخطوط `table-active` على التوالي وتستخدم نفس اللون. انظر [الصفوف والخلايا النشطة](/ar/utilities/tables/tables-active-rows-and-cells/).
- يبدأ عد الصفوف من جديد في كل `tbody`.
- لا توجد نقاط توقف أو بادئات حالة.

## انظر أيضًا

- [الصفوف والخلايا النشطة](/ar/utilities/tables/tables-active-rows-and-cells/)
- [التنسيق الافتراضي للجدول](/ar/utilities/tables/tables-default-parameters/)
