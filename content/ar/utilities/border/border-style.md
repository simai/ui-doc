---
title: "نمط الحدود"
description: "تعيين الصلبة، متقطع، منقط، أو الحدود المزدوجة على عنصر كامل، محور، أو جانب واحد."
---

# نمط الحدود

تحدد فئات `border-{style}` `border-style` لكل جانب أو محور أو جانب واحد. اختر خطوطًا صلبة أو متقطعة أو منقطة أو مزدوجة أو داخلية. استخدم حدودًا مميزة لمنطقة إسقاط أو مسودة أو نقطة إدخال.

## مثال

### الأنماط

تسرد كل عينة صنف أسلوبها أدناه. تحدد فئتا `border-4` و `border-outline` العرض واللون.

:::example {id="utilities/border/border-style" label="أنماط الخطوط"}
:::

### الجوانب والمحاور

صنف جانبية تغير أسلوب جانب واحد. تبقى الجوانب الأخرى صلبة.

:::example {id="utilities/border/border-style-sides" label="أنماط الحدود بحسب الجانب أو المحور"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `border-{value}` | `border-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-inline-start-{value}` | `border-inline-start-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-inline-end-{value}` | `border-inline-end-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-top-{value}` | `border-top-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-bottom-{value}` | `border-bottom-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-x-{value}` | `border-inline-start-style: {value}; border-inline-end-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-y-{value}` | `border-top-style: {value}; border-bottom-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار الأداة المساعدة

| الصنف | خط |
|:--- |:--- |
| `border-solid` | الصلبة، الافتراضي لجميع العناصر |
| `border-dashed` | داشد |
| `border-dotted` | منقط |
| `border-double` | خط مزدوج، مرئي من `border-3` |
| `border-inset` | الحدود أقحم مع أعلى قتامة والجانبين الأيسر |
| `border-hidden`, `border-none` | لا حدود |

يحدد النواة `border-style: solid` على جميع العناصر، لذلك ترسم صنف العرض وحدها حدودًا صلبة. استخدم صنف نمط لخط مختلف أو لاستعادة خط صلب بعد تطبيق نمط آخر.

```html
<div class="border-2 border-dashed border-outline radius-surface p-4">
  أفلت الملفات هنا
</div>
```

### الجوانب

| نمط | الجوانب المتأثرة |
|:--- |:--- |
| `border-top-{style}`, `border-bottom-{style}` | الجانب العلوي أو السفلي |
| `border-inline-start-{style}`, `border-inline-end-{style}` | الجانب في بداية أو نهاية الخط |
| `border-x-{style}` | كلا الجانبين الأفقي المحور |
| `border-y-{style}` | الجانبين العلوي والسفلي |

## القيود

- تستخدم الأطراف الأفقية أسماء منطقية. في الكتابة من اليمين إلى اليسار، يقوم جانبي التبديل `inline-start` و `inline-end`.
- يظهر الفرق بين `border-hidden` و `border-none` في الجداول ذات الحدود المنهارة: يقوم `hidden` أيضًا بقمع حدود الخلية المجاورة.
- هذه العائلة ليس لديها نقطة توقف أو بادئات الدولة.

## انظر أيضًا

- [عرض الحدود](/ar/utilities/border/border-width/)
- [لون الحدود](/ar/utilities/border/border-color/)
- [نمط الفاصل](/ar/utilities/divider/divider-style/)
