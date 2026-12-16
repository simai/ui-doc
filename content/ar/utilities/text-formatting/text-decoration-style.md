---
title: "نمط زخرفة النصّ"
description: "يحدد خط زخرفة نص صلب أو مزدوج أو منقط أو متقطع أو متموج."
---

# نمط زخرفة النصّ

هذه الأصناف set نمط من نص خطّ استخدام a متموجة سطر ل a خطأ أو a واحد ل a مصطلح مع a أداة.

## مثال

قارن أنماط التسطير. الملصق فوق كل مثال يظهر صنفه.

:::example {id="utilities/text-formatting/text-decoration-style" label="أنماط الخطوط"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `decoration-solid` | `text-decoration-style: solid` | — |
| `decoration-double` | `text-decoration-style: double` | — |
| `decoration-dotted` | `text-decoration-style: dotted` | — |
| `decoration-dashed` | `text-decoration-style: dashed` | — |
| `decoration-wavy` | `text-decoration-style: wavy` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

قم بتطبيق النمط على رابط أو عنصر باستخدام `underline` أو `overline` أو `line-through`. الخطوط صلبة افتراضيًا. استخدم `decoration-solid` لاستعادة هذا النمط.

```html
<abbr class="underline decoration-dotted" title="أوراق الأنماط المتتالية">CSS</abbr>
<span class="underline decoration-wavy decoration-error">خطأ إملائي</span>
```

## القيود

- من الصعب رؤية خطوط رفيعة منقطة ومتقطعة. استخدم `decoration-2` أو أكثر سمكا.
- تقديم إشارة أخرى إلى جانب نمط الخط لنقل المعنى.

## انظر أيضًا

- [خطوط زخرفة النصّ](/ar/utilities/text-formatting/text-decoration/)
- [سماكة زخرفة النصّ](/ar/utilities/text-formatting/text-formatting-thickness/)
- [لون زخرفة النصّ](/ar/utilities/text-formatting/text-decoration-color/)
