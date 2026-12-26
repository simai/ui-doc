---
title: "تحديد عدد الأسطر"
description: "يحصر النص في عدد محدد من الأسطر ويضيف illipsis في نهاية السطر الأخير."
---

# تحديد عدد الأسطر

تظهر فصول `line-clamp-*` من سطر واحد إلى ستة أسطر، وتخفي الباقي، وتضيف illipsis. استخدمها لوصف في بطاقات أو قوائم ذات عناصر متساوية الطول.

## مثال

يظهر نفس النص مع حدود أسطر مختلفة. `line-clamp-none` يزيل الحد.

:::example {id="utilities/typography/line-clamp" label="line-clamp-1 … line-clamp-none"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `line-clamp-1` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 1` | — |
| `line-clamp-2` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 2` | — |
| `line-clamp-3` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 3` | — |
| `line-clamp-4` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 4` | — |
| `line-clamp-5` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 5` | — |
| `line-clamp-6` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 6` | — |
| `line-clamp-none` | `display: block; overflow: visible; -webkit-box-orient: horizontal; -webkit-line-clamp: unset` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

قم بتطبيق الصنف على الكتلة التي تحتوي على النص. لسطر واحد، يمكنك أيضًا استخدام `truncate`، الذي يحافظ على قيمة العنصر `display`.

```html
<article class="flex flex-col gap-1">
  <h3 class="line-clamp-2">اسم منتج طويل قد لا يتّسع له سطران</h3>
  <p class="line-clamp-3 color-on-surface-variant">وصف المنتج…</p>
</article>
```

## القيود

- الطبقة تتجاوز العنصر `display` مع `display: -webkit-box`. لف النص عند استخدامه داخل حاوية فليكس أو شبكة.
- `line-clamp-none` يحدد `display: block` بغض النظر عن القيمة الأصلية للعنصر.
- يبقى النص المخفي في الترميز ويظل متاحًا للبحث في الصفحة وقراء الشاشة. قدم رابطًا أو قسمًا قابلاً للتوسيع حتى يتمكن القراء من رؤية النص الكامل.
- هذه العائلة ليس لديها عرض شاشة أو بادئات الحالة.

## انظر أيضًا

- [تجاوز النصّ](/ar/utilities/typography/text-overflow/)
- [التفاف النصّ](/ar/utilities/typography/text-wrap/)
