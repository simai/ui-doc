---
title: "قالب أعمدة الشبكة"
description: "تقسيم حاوية الشبكة إلى عدد محدد من الأعمدة متساوية العرض."
---

# قالب أعمدة الشبكة

تحدد فئات `grid-col-*` `grid-template-columns` عدد الأعمدة في حاوية الشبكة. الأعمدة لها عرض متساوٍ، والعناصر تملأها من اليسار إلى اليمين. استخدم هذه الأصناف مع [`grid`](/ar/utilities/layout/display/) لشبكات البطاقات والنماذج وتخطيطات الصفحات.

## مثال

### عدد الأعمدة

يظهر الملصق الموجود فوق كل مثال صنف الحاوية.

:::example {id="utilities/grid/grid-template-columns" label="grid-col-2, grid-col-3, grid-col-4, grid-col-6"}
:::

### عرض النافذة

بادئة العرض تنطبق على الصنف في عرض منفذ العرض هذا وما فوقه. تغيير حجم منفذ العرض. تحتوي الشبكة على عمود واحد على شاشات ضيقة، اثنان من `sm` لأعلى، وأربعة من `lg` لأعلى.

:::example {id="utilities/grid/grid-template-columns-responsive" label="grid-col-1 sm:grid-col-2 lg:grid-col-4"}
:::

### شبكة متداخلة

`grid-col-subgrid` يرث أعمدة الشبكة الأم بحيث العناصر في كتلة متداخلة محاذاة مع أعمدة الأصل.

:::example {id="utilities/grid/grid-template-columns-subgrid" label="grid-col-subgrid"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:--- |:--- |:--- |
| `grid-col-1` | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `grid-col-{value}` | `grid-template-columns: repeat({value}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `grid-col-none` | `grid-template-columns: none` | — |
| `grid-col-subgrid` | `grid-template-columns: subgrid` | — |
| `grid-col-fit` | `grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--sf-f2)), 1fr))` | — |
| `grid-col-fit-{value}` | `grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--sf-{value})), 1fr))` | `f0`, `f2`, `f6`, `g0`, `g2`, `g6` |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:grid-col-1`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:--- |:--- |
| `--sf-f2` | `12rem` |
| `--sf-f0` | `10rem` |
| `--sf-f6` | `16rem` |
| `--sf-g0` | `20rem` |
| `--sf-g2` | `24rem` |
| `--sf-g6` | `32rem` |

## الاستخدام

### اختيار الصنف

- `grid-col-1` إلى `grid-col-12` إنشاء أعمدة متساوية العرض. استخدم فئات [`col-span-*`](/ar/utilities/grid/grid-column/) على عنصر لامتداد أعمدة متعددة.
- `grid-col-none` يزيل القالب. الشبكة يخلق الأعمدة تلقائيا، وفئات [`auto-cols-*`](/ar/utilities/grid/grid-auto-columns/) تعيين عرضها.
- استخدم `grid-col-subgrid` على كتلة تمتد عدة أعمدة في الشبكة الأم.

### شبكة بطاقات

```html
<div class="grid grid-col-1 sm:grid-col-2 lg:grid-col-3 gap-2">
  <article>بطاقة</article>
  <article>بطاقة</article>
  <article>بطاقة</article>
</div>
```

### اثنا عشر عمودًا

```html
<div class="grid grid-col-12 gap-2">
  <aside class="col-span-12 md:col-span-3">لوحة</aside>
  <main class="col-span-12 md:col-span-9">المحتوى</main>
</div>
```

## القيود

- الأعمدة تستخدم `minmax(0, 1fr)`. يمكن أن تفيض كلمة طويلة أو صورة واسعة عمودًا دون توسيعه.
- كل أعمدة القالب لها نفس العرض. هذه الأصناف لا تضبط عرض عمود فردي.
- ترتيب العمود يتبع اتجاه الكتابة. مع `dir="rtl"`، العمود الأول على اليمين.

## انظر أيضًا

- [امتداد العنصر عبر الأعمدة](/ar/utilities/grid/grid-column/)
- [قالب صفوف الشبكة](/ar/utilities/grid/grid-template-rows/)
- [المسافات بين العناصر](/ar/utilities/grid-and-flexbox-utilities/gap/)
- [عرض العنصر](/ar/utilities/layout/display/)
