---
title: "الصفوف والخلايا النشطة"
description: "قم بتمييز الصف أو الخلية المحدد والصف أسفل المؤشر."
---

# الصفوف والخلايا النشطة

`table-active` يعطي صف أو خلية خلفية التحديد. `table-hover` يسلط الضوء على الصف تحت المؤشر. استخدمها في الجداول حيث ينقر المستخدمون على صف لتحديده أو فتحه.

## مثال

### الصفّ والخلية المحدّدان

تطبيق `table-active` إلى `tr` يسلط الضوء على الصف. تطبيقه على `td` يسلط الضوء على خلية واحدة.

:::example {id="utilities/tables/tables-active-rows-and-cells" label="table-active على صفّ وعلى خلية"}
:::

### الصفّ تحت المؤشّر

حرك المؤشر على صف في الجدول باستخدام `table-hover`.

:::example {id="utilities/tables/tables-active-rows-and-cells-hover" label="table-hover"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `table-active` | `--sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg); .table-active > :nth-child(n) { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; tr.table-active > :first-child { box-shadow: inset calc(var(--sf-px) * 2) 0 0 var(--sf-primary) }` | — |
| `table-stripe` | `:is(.table-stripe, .table-stripe-col) > :not(caption) > tr.table-active > :nth-child(n) { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; :is(.table-stripe, .table-stripe-col) > :not(caption) > tr > .table-active:nth-child(n) { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe > tbody > tr.table-active:nth-of-type(odd) > :nth-child(n) { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |
| `table-stripe-col` (`.table-stripe-col > :not(caption) > tr.table-active > :nth-child(2n)`) | `--sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg)` | — |
| `table-hover` | `.table-hover > tbody > tr:hover > * { --sf-table-accent-bg: var(--sf-table-hover-bg); color: var(--sf-table-hover-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-hover.table-stripe > tbody > tr:nth-of-type(odd):hover > * { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-table-active-bg` | تحدّدها السمة |
| `--sf-table-active-color` | تحدّدها السمة |
| `--sf-surface-place-solid` | `var(--sf-surface-page)` |
| `--sf-surface-state-active` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |
| `--sf-px` | `1px` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-table-hover-bg` | تحدّدها السمة |
| `--sf-table-hover-color` | تحدّدها السمة |

## الاستخدام

تعمل كلتا الفئتين داخل جدول مع صنف `table`. ترسم هذه الصنف خلفية الخلية، بينما تغير فئات التمييز متغير `--sf-table-accent-bg`.

```html
<table class="table table-hover">
  <tbody>
    <tr class="table-active" aria-selected="true">…</tr>
    <tr>…</tr>
  </tbody>
</table>
```

طبق `table-hover` على الجدول لإبراز الصفوف `tbody` عند التمرير. يبقى الرأس كما هو. طبق `table-active` على الصف أو الخلية المحددين حاليًا.

هذه المتغيرات الجدول تعيين الألوان:

| المتغيّر | القيمة في صنف `table` |
|:--- |:--- |
| `--sf-table-active-bg` | `var(--sf-surface-state-select)` |
| `--sf-table-active-color` | `var(--sf-on-surface)` |
| `--sf-table-hover-bg` | `var(--sf-surface-state-hover)` |
| `--sf-table-hover-color` | `var(--sf-on-surface)` |

## القيود

- تتطابق خلفية التحديد مع خلفية الشريط في [التناوب بين الصفوف والأعمدة](/ar/utilities/tables/tables-alternating-rows-and-columns/)، لذلك يبدو الصف المحدد مثل شريط. كما تقوم الخطوط وملامح التمرير بتعيين الخلفية على الخلايا، وتجاوز `table-active` على التوالي. تطبيق `table-active` مباشرة على الخلايا في هذه الجداول.
- تسليط الضوء على التواصل اختيار بصريا. تعرضه على قارئات الشاشة كذلك، على سبيل المثال مع `aria-selected="true"` في جدول مع دور `grid`.
- لا توجد بادئات لنقطة التوقف أو الحالة. يستجيب `table-hover` للمؤشر مباشرة.

## انظر أيضًا

- [التناوب بين الصفوف والأعمدة](/ar/utilities/tables/tables-alternating-rows-and-columns/)
- [التنسيق الافتراضي للجدول](/ar/utilities/tables/tables-default-parameters/)
