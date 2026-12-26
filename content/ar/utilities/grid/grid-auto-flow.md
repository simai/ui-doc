---
title: "التوزيع التلقائي في الشبكة"
description: "ضع عناصر الشبكة تلقائيًا في صفوف أو أعمدة، مع ملء فجوة اختياري."
---

# التوزيع التلقائي في الشبكة

تحدد فئات `grid-flow-*` `grid-auto-flow`، والتي تحدد الاتجاه الذي تضع فيه الشبكة العناصر بدون مواضع واضحة وما إذا كانت تملأ الفجوات. استخدمها لترتيب العناصر في أعمدة أو حزم بطاقات ذات عرض مختلف بإحكام معًا.

## مثال

### الصفوف والأعمدة

مع `grid-flow-row`، تملأ العناصر صفًا قبل الانتقال إلى التالي. مع `grid-flow-col`، تملأ العناصر عمودًا من الأعلى إلى الأسفل، كما هو موضح هنا في شبكة صفين.

:::example {id="utilities/grid/grid-auto-flow" label="grid-flow-row وgrid-flow-col"}
:::

### ملء الفراغات

العناصر 2 و 3 تمتد أعمدة متعددة. بدون وضع كثيف، فإنها تترك خلايا فارغة. مع `grid-flow-row-dense`، تملأ العناصر اللاحقة الفجوات، وتغير الترتيب المرئي.

:::example {id="utilities/grid/grid-auto-flow-dense" label="grid-flow-row وgrid-flow-row-dense"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:--- |:--- |:--- |
| `grid-flow-row` | `grid-auto-flow: row` | — |
| `grid-flow-col` | `grid-auto-flow: column` | — |
| `grid-flow-row-dense` | `grid-auto-flow: row dense` | — |
| `grid-flow-col-dense` | `grid-auto-flow: column dense` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:grid-flow-row`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار الصنف

- `grid-flow-row` يضع العناصر في صفوف. هذا هو حاوية الشبكة الافتراضية. استخدم الصنف لاستعادتها بعرض منفذ عرض مختلف.
- `grid-flow-col` يضع العناصر في الأعمدة. اضبط عدد الصفوف مع [`grid-row-*`](/ar/utilities/grid/grid-template-rows/) أو ستظهر جميع العناصر في صف واحد.
- تعمل `grid-flow-row-dense` و `grid-flow-col-dense` بنفس الطريقة، ولكن العناصر اللاحقة تملأ الفجوات التي خلفتها العناصر الأوسع.

### معرض بتوزيع كثيف

```html
<div class="grid grid-col-4 grid-flow-row-dense gap-2">
  <figure class="col-span-2">صورة عريضة</figure>
  <figure class="col-span-3">صورة بانورامية</figure>
  <figure>صورة</figure>
  <figure>صورة</figure>
</div>
```

## القيود

- مع وضع كثيف، يمكن أن يختلف الترتيب المرئي عن ترتيب الترميز الذي تتبعه لوحة المفاتيح وقارئات الشاشة. تجنب وضع كثيف حيث يهم النظام، مثل قوائم الارتباط والنماذج والخطوات.

## انظر أيضًا

- [قالب أعمدة الشبكة](/ar/utilities/grid/grid-template-columns/)
- [قالب صفوف الشبكة](/ar/utilities/grid/grid-template-rows/)
- [عرض أعمدة الشبكة الضمنية](/ar/utilities/grid/grid-auto-columns/)
