---
title: "تغيير الحجم"
description: "اسمح أو منع سحب زاوية منطقة نص أو كتلة لتغيير حجمها."
---

# تغيير الحجم

تعيين فئات `resize-*` `resize`، والتحكم فيما إذا كان يمكن للمستخدمين سحب الزاوية السفلية اليمنى للعنصر وفي أي اتجاهات. استخدمها في مناطق النص وكتل التمرير.

## مثال

### مساحة نصّ متعدّدة الأسطر

اسحب الزاوية اليمنى السفلى من الحقل. يظهر التعليق أسفل كل حقل فئته.

:::example {id="utilities/forms/resize" label="resize, resize-x, resize-y, resize-none"}
:::

### كتلة

تعرض الكتلة العادية مقبض تغيير الحجم فقط إذا تم تعيين `overflow` إلى قيمة أخرى غير `visible`.

:::example {id="utilities/forms/resize-block" label="resize على كتلة مع overflow-auto وبدونه"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `resize-none` | `--sf-resize: none; resize: var(--sf-resize)` | — |
| `resize-y` | `--sf-resize: vertical; resize: var(--sf-resize)` | — |
| `resize-x` | `--sf-resize: horizontal; resize: var(--sf-resize)` | — |
| `resize` | `--sf-resize: both; resize: var(--sf-resize)` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

| الصنف | الاتجاه |
|:--- |:--- |
| `resize` | على طول كلا المحورين |
| `resize-y` | عموديا فقط |
| `resize-x` | أفقيا فقط |
| `resize-none` | تغيير حجم المعوقين |

عادة ما تحدد شبكة النموذج عرض الحقل، لذلك اسمح لمناطق النص بتغيير حجمها رأسيًا.

```html
<textarea class="resize-y w-full" rows="4"></textarea>
```

تقوم الصنف بتخزين القيمة المختارة في `--sf-resize` على العنصر نفسه وقراءته من هناك.

## القيود

- تحتاج الكتلة أيضًا إلى مجموعة صنف [`overflow-*`](/ar/utilities/layout/overflow/) إلى `auto` أو `hidden` أو `scroll`. تحتوي `textarea` بالفعل على قيمة تجاوز مناسبة.
- يمكن للمستخدم سحب عنصر باستخدام `resize-x` أو `resize` إلى ما بعد عرض الأصل. استخدم `max-w-*` لتعيين حد.
- بعض متصفحات الجوال ليس لديها مقبض تغيير حجم قابل للسحب.
- هذه العائلة ليس لديها نقطة توقف أو بادئات الدولة.

## انظر أيضًا

- [تجاوز المحتوى](/ar/utilities/layout/overflow/)
- [حقول الإدخال](/ar/components/forms/inputs/)
