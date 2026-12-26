---
title: "امتداد العنصر عبر الأعمدة"
description: "اضبط عدد الأعمدة التي تمتد إليها عناصر الشبكة."
---

# امتداد العنصر عبر الأعمدة

تعيين فئات `col-span-*` `grid-column`، عدد أعمدة الشبكة التي يمتدها عنصر ما. استخدمها لتوسيع منطقة بطاقة أو حقل نموذج أو صفحة عبر عدة أعمدة.

## مثال

### عدد الأعمدة

الشبكة لها ستة أعمدة. كل عنصر يظهر فئته.

:::example {id="utilities/grid/grid-column" label="col-span-2 إلى col-span-full وcol-auto"}
:::

### عرض النافذة

البادئة العرض ينطبق الطبقة في عرض منفذ العرض هذا وما فوق. تغيير حجم منفذ العرض. كل عنصر يمتد الصف بأكمله على شاشات ضيقة واثنين من الأعمدة الستة من `md` حتى.

:::example {id="utilities/grid/grid-column-responsive" label="col-span-full md:col-span-2"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:--- |:--- |:--- |
| `col-auto` | `grid-column: auto` | — |
| `col-span-1` | `grid-column: span 1 / span 1` | — |
| `col-span-2` | `grid-column: span 2 / span 2` | — |
| `col-span-3` | `grid-column: span 3 / span 3` | — |
| `col-span-4` | `grid-column: span 4 / span 4` | — |
| `col-span-5` | `grid-column: span 5 / span 5` | — |
| `col-span-6` | `grid-column: span 6 / span 6` | — |
| `col-span-7` | `grid-column: span 7 / span 7` | — |
| `col-span-8` | `grid-column: span 8 / span 8` | — |
| `col-span-9` | `grid-column: span 9 / span 9` | — |
| `col-span-10` | `grid-column: span 10 / span 10` | — |
| `col-span-11` | `grid-column: span 11 / span 11` | — |
| `col-span-12` | `grid-column: span 12 / span 12` | — |
| `col-span-full` | `grid-column: 1 / -1` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:col-auto`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار الصنف

- `col-span-1` إلى `col-span-12` تحديد عدد الأعمدة التي يمتد العنصر من الموضع الذي تعينه الشبكة.
- `col-span-full` يمتد الأول من خلال عمود القالب الأخير.
- `col-auto` يعيد تعيين الامتداد إلى عمود واحد.

استخدم [`col-start-*`](/ar/utilities/grid/grid-column-start/) و [`col-end-*`](/ar/utilities/grid/grid-column-end/) لتعيين خطوط البداية والنهاية للعنصر.

### حقل بعرض النموذج

```html
<form class="grid grid-col-1 md:grid-col-2 gap-2">
  <label>First name <input type="text"></label>
  <label>Last name <input type="text"></label>
  <label class="md:col-span-full">Comment <textarea></textarea></label>
</form>
```

## القيود

- تضيف قيمة `col-span-*` أكبر من عدد أعمدة القالب أعمدة إلى اليمين وتجعل الشبكة أوسع مما هو مقصود.
- `col-span-full` يمتد فقط على الأعمدة في قالب [`grid-col-*`](/ar/utilities/grid/grid-template-columns/). في شبكة بدون قالب، يحتل العنصر عمودًا واحدًا.

## انظر أيضًا

- [قالب أعمدة الشبكة](/ar/utilities/grid/grid-template-columns/)
- [بداية عمود الشبكة](/ar/utilities/grid/grid-column-start/)
- [نهاية عمود الشبكة](/ar/utilities/grid/grid-column-end/)
- [امتداد العنصر عبر الصفوف](/ar/utilities/grid/grid-row/)
