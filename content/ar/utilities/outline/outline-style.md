---
title: "نمط المحيط الخارجي"
description: "تعيين مخطط صلب أو متقطع أو منقط أو مزدوج أو إزالة المخطط."
---

# نمط المحيط الخارجي

`outline-{style}` فئات تعيين `outline-style`. استخدامها لتمكين نمط الخط الذي تحتاجه أو لإزالة المخطط.

## مثال

تسرد كل عينة صنف أسلوبها أدناه. تحدد فئات `outline-primary outline-offset-2` اللون وتعوض.

:::example {id="utilities/outline/outline-style" label="أنماط المحيط الخارجي"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `outline-solid` | `outline-style: solid` | — |
| `outline-dashed` | `outline-style: dashed` | — |
| `outline-dotted` | `outline-style: dotted` | — |
| `outline-double` | `outline-style: double` | — |
| `outline-hidden` | `outline-style: hidden` | — |
| `outline-none` | `outline-style: none` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

| الصنف | خط |
|:--- |:--- |
| `outline-solid` | الصلبة الصلبة |
| `outline-dashed` | داشد |
| `outline-dotted` | منقط |
| `outline-double` | خط مزدوج، مرئي من `outline-3` |
| `outline-none` | لا يوجد مخطط عام |

نمط المخطط الافتراضي هو `none`. أضف صنف نمط أو صنف `outline` الأساسية لرسم مخطط.

```html
<div class="outline-dashed outline-2 outline-outline outline-offset-4">موضع الإدراج</div>
```

## القيود

- `outline-hidden` ليس له أي تأثير في هذا الإصدار. المتصفحات تجاهل الإعلان لأن `hidden` غير صالح ل `outline-style`. استخدام `outline-none` لإزالة المخطط التفصيلي.
- `outline-none` على عنصر مركز يزيل مؤشر التركيز المرئي. قدم مؤشرًا واضحًا آخر قبل إزالته.
- هذه العائلة ليس لديها نقطة توقف أو بادئات الدولة.

## انظر أيضًا

- [عرض المحيط الخارجي](/ar/utilities/outline/outline-width/)
- [لون المحيط الخارجي](/ar/utilities/outline/outline-color/)
- [التركيز](/ar/guide/size-and-type/focus/)
