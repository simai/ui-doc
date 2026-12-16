---
title: "عرض أعمدة الشبكة الضمنية"
description: "اضبط عرض الأعمدة التي تنشئها الشبكة خارج القالب."
---

# عرض أعمدة الشبكة الضمنية

تعيين فئات `auto-cols-*` `grid-auto-columns`، عرض الأعمدة التي تنشئها الشبكة خارج القالب الخاص بها. استخدمها مع `grid-flow-col` عندما يحدد عدد العناصر عدد الأعمدة، كما هو الحال في شريط الأدوات أو قائمة علامات التبويب أو صف من البطاقات.

## مثال

### عرض العمود

تستخدم هذه الشبكة `grid-flow-col` بدون قالب عمود، بحيث يحصل كل عنصر على عموده الخاص. الملصق الموجود فوق كل مثال يظهر صنف الحاوية.

:::example {id="utilities/grid/grid-auto-columns" label="auto-cols, auto-cols-min, auto-cols-max, auto-cols-fr"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:--- |:--- |:--- |
| `auto-cols` | `grid-auto-columns: auto` | — |
| `auto-cols-min` | `grid-auto-columns: -webkit-min-content; grid-auto-columns: min-content` | — |
| `auto-cols-max` | `grid-auto-columns: -webkit-max-content; grid-auto-columns: max-content` | — |
| `auto-cols-fr` | `grid-auto-columns: minmax(0, 1fr)` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:auto-cols`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار الصنف

- يقوم `auto-cols` بأحجام الأعمدة إلى محتواها وتوزيع مساحة حرة بينها. هذا هو الافتراضي.
- `auto-cols-min` أحجام الأعمدة لأطول كلمة. يلتف النص، مما يعطي الأعمدة أضيق عرض لها.
- `auto-cols-max` أحجام الأعمدة إلى نص غير ملفوف ويترك المساحة الزائدة غير المستخدمة.
- `auto-cols-fr` يجعل جميع الأعمدة واسعة على قدم المساواة، بغض النظر عن عدد هناك.

### أزرار متساوية العرض

```html
<div class="grid grid-flow-col auto-cols-fr gap-1">
  <button type="button">رجوع</button>
  <button type="button">حفظ المسوّدة</button>
  <button type="button">التالي</button>
</div>
```

## القيود

- هذه الأصناف تنطبق فقط على الأعمدة خارج القالب. مع `grid-col-*`, أنها تؤثر على الأعمدة التي تضيف العناصر إلى يمين القالب.

## انظر أيضًا

- [التوزيع التلقائي في الشبكة](/ar/utilities/grid/grid-auto-flow/)
- [ارتفاع صفوف الشبكة الضمنية](/ar/utilities/grid/grid-auto-rows/)
- [قالب أعمدة الشبكة](/ar/utilities/grid/grid-template-columns/)
