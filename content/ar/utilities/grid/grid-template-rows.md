---
title: "قالب صفوف الشبكة"
description: "إعطاء حاوية الشبكة عدد محدد من الصفوف متساوية الارتفاع."
---

# قالب صفوف الشبكة

تحدد فئات `grid-row-*` `grid-template-rows` عدد الصفوف متساوية الارتفاع في حاوية الشبكة. استخدمها عند وضع العناصر حسب العمود (`grid-flow-col`) أو تقسيم كتلة ثابتة الارتفاع إلى نطاقات متساوية.

## مثال

### عدد الصفوف

مع `grid-flow-col`، تملأ العناصر عمودًا من أعلى إلى أسفل. يحدد قالب الصف متى يبدأ العمود التالي. في كتلة ذات ارتفاع ثابت، تشارك الصفوف الارتفاع بالتساوي، حتى عندما يحتوي أحدها على نص أكثر.

:::example {id="utilities/grid/grid-template-rows" label="grid-row-2, grid-row-3"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:--- |:--- |:--- |
| `grid-row-1` | `grid-template-rows: repeat(1, minmax(0, 1fr))` | — |
| `grid-row-2` | `grid-template-rows: repeat(2, minmax(0, 1fr))` | — |
| `grid-row-3` | `grid-template-rows: repeat(3, minmax(0, 1fr))` | — |
| `grid-row-4` | `grid-template-rows: repeat(4, minmax(0, 1fr))` | — |
| `grid-row-5` | `grid-template-rows: repeat(5, minmax(0, 1fr))` | — |
| `grid-row-6` | `grid-template-rows: repeat(6, minmax(0, 1fr))` | — |
| `grid-row-none` | `grid-template-rows: none` | — |
| `grid-row-subgrid` | `grid-template-rows: subgrid` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:grid-row-1`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار الصنف

- `grid-row-1` من خلال `grid-row-6` إنشاء صفوف متساوية الارتفاع.
- `grid-row-none` يزيل القالب. الشبكة يخلق الصفوف لتناسب محتواها، وفئات [`auto-rows-*`](/ar/utilities/grid/grid-auto-rows/) التحكم في ارتفاعها.
- `grid-row-subgrid` يتيح لكتلة متداخلة وراثة صفوف من الشبكة الأم. يجب أن تمتد الكتلة إلى صفوف متعددة في الأصل.

### قائمة متعدّدة الأعمدة

```html
<ul class="grid grid-row-4 grid-flow-col gap-1">
  <li>العنصر ١</li>
  <li>العنصر ٢</li>
  <li>العنصر ٣</li>
  <li>Item 4</li>
  <li>Item 5</li>
</ul>
```

## القيود

- `grid-row-2` يحدد قالب صف الحاوية. يعين `row-span-2` المسمي بالمثل عدد الصفوف التي يمتدها العنصر. انظر [امتداد العنصر عبر الصفوف](/ar/utilities/grid/grid-row/).
- تستخدم الصفوف `minmax(0, 1fr)`. إذا كان للكتلة ارتفاع ثابت، فإن المحتوى الذي يحتاج إلى مساحة أكبر يتجاوز صفه.

## انظر أيضًا

- [قالب أعمدة الشبكة](/ar/utilities/grid/grid-template-columns/)
- [امتداد العنصر عبر الصفوف](/ar/utilities/grid/grid-row/)
- [التوزيع التلقائي في الشبكة](/ar/utilities/grid/grid-auto-flow/)
