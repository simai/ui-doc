---
title: "منطقة اقتصاص الخلفية"
description: "قم بقص خلفية عنصر إلى حدوده أو حشوه أو محتواه أو نصه."
---

# منطقة اقتصاص الخلفية

`bg-clip-*` يحدد `background-clip`، حيث تتحكم في مكان ظهور الخلفية: خلف الحدود، أو حتى حافة الحشو، أو خلف المحتوى فقط، أو داخل الحروف. استخدمه لإبقاء الخلفية خارج حدود شفافة أو متقطعة، أو لملء النص بتدرج.

## مثال

### الحدود والحشو والمحتوى

جميع العينات الثلاث لها حدود متقطعة وحشو. فقط `bg-clip-border` يظهر الخلفية في الفجوات بين الشرطتين. مع `bg-clip-content`، تظل منطقة الحشو واضحة.

:::example {id="utilities/background/background-clip" label="bg-clip-border, bg-clip-padding، وbg-clip-content"}
:::

### الخلفية داخل النصّ

`bg-clip-text` يحتفظ بالخلفية داخل الحروف. اجعل لون النص شفافًا للكشف عنه.

:::example {id="utilities/background/background-clip-text" label="bg-clip-text مع تدرّج لوني"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `bg-clip-border` | `background-clip: border-box` | — |
| `bg-clip-padding` | `background-clip: padding-box` | — |
| `bg-clip-content` | `background-clip: content-box` | — |
| `bg-clip-text` | `background-clip: text` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:bg-clip-border`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

### اختيار الأداة المساعدة

| الصنف | حيث تظهر الخلفية |
|:--- |:--- |
| `bg-clip-border` | حتى حافة الحدود الخارجية (افتراضي المتصفح) |
| `bg-clip-padding` | حتى الحافة الداخلية للحدود، تاركة الحدود واضحة |
| `bg-clip-content` | خلف المحتوى فقط، باستثناء الحشو |
| `bg-clip-text` | داخل الحروف فقط |

### نصّ بتدرّج لوني

اجمع بين `bg-clip-text` مع نص شفاف وخلفية تدرج أو صورة.

```html
<h2 class="bg-clip-text color-transparent gr-line-2 gr1-primary gr2-tertiary">
  عنوان بتدرّج لوني
</h2>
```

### عرض النافذة

تنطبق بادئة نقطة التوقف عند هذا العرض وما فوق، على سبيل المثال `md:bg-clip-padding`.

## القيود

- مع `bg-clip-text` و `color-transparent`، يكون النص غير مرئي بدون صورة خلفية. تحقق من تباين التدرج مقابل الصفحة في كل من السمات الفاتحة والظلام.
- هذه العائلة ليس لديها بادئات الدولة.

## انظر أيضًا

- [منشأ الخلفية](/ar/utilities/background/background-origin/)
- [نوع التدرّج](/ar/utilities/background/background-gradient-type/)
- [لون النصّ](/ar/utilities/text-formatting/text-color/)
