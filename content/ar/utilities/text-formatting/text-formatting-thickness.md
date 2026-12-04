---
title: "سماكة زخرفة النصّ"
description: "يحدد سمك يؤكد وخطوط الديكور النص الأخرى."
---

# سماكة زخرفة النصّ

`decoration-*` الرقمية فئات تعيين سمك الخط. استخدامها لخط أثقل على عنصر القائمة النشطة أو مصطلح أبرز، أو لخط أرق.

## مثال

قارن سماكة التسطير. يظهر الملصق فوق كل مثال فئته.

:::example {id="utilities/text-formatting/text-formatting-thickness" label="مقياس السماكة"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `decoration-auto` | `text-decoration-thickness: auto` | — |
| `decoration-font` | `text-decoration-thickness: from-font` | — |
| `decoration-0` | `text-decoration-thickness: var(--sf-a0)` | — |
| `decoration-1` | `text-decoration-thickness: var(--sf-line--border)` | — |
| `decoration-2` | `text-decoration-thickness: var(--sf-line--indicator)` | — |
| `decoration-3` | `text-decoration-thickness: var(--sf-a3)` | — |
| `decoration-4` | `text-decoration-thickness: var(--sf-a4)` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-a0` | `0rem` |
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |

## الاستخدام

قم بتطبيق الصنف على رابط أو عنصر مع `underline` أو `overline` أو `line-through`. يتيح `decoration-auto` للمتصفح اختيار السماكة. يستخدم `decoration-font` قيمة الخط.

```html
<a class="underline decoration-2 decoration-primary decoration-offset-2" href="/en/">القسم النشط</a>
```

## القيود

- `decoration-0` يحدد سمك صفر. استخدم `decoration-none` لإزالة الخط بالكامل.
- يستخدم المقياس وحدات `rem` ولا ينمو مع حجم خط العنصر.

## انظر أيضًا

- [خطوط زخرفة النصّ](/ar/utilities/text-formatting/text-decoration/)
- [نمط زخرفة النصّ](/ar/utilities/text-formatting/text-decoration-style/)
- [إزاحة خطّ التسطير](/ar/utilities/text-formatting/text-decoration-offset/)
