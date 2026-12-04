---
title: "إزاحة خطّ التسطير"
description: "ينقل التسطير بعيدا عن النص لمسح حروف الحروف الهابطة."
---

# إزاحة خطّ التسطير

`decoration-offset-*` فئات تعيين المسافة بين النص وتسطيره. استخدامها لمسح تنازلي أو وضع خط أبعد بشكل ملحوظ تحت النص.

## مثال

قارن بين إزاحة الأسطر. يظهر الملصق فوق كل مثال فئته.

:::example {id="utilities/text-formatting/text-decoration-offset" label="مقياس الإزاحة"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `decoration-offset-auto` | `text-underline-offset: auto` | — |
| `decoration-offset-0` | `text-underline-offset: var(--sf-a0)` | — |
| `decoration-offset-1` | `text-underline-offset: var(--sf-a1)` | — |
| `decoration-offset-2` | `text-underline-offset: var(--sf-a2)` | — |
| `decoration-offset-3` | `text-underline-offset: var(--sf-a3)` | — |
| `decoration-offset-4` | `text-underline-offset: var(--sf-a4)` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-a0` | `0rem` |
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |

## الاستخدام

أوفست ينطبق فقط على التأكيد. إضافة الصنف إلى عنصر مع `underline` أو إلى وصلة. `decoration-offset-auto` يستعيد الإزاحة التلقائية للمتصفح.

```html
<a class="underline decoration-offset-2" href="/en/">التوثيق</a>
```

الجمع بين تعويض مع سمك `decoration-*` لجعل تبرز تسطير، على سبيل المثال تحت عنصر القائمة النشطة.

## القيود

- أوفست يترك `overline` و `line-through` في المكان.
- يستخدم المقياس وحدات `rem` ولا ينمو مع حجم خط العنصر. يبدو الإزاحة نفسها أصغر على نص كبير جدًا.

## انظر أيضًا

- [خطوط زخرفة النصّ](/ar/utilities/text-formatting/text-decoration/)
- [سماكة زخرفة النصّ](/ar/utilities/text-formatting/text-formatting-thickness/)
