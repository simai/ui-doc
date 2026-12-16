---
title: "الأعمدة"
description: "يتدفق محتويات كتلة إلى عدد محدد من الأعمدة، مثل نص الصحيفة."
---

# الأعمدة

تعيين فئات `layout-col-*` `column-count`، والسماح تدفق المحتوى من عمود واحد إلى التالي مثل نص الصحيفة. استخدامها لنص طويل، والقوائم، وبطاقات من ارتفاعات مختلفة. استخدام [شبكة](/ar/utilities/grid/grid-template-columns/) للخلايا مرتبة في الصفوف.

## مثال

### عدد الأعمدة

يتم ترتيب ستة عناصر متطابقة في عمودين أو ثلاثة أو أربعة أعمدة. يوازن المتصفح ارتفاعات العمود.

:::example {id="utilities/layout-break/column" label="layout-col-2, layout-col-3, layout-col-4"}
:::

### عرض النافذة

البادئة نقطة توقف ينطبق على الطبقة من عرض هذا المنظر إلى الأعلى. تغيير حجم المنظر. يستخدم النص عمود واحد على شاشات ضيقة، اثنان من `md` إلى الأعلى، وثلاثة من `xl` إلى الأعلى.

:::example {id="utilities/layout-break/column-responsive" label="عدد الأعمدة بحسب عرض النافذة"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `layout-col-1` | `column-count: 1` | — |
| `layout-col-2` | `column-count: 2` | — |
| `layout-col-3` | `column-count: 3` | — |
| `layout-col-4` | `column-count: 4` | — |
| `layout-col-5` | `column-count: 5` | — |
| `layout-col-6` | `column-count: 6` | — |
| `layout-col-7` | `column-count: 7` | — |
| `layout-col-8` | `column-count: 8` | — |
| `layout-col-9` | `column-count: 9` | — |
| `layout-col-10` | `column-count: 10` | — |
| `layout-col-11` | `column-count: 11` | — |
| `layout-col-12` | `column-count: 12` | — |

للاطّلاع على الأسماء القديمة وبدائلها، انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة).

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:layout-col-1`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### الأعمدة والمسافات بينها

اضبط تباعد العمود مع [`col-gap-*`](/ar/utilities/layout-break/column-gap/). فواصل التحكم مع [`break-before-*`](/ar/utilities/layout-break/break-before/) و [`break-after-*`](/ar/utilities/layout-break/break-after/) و [`break-inside-*`](/ar/utilities/layout-break/break-inside/).

```html
<div class="layout-col-1 md:layout-col-2 col-gap-4">
  <article class="break-inside-avoid">Card 1</article>
  <article class="break-inside-avoid">Card 2</article>
</div>
```

### إعادة ضبط الأعمدة

`layout-col-1` يستعيد عمود واحد. على سبيل المثال، قم بتطبيقه مع بادئة نقطة توقف لتجاوز صنف الشاشة الضيقة.

```html
<div class="layout-col-2 lg:layout-col-1">
  <!-- الفقرات -->
</div>
```

## القيود

- `layout-col-auto` يحدد `column-count: auto`. بدون عرض عمود (`column-width`، الذي لا يحتوي على فائدة)، يحتفظ المتصفح بالمحتوى في عمود واحد.
- أمر القراءة يعمل أسفل كل عمود قبل الانتقال إلى التالي. استخدم الشبكة للبطاقات التي يجب قراءتها عبر الصفوف.
- هذه العائلة ليس لديها بادئات الدولة.

## انظر أيضًا

- [المسافة بين الأعمدة](/ar/utilities/layout-break/column-gap/)
- [الفواصل داخل العنصر](/ar/utilities/layout-break/break-inside/)
- [أعمدة قالب الشبكة](/ar/utilities/grid/grid-template-columns/)
