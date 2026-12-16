---
title: "حلقة داخلية"
description: "حرك الحلقة داخل العنصر لإبقائها مرئية عندما تفيض مقاطع الحاوية."
---

# حلقة داخلية

`ring-inset` يرسم [خاتم](/ar/utilities/outline/ring/) داخل العنصر. استخدمه لعناصر القائمة والخلايا وعلامات التبويب داخل حاوية `overflow-hidden` التي من شأنها أن مقطع حلقة خارجية.

## مثال

يحتوي العنصر 2 على حلقة داخل حاوية تفيض المقاطع. يتم قص الحلقة الخارجية عند حواف الحاوية، بينما تظل الحلقة الداخلية مرئية تمامًا.

:::example {id="utilities/outline/ring-inset" label="ring-2 وring-2 ring-inset"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `ring-inset` | `--sf-ring-inset: inset` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ بادئات الحالات: `focus-visible:`، `focus:`، `hover:`. مثال: `focus-visible:ring-inset`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

`ring-inset` يغير الموضع فقط. اضبط العرض واللون باستخدام `ring-{n}` و `ring-{color}`. بادئة الحالة تحرك الحلقة داخل تلك الحالة فقط.

```html
<ul class="overflow-hidden radius-surface border border-outline-variant">
  <li tabindex="0" class="p-2 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset">عنصر</li>
</ul>
```

## القيود

- حلقة داخلية تغطي الحشو ويمكن أن تحجب حافة المحتوى غير المبطنة.
- تدعم هذه العائلة `hover:` و`focus:` و`focus-visible:`. لا تحتوي على بادئات في viewport.

## انظر أيضًا

- [حلقة التحديد](/ar/utilities/outline/ring/)
- [تجاوز المحتوى](/ar/utilities/layout/overflow/)
