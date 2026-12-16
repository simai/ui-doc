---
title: "التباعد بين الحروف"
description: "يشد أو يخفف التباعد بين الحروف."
---

# التباعد بين الحروف

`tracking-*` فئات تعيين تباعد الحروف. استخدام تتبع أكثر مرونة للتسميات الأحرف الكبيرة القصيرة وتتبع أكثر تشددا للعناوين الكبيرة حيث يبدو التباعد العادي واسعا جدا.

## مثال

تبيّن التسمية فوق كل مثال اسم الصنف المستخدم فيه.

:::example {id="utilities/typography/letter-spacing" label="مقياس التباعد بين الحروف"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `tracking-tighter` | `letter-spacing: var(--sf-text--tracking-tighter)` | — |
| `tracking-tight` | `letter-spacing: var(--sf-text--tracking-tight)` | — |
| `tracking-wide` | `letter-spacing: var(--sf-text--tracking-wide)` | — |
| `tracking-wider` | `letter-spacing: var(--sf-text--tracking-wider)` | — |
| `tracking-widest` | `letter-spacing: var(--sf-text--tracking-widest)` | — |
| `tracking-normal` | `letter-spacing: var(--sf-text--tracking-no-tracking)` | — |

للاطّلاع على الأسماء القديمة وبدائلها، انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة).

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-text--tracking-tighter` | `-0.05em` |
| `--sf-text--tracking-tight` | `-0.025em` |
| `--sf-text--tracking-wide` | `0.025em` |
| `--sf-text--tracking-wider` | `0.05em` |
| `--sf-text--tracking-widest` | `0.1em` |
| `--sf-text--tracking-no-tracking` | `0em` |

## الاستخدام

يستخدم التباعد وحدات `em`، لذلك ينمو مع حجم الخط.

```html
<p class="uppercase tracking-wider text-1/2">قسم</p>
<h1 class="text-12 tracking-tight">عنوان كبير</h1>
```

`tracking-no-tracking` يحدد صفر تباعد الحروف، على سبيل المثال لإلغاء التتبع الموروث من أحد العنصر الأبين.

## القيود

- التتبع الواسع في الفقرات الطويلة يجعل من الصعب التعرف على الكلمات بأكملها. حجزه للتسميات.
- هذه العائلة ليس لديها عرض شاشة أو بادئات الحالة.

## انظر أيضًا

- [تنسيق النصّ](/ar/utilities/text-formatting/text-formatting-text/)
- [حجم النصّ](/ar/utilities/typography/text-size/)
