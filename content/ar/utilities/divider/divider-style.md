---
title: "نمط الفاصل"
description: "اضبط نمط الخط بين العناصر الأبناء المجاورين في حاوية إلى صلب أو متقطع أو منقط أو مزدوج."
---

# نمط الفاصل

تطبيق `divider-{style}` على حاوية لنمط الخطوط التي رسمها فئات [عرض المقسم](/ar/utilities/divider/divider-width/). استخدامها لخطوط متقطعة، منقط، أو مزدوجة بين العناصر. استخدام `divider-none` لإزالة الخطوط.

## مثال

تستخدم كل قائمة `divider-y-3 divider-outline` وتظهر صنف أسلوبها أدناه.

:::example {id="utilities/divider/divider-style" label="أنماط الفواصل"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `divide-solid` (`.divide-solid > :not([hidden]) ~ :not([hidden])`) | `border-style: solid` | — |
| `divide-dashed` (`.divide-dashed > :not([hidden]) ~ :not([hidden])`) | `border-style: dashed` | — |
| `divide-dotted` (`.divide-dotted > :not([hidden]) ~ :not([hidden])`) | `border-style: dotted` | — |
| `divide-double` (`.divide-double > :not([hidden]) ~ :not([hidden])`) | `border-style: double` | — |
| `divide-none` (`.divide-none > :not([hidden]) ~ :not([hidden])`) | `border-style: none` | — |
| `divide-hidden` (`.divide-hidden > :not([hidden]) ~ :not([hidden])`) | `border-style: hidden !important` | — |

للاطّلاع على الأسماء القديمة وبدائلها، انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة).

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

| الصنف | خط |
|:--- |:--- |
| `divider-solid` | الصلبة، الافتراضي |
| `divider-dashed` | داشد |
| `divider-dotted` | منقط |
| `divider-double` | خط مزدوج، مرئي من `divider-y-3` |
| `divider-none`, `divider-hidden` | لا خطوط |

استخدم `divider-none` لإزالة الأسطر، على سبيل المثال من قائمة متداخلة تلقت فئات المقسم من قالب مشترك:

```html
<ul class="flex flex-col divider-y-1 divider-outline-variant divider-none">…</ul>
```

كل صنف لديها أيضا اسم مستعار `divide-`. استخدم `divider-` في الترميز.

## القيود

- يستخدم `divider-hidden` `!important` ويتجاوز أي نمط مقسم آخر.
- هذه العائلة ليس لديها نقطة توقف أو بادئات الدولة.

## انظر أيضًا

- [عرض الفاصل](/ar/utilities/divider/divider-width/)
- [لون الفاصل](/ar/utilities/divider/divider-color/)
- [نمط الحدود](/ar/utilities/border/border-style/)
